const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));
app.use(express.static(path.join(__dirname)));

// Base de datos SQLite
const db = require('./database.js');

// ======== FUNCIONES AUXILIARES ========

const parseCSV = (csvText) => {
  const lines = csvText.trim().split('\n');
  if (lines.length < 2) throw new Error('CSV vacío o inválido');
  
  const headers = lines[0].split(',').map(h => h.trim());
  return lines.slice(1).map((line, idx) => {
    const values = line.split(',').map(v => v.trim());
    if (values.length !== headers.length) {
      throw new Error(`Línea ${idx + 2} tiene ${values.length} columnas, se esperaban ${headers.length}`);
    }
    const obj = {};
    headers.forEach((h, i) => obj[h] = isNaN(values[i]) ? values[i] : parseFloat(values[i]));
    return obj;
  });
};

const calcStats = (values) => {
  const sorted = [...values].sort((a, b) => a - b);
  const sum = values.reduce((a, b) => a + b, 0);
  const mean = sum / values.length;
  const variance = values.reduce((sq, n) => sq + Math.pow(n - mean, 2), 0) / values.length;
  return {
    count: values.length,
    sum: sum.toFixed(2),
    mean: mean.toFixed(2),
    median: sorted[Math.floor(sorted.length / 2)],
    min: Math.min(...values),
    max: Math.max(...values),
    stdDev: Math.sqrt(variance).toFixed(2)
  };
};

// ======== VALIDACIÓN ========

const validateRequired = (fields, body) => {
  const missing = fields.filter(f => {
    const val = body[f];
    return val === undefined || val === null || (typeof val === 'string' && !val.trim());
  });
  if (missing.length > 0) {
    throw new Error(`Campos requeridos: ${missing.join(', ')}`);
  }
};

// ======== RUTAS ========

