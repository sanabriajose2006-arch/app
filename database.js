const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, 'data.sqlite'));

// Crear tablas si no existen
db.exec(`
  CREATE TABLE IF NOT EXISTS datasets (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    type TEXT,
    data TEXT NOT NULL,
    createdAt TEXT,
    recordCount INTEGER
  );
  
  CREATE TABLE IF NOT EXISTS reports (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    datasetName TEXT,
    data TEXT NOT NULL,
    fields TEXT,
    chartType TEXT,
    includeStatistics INTEGER,
    includeCharts INTEGER,
    agentConfig TEXT,
    generatedAt TEXT
  );
`);

module.exports = {
  // Guardar dataset
  saveDataset: (name, type, data) => {
    const stmt = db.prepare('INSERT INTO datasets (name, type, data, createdAt, recordCount) VALUES (?, ?, ?, ?, ?)');
    const result = stmt.run(name, type, JSON.stringify(data), new Date().toISOString(), data.length);
    return { 
      id: result.lastInsertRowid, 
      name, 
      type, 
      data, 
      recordCount: data.length,
      createdAt: new Date().toISOString()
    };
  },
  
  // Obtener todos los datasets
  getDatasets: () => {
    const rows = db.prepare('SELECT * FROM datasets').all();
    return rows.map(d => ({
      id: d.id,
      name: d.name,
      type: d.type,
      data: JSON.parse(d.data),
      createdAt: d.createdAt,
      recordCount: d.recordCount
    }));
  },
  
  // Eliminar dataset
  deleteDataset: (id) => {
    const stmt = db.prepare('DELETE FROM datasets WHERE id = ?');
    const result = stmt.run(id);
    return result.changes > 0;
  },
  
  // Guardar reporte
  saveReport: (report) => {
    const stmt = db.prepare(`
      INSERT INTO reports (title, datasetName, data, fields, chartType, includeStatistics, includeCharts, agentConfig, generatedAt)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    const result = stmt.run(
      report.title,
      report.datasetName,
      JSON.stringify(report.data),
      JSON.stringify(report.fields),
      report.chartType,
      report.includeStatistics ? 1 : 0,
      report.includeCharts ? 1 : 0,
      JSON.stringify(report.agentConfig),
      new Date().toISOString()
    );
    return { 
      ...report, 
      id: result.lastInsertRowid,
      generatedAt: new Date().toISOString()
    };
  },
  
  // Obtener todos los reportes
  getReports: () => {
    const rows = db.prepare('SELECT * FROM reports').all();
    return rows.map(r => ({
      id: r.id,
      title: r.title,
      datasetName: r.datasetName,
      data: JSON.parse(r.data),
      fields: JSON.parse(r.fields),
      chartType: r.chartType,
      includeStatistics: !!r.includeStatistics,
      includeCharts: !!r.includeCharts,
      agentConfig: JSON.parse(r.agentConfig),
      generatedAt: r.generatedAt,
      recordCount: JSON.parse(r.data).length
    }));
  },
  
  // Obtener reporte por ID
  getReportById: (id) => {
    const r = db.prepare('SELECT * FROM reports WHERE id = ?').get(id);
    if (!r) return null;
    return {
      id: r.id,
      title: r.title,
      datasetName: r.datasetName,
      data: JSON.parse(r.data),
      fields: JSON.parse(r.fields),
      chartType: r.chartType,
      includeStatistics: !!r.includeStatistics,
      includeCharts: !!r.includeCharts,
      agentConfig: JSON.parse(r.agentConfig),
      generatedAt: r.generatedAt
    };
  }
};