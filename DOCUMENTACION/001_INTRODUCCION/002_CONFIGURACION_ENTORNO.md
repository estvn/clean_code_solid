# Instalaciones y Configuración del Entorno de Desarrollo

**Objetivos:**

- Instalar y configurar Visual Studio Code como editor de código principal
- Configurar Node.js en su versión adecuada (v10 o superior)
- Instalar npm y dependencias globales necesarias (Jest)
- Configurar extensiones recomendadas para TypeScript y productividad
- Verificar el correcto funcionamiento del entorno mediante comandos de terminal

---

## Editor de Código: Visual Studio Code

### Recomendación Principal

> "Yo ya estoy trabajando con Visual Studio Code, ya años trabajando con este editor de código, me gusta mucho. Es opcional, ustedes no necesitan obligatoriamente instalarlo, pero ampliamente se los recomiendo."

**Instalación por Sistema Operativo:**

| Sistema Operativo | Método |
|-------------------|--------|
| **Windows** | Descargar instalador `.exe` → Next → Next → Finalizar |
| **macOS** | Descargar `.dmg` → Arrastrar a Applications |
| **Linux** | Descargar `.deb` o `.rpm` según distribución |

> "Solo descargan un instalador, Next and Next, y se acabó el asunto. Lo abren de una vez para que ya esté configurado."

### Temas y Personalización

| Elemento | Configuración | Instalación |
|----------|---------------|-------------|
| **Tema** | Tokyo Night | Extensiones → Buscar → Instalar |
| **Iconos** | Material Icon Theme | Extensiones → Buscar → Instalar |

### Barra de Estado Inferior

> "Voy a notar que yo tengo esta barra de aquí abajo. Yo deshabilité el menú de la izquierda y esa barra de aquí abajo. La logro con la extensión **Activitus Bar**."

```bash
# Extensión para barra de estado personalizada
Extensión: Activitus Bar
Propósito: Visualizar estado del proyecto en la parte inferior
```

---

## Node.js - Entorno de Ejecución JavaScript

### Versiones Recomendadas

> "Pueden usar cualquiera de las dos versiones. Si ustedes realmente no necesitan las últimas características de Node, entonces perfectamente vayan a usar la opción recomendada."

| Versión | Recomendación |
|---------|---------------|
| **Node 10+** | Mínimo requerido |
| **Node 12+** | Suficiente para el curso |
| **Node LTS** | Versión recomendada para estabilidad |

> "Con que estén en la versión 10 o 12 de Node para arriba, es más que suficiente. No ocupamos gran cosa de Node."

### Instalación

1. Descargar desde [nodejs.org](https://nodejs.org)
2. Instalador Next → Next (sin configuración especial)
3. Verificar instalación:

```bash
node --version
# Ejemplo de salida: v18.17.0

npm --version
# Ejemplo de salida: 9.6.7
```

> "Hagan `node --version` y ustedes deberían tener una respuesta, ya sea esta o superior, y estamos bien."

---

## Terminal Recomendada (macOS)

### Warp Terminal

> "Para Mac, también les recomendaría que prueben este programa que se llama **Warp**, el cual es bien interesante y bien útil. Ayuda mucho a mantener un historial de lo que es su terminal o los comandos."

| Característica | Beneficio |
|----------------|-----------|
| Historial de comandos | Acceso rápido a comandos previos |
| Bloques de entrada/salida | Visualización clara de resultados |
| Editor integrado | Escritura de comandos multilínea |

> "Desafortunadamente solo se encuentra ahorita en estos momentos para Mac OS X, pero vale la pena que lo usen."

---

## Instalación de Jest (Opcional)

### Comando de Instalación Global

> "Yo voy a estar trabajando con Jest, que es totalmente opcional. Ustedes si quieren pueden instalar Jest."

```bash
# Instalación global (requiere permisos de administrador)
npm install --global jest
```

### Permisos por Sistema Operativo

| Sistema Operativo | Comando | Nota |
|-------------------|---------|------|
| **Windows** | `npm install --global jest` | Abrir terminal como Administrador |
| **Linux / macOS** | `sudo npm install --global jest` | Usar `sudo` antes del comando |

> "Cuando miran `--global` o `-g`, significa que hay que instalar esto como administrador o super usuario. Para Linux o macOS ponen `sudo`, espacio, y `npm install --global jest`."

### Verificación de Instalación

```bash
jest --version
```

---

## Extensiones de Visual Studio Code

### Extensión: Auto Import (Opcional)

> "Hay una extensión que puede servirles bastante: **Auto Import**. Yo les pediría que no la instalen menos de que ustedes tengan problemas con las auto-importaciones."

| Situación | Acción |
|-----------|--------|
| Las auto-importaciones funcionan correctamente | No instalar |
| No se encuentran las auto-importaciones | Instalar Auto Import |

```bash
# Nombre de la extensión
Auto Import
# Publicador: steoates
```

### Problema que resuelve Auto Import

> "Si ustedes escriben algún código y ven que a mí automáticamente me importa algo y a ustedes no les pasó, pues podría ser esa extensión que les ayude."

```typescript
// Sin Auto Import - escribir esto no importa automáticamente
import { useState } from 'react';  // Toca escribirlo manualmente

// Con Auto Import - al escribir 'useState', se importa automáticamente
// La extensión agrega la línea de import por usted
```

---

## Navegador Web

### Recomendación

> "Yo ya estoy trabajando con Google Chrome. Ustedes perfectamente pueden usar Firefox o cualquier navegador web de su preferencia."

**Requisito obligatorio:**

> "Lo único importante es que tienen que ser capaces de ver la consola de JavaScript, que es importante."

### Acceso a Consola JavaScript

| Navegador | Atajo | Ruta |
|-----------|-------|------|
| **Chrome** | `F12` o `Ctrl+Shift+I` | → Console |
| **Firefox** | `F12` o `Ctrl+Shift+I` | → Consola |
| **Edge** | `F12` o `Ctrl+Shift+I` | → Console |

---

## Verificación Completa del Entorno

### Lista de Verificación

```bash
# 1. Verificar Node.js
node --version
# ✅ Debe mostrar v10.0.0 o superior

# 2. Verificar npm
npm --version
# ✅ Debe mostrar versión instalada

# 3. Verificar Jest (opcional)
jest --version
# ✅ Debe mostrar versión si se instaló

# 4. Abrir VS Code
code --version
# ✅ Debe mostrar versión de VS Code (si está en PATH)
```

### Configuración Visual Studio Code

- [ ] Tema Tokyo Night instalado
- [ ] Iconos Material Theme instalados
- [ ] Activitus Bar instalada (opcional)
- [ ] Auto Import instalada (solo si hay problemas)

---

## Resumen Rápido de la Sesión

| Aspecto | Detalle |
|---------|---------|
| **Instructor** | [Nombre no mencionado en esta sesión] |
| **Editor principal** | Visual Studio Code (opcional pero recomendado) |
| **Node.js requerido** | Versión 10 o superior (recomendado LTS) |
| **Extensión clave** | Activitus Bar (barra inferior) |
| **Tema usado** | Tokyo Night |
| **Iconos usados** | Material Icon Theme |
| **Extensión condicional** | Auto Import (solo si hay problemas con importaciones) |
| **Terminal recomendada (Mac)** | Warp |
| **Navegador** | Cualquiera con consola JavaScript |
| **Comando verificación** | `node --version` |
| **Jest** | Opcional, instalar con `npm install --global jest` |