// 1. Subir dataset
app.post('/api/data/upload', (req, res) => {
  try {
    validateRequired(['name', 'data'], req.body);
    
    const { name, data, type } = req.body;
    
    if (!Array.isArray(data)) {
      return res.status(400).json({ error: 'Los datos deben ser un array' });
    }
    if (data.length === 0) {
      return res.status(400).json({ error: 'El array de datos está vacío' });
    }
    if (typeof data[0] !== 'object' || data[0] === null) {
      return res.status(400).json({ error: 'Los datos deben ser objetos' });
    }

    const dataset = db.saveDataset(name.trim(), type || 'unknown', data);
    res.json({ success: true, dataset });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 2. Listar datasets
app.get('/api/data/list', (req, res) => {
  try {
    const datasets = db.getDatasets();
    res.json(datasets);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. Eliminar dataset (NUEVO)
app.delete('/api/data/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const deleted = db.deleteDataset(id);
    if (!deleted) {
      return res.status(404).json({ error: 'Dataset no encontrado' });
    }
    res.json({ success: true, message: 'Dataset eliminado' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4. Analizar dataset
app.post('/api/analyze', (req, res) => {
  try {
    validateRequired(['datasetId', 'fields'], req.body);
    
    const { datasetId, fields } = req.body;
    const datasets = db.getDatasets();
    const dataset = datasets.find(d => d.id === datasetId);
    
    if (!dataset) {
      return res.status(404).json({ error: 'Dataset no encontrado' });
    }
    
    if (!Array.isArray(fields) || fields.length === 0) {
      return res.status(400).json({ error: 'Fields debe ser un array no vacío' });
    }

    const analysis = {
      datasetName: dataset.name,
      totalRecords: dataset.data.length,
      fieldAnalysis: {}
    };

    fields.forEach(field => {
      const values = dataset.data.map(r => parseFloat(r[field])).filter(v => !isNaN(v));
      if (values.length > 0) {
        analysis.fieldAnalysis[field] = calcStats(values);
      }
    });

    res.json(analysis);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 5. Generar reporte
app.post('/api/report/generate', (req, res) => {
  try {
    validateRequired(['title', 'datasetId', 'fields'], req.body);
    
    const { title, datasetId, fields, includeStatistics, includeCharts, chartType, agentConfig } = req.body;
    const datasets = db.getDatasets();
    const dataset = datasets.find(d => d.id === datasetId);
    
    if (!dataset) {
      return res.status(404).json({ error: 'Dataset no encontrado' });
    }
    
    if (!Array.isArray(fields) || fields.length === 0) {
      return res.status(400).json({ error: 'Fields debe ser un array no vacío' });
    }

    const report = {
      title: title.trim(),
      datasetName: dataset.name,
      generatedAt: new Date().toISOString(),
      includeStatistics: !!includeStatistics,
      includeCharts: !!includeCharts,
      chartType: chartType || 'bar',
      fields,
      agentConfig: agentConfig || {},
      data: dataset.data,
      status: 'generated'
    };
    
    const savedReport = db.saveReport(report);
    res.json({ success: true, report: savedReport });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 6. Listar reportes
app.get('/api/reports/list', (req, res) => {
  try {
    const reports = db.getReports();
    res.json(reports);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 7. Exportar PDF
app.post('/api/report/export-pdf', (req, res) => {
  try {
    validateRequired(['reportId'], req.body);
    
    const { reportId } = req.body;
    const report = db.getReportById(reportId);
    
    if (!report) {
      return res.status(404).json({ error: 'Reporte no encontrado' });
    }

    const doc = new PDFDocument({ margin: 50, size: 'A4' });
    const filename = `report_${report.id}.pdf`;
    const reportsDir = path.join(__dirname, 'reports');
    
    if (!fs.existsSync(reportsDir)) {
      fs.mkdirSync(reportsDir, { recursive: true });
    }
    
    const filepath = path.join(reportsDir, filename);
    const stream = fs.createWriteStream(filepath);
    doc.pipe(stream);

    // Header
    doc.fontSize(20).font('Helvetica-Bold').text(report.title, { align: 'center' });
    doc.moveDown(0.5);
    doc.fontSize(10).fillColor('#666');
    doc.text(`Dataset: ${report.datasetName}`);
    doc.text(`Generado: ${new Date(report.generatedAt).toLocaleString('es-CO')}`);
    doc.text(`Registros: ${report.data.length}`);
    doc.moveDown(1);

    // Estadísticas
    if (report.includeStatistics && report.fields) {
      doc.fontSize(14).fillColor('#000').text('Estadísticas', { underline: true });
      doc.moveDown(0.5);
      
      report.fields.forEach(field => {
        const values = report.data.map(r => parseFloat(r[field])).filter(v => !isNaN(v));
        if (values.length > 0) {
          const stats = calcStats(values);
          doc.fontSize(11).font('Helvetica-Bold').text(`${field}:`);
          doc.fontSize(10).font('Helvetica').fillColor('#444');
          doc.text(`  • Promedio: ${stats.mean}`);
          doc.text(`  • Mínimo: ${stats.min} | Máximo: ${stats.max}`);
          doc.text(`  • Mediana: ${stats.median}`);
          doc.text(`  • Desviación estándar: ${stats.stdDev}`);
          doc.text(`  • Total registros: ${stats.count}`);
          doc.moveDown(0.5);
        }
      });
    }

    // Configuración del agente
    if (report.agentConfig && Object.keys(report.agentConfig).length > 0) {
      doc.moveDown(0.5);
      doc.fontSize(14).fillColor('#000').text('Configuración Aplicada', { underline: true });
      doc.moveDown(0.5);
      doc.fontSize(10).fillColor('#444');
      Object.entries(report.agentConfig).forEach(([key, value]) => {
        doc.text(`${key}: ${value}`);
      });
    }

    // Footer
    doc.moveDown(1);
    doc.fontSize(10).fillColor('#999');
    doc.text('Reporte generado automáticamente por Sistema de Análisis de Datos', { align: 'center' });

    doc.end();

    stream.on('finish', () => {
      res.json({ success: true, filename, path: `/reports/${filename}` });
    });
    
    stream.on('error', (err) => {
      res.status(500).json({ error: 'Error al generar PDF: ' + err.message });
    });
    
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 8. Descargar PDF
app.get('/reports/:filename', (req, res) => {
  const filepath = path.join(__dirname, 'reports', req.params.filename);
  if (fs.existsSync(filepath)) {
    res.download(filepath);
  } else {
    res.status(404).json({ error: 'Archivo no encontrado' });
  }
});

// Error handler global
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Error interno del servidor' });
});

// Iniciar
app.listen(PORT, () => {
  console.log(`🚀 Servidor: http://localhost:${PORT}`);
  console.log(`📊 Abre index.html en tu navegador`);
  console.log(`💾 Base de datos SQLite conectada`);
});