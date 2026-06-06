# Configuración del Proyecto Base y Estructura de Trabajo

**Objetivos:**

- Comprender la estructura del proyecto monolítico que se usará durante todo el curso
- Aprender a clonar, forkear o descargar el repositorio base
- Instalar dependencias usando Yarn o npm
- Ejecutar el servidor de desarrollo con recarga en vivo (live reload)
- Acceder a las herramientas de desarrollo del navegador para depuración

---

## Estructura del Proyecto

### Proyecto Base (Bit)

> "Es un proyecto en el cual nosotros vamos a estar avanzando. Es un proyecto de Bit. No se preocupen si no saben qué es Bit, no hace falta que sepan qué es Bit."

| Característica | Descripción |
|----------------|-------------|
| **Tipo** | Proyecto Bit (sistema de componentes) |
| **Evolución** | Crece en complejidad gradualmente |
| **Organización** | Un mismo proyecto a lo largo de todo el curso |
| **Ejercicios** | Múltiples, desde sencillos hasta complejos |

### Contenido Inicial del Proyecto

```
Clean-Solid/
├── package.json          # Dependencias y scripts
├── tsconfig.json         # Configuración de TypeScript
├── main.ts               # Punto de entrada principal
├── .gitignore
└── node_modules/         # (Se genera tras instalación)
```

> "Van a notar que no hay mucho, no hay casi nada. Tenemos nuestro main, tenemos tsconfig, tenemos una configuración de TypeScript donde no hay mucho que hacer ahí."

---

## Obtención del Código Fuente

### Métodos Disponibles

| Método | Comando / Acción | Cuándo usar |
|--------|------------------|-------------|
| **Fork + Clone** | `git clone <url-del-fork>` | Quieres guardar tus cambios en GitHub |
| **Clone directo** | `git clone <url-del-repositorio>` | Solo quieres seguir el curso localmente |
| **Descarga ZIP** | Clic en "Download ZIP" | No usas Git o quieres la forma más sencilla |

> "Hagan clic aquí, lo voy a descargar, esto lo deja aquí en la carpeta de descargas, lo voy a pasar a mi escritorio, voy a descomprimirlo."

### Acceso a Ramas por Sección

> "Al final de cada una de las secciones van a tener la referencia exactamente a la rama respectiva por si acaso ustedes quieren el código para compararlo con el suyo."

```
Repositorio/
├── main              # Rama principal
├── section/01-intro  # Final sección 1
├── section/02-srp    # Final sección 2
├── section/03-ocp    # Final sección 3
└── ...
```

---

## Instalación de Dependencias

### Comandos

```bash
# Usando Yarn (recomendado por el instructor)
yarn install

# Usando npm (alternativa)
npm install
```

> "Ejecutamos el comando de `yarn` o `npm install` y esto va a realizar la instalación de nuestros módulos de Node, que son básicamente lo que nos hace falta para poder correr el proyecto."

### Comparativa de Comandos

| Acción | Yarn | npm |
|--------|------|-----|
| Instalar dependencias | `yarn` | `npm install` |
| Ejecutar dev | `yarn dev` | `npm run dev` |

> "Yo a lo largo del curso voy a estar trabajando con Yarn."

---

## Ejecución del Servidor de Desarrollo

### Comando Principal

```bash
# Usando Yarn
yarn dev

# Usando npm
npm run dev
```

### Características del Servidor

| Característica | Descripción |
|----------------|-------------|
| **Live reload** | Recarga instantánea al guardar cambios |
| **Servidor local** | http://localhost:[puerto] |
| **Tecnología base** | Bit |

> "Esto va a montar un localhost o un servidor local, el cual tiene live load. Es casi instantáneo debido a Bit."

### Verificación del Script en package.json

> "Si no se acuerdan, en el `package.json` ustedes tienen el `dev`, tienen el `build` y tienen el `test`. La verdad es que todo esto de aquí no nos va a servir para nada a lo largo de este curso. Vamos a estar trabajando más que todo con el script `dev`."

```json
// package.json (estructura típica)
{
  "scripts": {
    "dev": "bit dev",      // ← El que usaremos
    "build": "bit build",  // ← No se usará
    "test": "bit test"     // ← No se usará
  }
}
```

---

## Herramientas de Desarrollo del Navegador

### Acceso a Consola JavaScript

> "Lo único que vamos a ocupar es poder mostrar la consola en el navegador web."

| Método | Atajo / Acción |
|--------|----------------|
| **Click derecho** | Inspeccionar → pestaña Consola |
| **Teclado (Windows/Linux)** | `F12` o `Ctrl+Shift+I` |
| **Teclado (Mac)** | `Cmd+Option+I` |
| **Menú Chrome** | ⋮ → Más herramientas → Herramientas para desarrolladores |

> "Le dan click derecho, le dan inspeccionar y luego van a la parte de consola. Creo que esa es la forma más rápida para mí."

### Importancia de la Consola

> "Esto es algo que nosotros vamos a usar muchísimo a lo largo del curso."

**Usos principales:**
- Depuración de código TypeScript compilado
- Visualización de `console.log()`
- Pruebas rápidas de fragmentos de código
- Monitoreo de errores en tiempo real

---

## Flujo de Trabajo Diario

### Comandos Esenciales

```bash
# 1. Ubicarse en la carpeta del proyecto
cd Clean-Solid

# 2. Instalar dependencias (solo la primera vez)
yarn install

# 3. Iniciar servidor de desarrollo
yarn dev

# 4. Mantener el servidor corriendo mientras se programa
# Los cambios se reflejan automáticamente
```

### Lista de Verificación Diaria

- [ ] Abrir Visual Studio Code en la carpeta del proyecto
- [ ] Abrir terminal integrada (`Ctrl+ñ` o `Ctrl+J` en VS Code)
- [ ] Ejecutar `yarn dev` (si no está corriendo)
- [ ] Abrir navegador en `localhost`
- [ ] Abrir herramientas de desarrollo (consola)
- [ ] ¡Comenzar a programar!

---

## Cierre de Sesión

### Al Finalizar la Jornada

> "Cuando ustedes terminan de usar o terminan las jornadas de estudios, cierran el Visual Studio Code."

**Recomendación:** No es necesario detener el servidor manualmente, al cerrar VS Code se detendrá.

### Próximos Pasos

> "Cerremos todo y nos vemos en la próxima sección donde ya vamos a comenzar a realizar nuestros ejercicios y empezar a aprender un poco más sobre Clean Code, sobre los Code Smells, sobre los principios SOLID y en general, escribir un código que sea fácil de leer y de mantener."

---

## Resumen Rápido de la Sesión

| Aspecto | Detalle |
|---------|---------|
| **Tipo de proyecto** | Bit (monorepo de componentes) |
| **Gestor de paquetes** | Yarn (recomendado) / npm (alternativa) |
| **Comando de inicio** | `yarn dev` o `npm run dev` |
| **Script principal** | `dev` (el único que usaremos) |
| **Live reload** | Sí, integrado por Bit |
| **Obtener código** | Fork, clone directo o descarga ZIP |
| **Ramas por sección** | Disponibles para comparar código |
| **Herramienta clave** | Consola del navegador (F12 → Console) |
| **Navegador recomendado** | Google Chrome (por familiaridad del instructor) |
| **Primera instalación** | `yarn install` o `npm install` |