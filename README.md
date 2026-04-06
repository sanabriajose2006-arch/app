# 📊 Sistema Profesional de Análisis y Reportes

Una aplicación web completa para recolectar información, analizarla con estadísticas avanzadas, diseñar reportes personalizados y generar PDFs profesionales con gráficos y dashboards interactivos.

## ✨ Características Principales

- **Recolección de Datos**: Importa CSV, JSON o ingresa datos manualmente
- **Dashboard Interactivo**: Interfaz profesional y responsiva
- **Análisis Estadístico**: Calcula promedio, desviación estándar, varianza, min, max, etc.
- **Gráficos Dinámicos**: Gráficos de barras, líneas, pie y doughnut
- **Agente Configurable**: Personaliza parámetros del análisis
- **Generación de PDFs**: Reportes profesionales descargables
- **Gestión de Reportes**: Almacena y administra múltiples reportes

## 🛠️ Tecnologías Utilizadas

- **Backend**: Node.js + Express.js
- **Frontend**: HTML5 + CSS3 + JavaScript Vanilla
- **Gráficos**: Chart.js
- **PDFs**: PDFKit
- **API**: RESTful

## 📦 Instalación

### Requisitos Previos
- Node.js 14+ 
- npm o yarn

### Pasos

1. **Clonar/Descargar el proyecto**
```bash
unzip nombre_apellido_final_aplicaciones1.zip
cd nombre_apellido_final_aplicaciones1
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Iniciar el servidor**
```bash
node server.js
```

4. **Abrir la aplicación**
- Servidor: http://localhost:5000
- Dashboard: http://localhost:3000

O simplemente abre `index.html` en tu navegador (funciona offline para la interfaz).

## 📚 Cómo Usar

### 1. Cargar Datos
- Ve a la sección "Cargar Información"
- Selecciona el tipo: CSV, JSON o Manual
- Carga tus datos
- Click en "Cargar Dataset"

**Formatos Soportados:**
- **CSV**: header1,header2,header3\nvalor1,valor2,valor3
- **JSON**: [{"campo": "valor", "numero": 100}]

### 2. Configurar Reporte
- Ingresa título del reporte
- Selecciona el dataset a analizar
- Marca qué incluir (Estadísticas, Gráficos)
- Especifica campos a analizar
- Configura parámetros del agente (JSON)

### 3. Generar y Exportar
- Click en "Generar Reporte"
- Visualiza estadísticas y gráficos
- Click en "Exportar a PDF" para descargar

## 🔧 Configuración del Agente

El sistema permite personalizar el análisis con parámetros JSON:

```json
{
  "precision": "alta",
  "detalle": "completo",
  "formato": "profesional",
  "incluir_graficos": true,
  "idioma": "es"
}
```

## 📁 Estructura del Proyecto

```
nombre_apellido_final_aplicaciones1/
├── server.js           # Servidor Express (API)
├── index.html          # Dashboard Frontend
├── package.json        # Dependencias
├── package-lock.json
└── reports/            # PDFs generados (se crea automáticamente)
```

## 🎯 Casos de Uso

- **Análisis de Ventas**: Importa datos de ventas y genera reportes con tendencias
- **Investigación**: Recolecta datos de encuestas y visualiza estadísticas
- **Reportes Ejecutivos**: Crea reportes profesionales para presentaciones
- **Auditoría**: Documenta análisis detallados en PDFs formales

## 📊 Tipos de Análisis

- Media aritmética
- Mediana
- Mínimo y Máximo
- Varianza
- Desviación estándar
- Conteo de registros
- Análisis por campo

## 📈 Opciones de Gráficos

- Gráficos de Barras (Bar)
- Gráficos de Líneas (Line)
- Gráficos Pie (Circular)
- Gráficos Doughnut (Rosquilla)

## 🔐 Notas de Seguridad

- Los datos se almacenan en memoria durante la sesión
- Para producción, integra una base de datos (MongoDB, PostgreSQL, etc.)
- Valida todas las entradas en el servidor
- Usa HTTPS en producción

## 📄 Generación de PDFs

Los reportes incluyen:
- Título y metadata
- Información del dataset
- Estadísticas detalladas por campo
- Configuración del agente aplicada
- Notas del analizador
- Fecha y hora de generación

## 🚀 Mejoras Futuras

- Integración con base de datos
- Autenticación de usuarios
- Más tipos de gráficos
- Exportación a Excel
- Plantillas personalizables
- Sistema de plantillas para reportes
- Dashboard en tiempo real
- Análisis de series temporales

## 🤝 Soporte

Para problemas:
1. Verifica que Node.js esté instalado
2. Ejecuta `npm install` nuevamente
3. Cierra el navegador y vuelve a abrir
4. Reinicia el servidor

## 📝 Licencia

Proyecto educativo - 2026

## 👨‍💻 Autor

Estudiante de [Tu carrera/institución]

---

**Última actualización**: Abril 2026
