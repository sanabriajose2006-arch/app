# 🎯 GUÍA RÁPIDA DE INSTALACIÓN Y EJECUCIÓN

## ⚡ Requisitos
- **Node.js 14+** - Descarga desde https://nodejs.org/

## 📥 Instalación (3 pasos)

### 1️⃣ Descomprimir la carpeta
```bash
unzip nombre_apellido_final_aplicaciones1.zip
cd nombre_apellido_final_aplicaciones1
```

### 2️⃣ Instalar dependencias
```bash
npm install
```

### 3️⃣ Iniciar el servidor
```bash
npm start
```

Espera hasta ver:
```
🚀 Servidor corriendo en http://localhost:5000
📊 Panel de control: http://localhost:3000
```

## 🌐 Acceder a la Aplicación

1. Abre tu navegador
2. Ve a: **http://localhost:5000** (servidor) 
3. O abre: **index.html** directamente en el navegador

## 📝 Usar la Aplicación

### Opción A: Con datos de ejemplo
1. En "Cargar Información" → Tipo: CSV
2. Selecciona archivo: **DATOS_EJEMPLO.csv**
3. Click: "Cargar Dataset"

### Opción B: Con tus propios datos
1. Prepara un CSV o JSON con tus datos
2. Ve a "Cargar Información"
3. Selecciona tipo y sube tu archivo
4. Click: "Cargar Dataset"

### Crear un Reporte
1. En "Configurar Reporte" → Ingresa título
2. Selecciona el dataset
3. Especifica campos a analizar (ej: cantidad, precio, total)
4. Click: "Generar Reporte"

### Exportar a PDF
1. Genera un reporte primero
2. Click: "Exportar a PDF"
3. Se descargará automáticamente

## 📊 Características Incluidas

✅ Carga de datos (CSV, JSON, Manual)
✅ Dashboard interactivo
✅ Análisis estadístico completo
✅ Gráficos dinámicos (barras, líneas, pie)
✅ Agente configurable
✅ Generación de PDFs profesionales
✅ Gestión de múltiples reportes
✅ Interfaz responsiva

## 🛠️ Estructura del Proyecto

```
nombre_apellido_final_aplicaciones1/
├── index.html              ← Abre esto en el navegador
├── server.js               ← Backend (Express)
├── package.json            ← Dependencias
├── DATOS_EJEMPLO.csv       ← Datos para pruebas
├── README.md               ← Documentación completa
└── reports/                ← PDFs generados
```

## ❌ Solución de Problemas

### "Node.js no encontrado"
→ Instálalo desde https://nodejs.org/

### "Puerto 5000 ya en uso"
→ Abre otro terminal y busca: `lsof -i :5000` (Mac/Linux)
→ O cambia el puerto en `server.js` línea 87

### "npm command not found"
→ Cierra y reabre el terminal después de instalar Node.js

### Los gráficos no se muestran
→ Asegúrate de que Chart.js se haya cargado correctamente
→ Abre la consola (F12) y verifica que no haya errores

## 🚀 Después de la Instalación

- Los archivos están listos para GitHub
- El .gitignore está configurado
- El README tiene toda la documentación
- Los reportes se guardan en `reports/`

## 📧 Preguntas Frecuentes

**¿Debo ejecutar algo más?**
No, solo: `npm install` y `npm start`

**¿Dónde se guardan los reportes?**
En la carpeta `reports/` y también en memoria

**¿Puedo usar mis datos?**
Sí, cualquier CSV o JSON funcionará

**¿Necesito internet?**
No, funciona completamente offline (excepto la descarga)

---

**¡Listo! Tu aplicación está completa y funcional. Ahora puedes:**
1. Hacer un commit en Git
2. Compartir el enlace a GitHub
3. Hacer la presentación

**Fecha de entrega**: 15 de abril de 2026, 13:00
