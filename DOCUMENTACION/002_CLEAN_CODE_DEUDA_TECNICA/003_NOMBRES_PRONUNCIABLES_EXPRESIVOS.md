# Nombres Pronunciables y Expresivos en TypeScript

**Objetivos:**

- Comprender la obligatoriedad de usar inglés para nombres de variables, funciones, clases e interfaces
- Aprender a usar nombres pronunciables (no abreviaturas crípticas)
- Diferenciar entre convenciones de nomenclatura por lenguaje (snake_case vs camelCase)
- Evitar ahorrarse caracteres en nombres (priorizar expresividad sobre brevedad)
- Eliminar información técnica redundante en nombres (evitar `IUser`, `AbstractUser`, `UserImpl`)
- Aplicar la regla de que los comentarios no deberían ser necesarios si los nombres son claros
- Configurar y practicar con el proyecto base del curso

---

## Reglas Fundamentales para Nombres

### 1. Inglés Obligatorio

> "Los nombres de las variables tienen imprescindiblemente que estar escritas en inglés."

| Correcto | Incorrecto |
|----------|-------------|
| `userName` | `nombreUsuario` |
| `calculateTotal` | `calcularTotal` |
| `isActive` | `estaActivo` |

### 2. Nombres Pronunciables

> "Deben de ser pronunciables."

| Correcto (pronunciable) | Incorrecto (no pronunciable) |
|-------------------------|------------------------------|
| `createdAt` | `crdAt` |
| `customerType` | `custTyp` |
| `daysSinceLastModification` | `dslm` |

### 3. Convenciones por Lenguaje

> "Hay que seguir las convenciones de cada lenguaje."

| Lenguaje | Convención principal | Excepción |
|----------|---------------------|-----------|
| **TypeScript/JavaScript** | camelCase para variables y funciones | PascalCase para clases e interfaces |
| **Python** | snake_case (prioritario) | También puede usar camelCase |
| **Java/C#** | camelCase para variables, PascalCase para clases | - |

```typescript
// TypeScript/JavaScript - Convención estándar
let userName: string;           // camelCase
function calculatePrice() {}    // camelCase

class UserAccount {}            // PascalCase
interface UserRepository {}     // PascalCase
```

> "En Python se acostumbra dar prioridad a snake case (nombres con guiones bajos), pero en la mayor parte de las veces, inclusive en Python, ustedes también pueden trabajar con camel case."

### 4. Nombres Expresivos (No Abreviaturas)

> "Debemos intentar no ahorrarnos caracteres en nombres. La idea es que cada uno de esos nombres sea bien expresivo."

```typescript
// ❌ MALO - No hay información semántica
const n = 73;
const ntx = 0.15;
const cat = 3;
const ddmmyy4 = "1990-01-15";

// ✅ BUENO - Nombres expresivos
const numberOfUnits = 73;
const tax = 0.15;
const category = 3;
const birthday = "1990-01-15";
```

> "Si yo veo `tax`, ya sé que es el impuesto. `cat` puede ser un gato, puede ser category, puede ser cualquier cosa."

### 5. Ausencia de Información Técnica Redundante

> "Debemos evitar incluir la forma o implementación dependiendo de la tecnología que estemos utilizando."

```typescript
// ❌ MALO - Información técnica redundante
abstract class AbstractUser {}      // Ya sé que es abstracta por la palabra 'abstract'
interface IUser {}                  // La 'I' es redundante
class UserMixin {}                  // No necesito 'Mixin' en el nombre
class UserImplementation {}         // No necesito 'Implementation'

// ✅ BUENO - Nombres limpios
abstract class User {}              // La palabra 'abstract' ya está en la definición
interface User {}                   // Se sobreentiende que es interfaz
class UserService {}                // Expresa su propósito, no su implementación
```

> "Si estuviéramos trabajando en Dart, puedo hacer que sea una clase abstracta, pero no le voy a poner `class AbstractUser` porque cuando estén usando esa implementación ya viene la palabra `abstract` en algún lugar. No hace falta volver a ponerlo."

---

## Configuración del Proyecto para Ejercicios

### Estructura de Carpetas

```bash
# Desde la raíz del proyecto creado en la sección 1
source/
├── clean-code/
│   └── 01-names.ts          # ← Crear este archivo
└── (otros archivos existentes)
```

### Creación del Archivo

```bash
# En Visual Studio Code
1. Navegar a carpeta source/
2. Crear carpeta clean-code/
3. Crear archivo 01-names.ts dentro de clean-code/
```

### Contenido Inicial (desde GIST)

```typescript
// Función anónima autoinvocada (IIFE) - el contenido es lo importante
(() => {
    // MALOS NOMBRES - Ejemplo problemático
    const files = [
        { id: 1, f: false },
        { id: 2, f: true },
        { id: 3, f: false },
        { id: 4, f: true }
    ];
    
    // Comentario necesario porque el nombre no es claro
    // Archivos a evaluar, los marcados para borrar
    
    const flaggedFiles = files.filter(f => f.f);
    
    // Más malos nombres
    const ddmmyy4 = "1990-01-15";
    const d = 23;
    const n = 42;
    const ntx = 0.15;
    const cat = 5;
    
    // Malos nombres para clases/interfaces
    abstract class AbstractUser {}
    interface IUser {}
    class UserMixin {}
    class UserImplementation {}
})();
```

---

## Análisis del Ejemplo Práctico

### El Problema de la Variable `f`

```typescript
// ❌ CÓDIGO ORIGINAL - Difícil de entender
const files = [
    { id: 1, f: false },
    { id: 2, f: true },
    { id: 3, f: false },
    { id: 4, f: true }
];

// Necesito leer el comentario para entender
// Archivos a evaluar, los marcados para borrar

const flaggedFiles = files.filter(f => f.f);
//                                         ↑
//                                  ¿Qué es 'f.f'?
```

```typescript
// ✅ CÓDIGO REFACTORIZADO - Autoexplicativo
const filesToEvaluate = [
    { id: 1, markedForDeletion: false },
    { id: 2, markedForDeletion: true },
    { id: 3, markedForDeletion: false },
    { id: 4, markedForDeletion: true }
];

// No necesito comentario - el nombre lo explica todo
const filesToDelete = filesToEvaluate.filter(file => file.markedForDeletion);
```

> "Si yo le pongo `filesToEvaluate.map()` y aquí pongo `file => file.markedForDeletion`, ya tiene mucho más sentido. No estamos haciendo nada sorprendente, no es código difícil, pero así de fácil se puede complicar todo si no seguimos las buenas prácticas."

### El Caso Especial de `id`

> "Solamente el `id` es algo universal, algo estándar que se usa en muchas bases de datos. `id` como identificador único está bien. Pero esa `f` no me dice absolutamente nada."

---

## Ejercicio Práctico Propuesto

### Variables a Renombrar

El instructor proporciona un GIST con variables problemáticas. La tarea es renombrar cada una:

| Código original | Problema | Posible mejora |
|-----------------|----------|----------------|
| `ddmmyy4` | No expresivo, formato ambiguo | `birthday` |
| `d = 23` | Una letra, sin contexto | `elapsedDays` o `daysSinceLastModification` |
| `n = 42` | Sin significado | `numberOfFilesInDirectory` |
| `ntx = 0.15` | Abreviatura críptica | `tax` |
| `cat = 5` | Ambigüedad (gato/categoría) | `category` o `maxClassesPerStudent` |
| `nombre` | Español (debe ser inglés) | `firstName` |
| `apellido` | Español (debe ser inglés) | `lastName` |

### Solución Propuesta por el Instructor

```typescript
// ✅ SOLUCIÓN REFACTORIZADA
const birthday = "1990-01-15";
const elapsedDays = 23;                    // o daysSinceLastModification
const numberOfFilesInDirectory = 42;
const tax = 0.15;
const maxClassesPerStudent = 5;
const firstName = "John";
const lastName = "Doe";
const daysSinceLastModification = 12;
```

---

## La Objeción de "Nombres muy largos"

### Respuesta del Instructor

> "Tal vez más de uno dice 'este nombre es larguísimo, esto hace que pese más y sea mucho más pesado'. No es lo mismo cargar una variable de una palabra que una de esta manera."

```typescript
// El desarrollador novato piensa:
const a = 42;                          // "Más corto, mejor"

// El desarrollador experto sabe:
const numberOfFilesInDirectory = 42;   // "Más expresivo, mejor"
```

### La Verdad sobre los Bundlers

> "Recuerden que en la mayor parte de los lenguajes de programación hoy en día, los bundlers también terminan minificando su código y eso lo hacen de manera perfecta. Ustedes no se preocupen."

```typescript
// Código que escribes (desarrollo)
const numberOfFilesInDirectory = 42;

// Código que llega a producción (minificado)
const a = 42;  // ← El bundler lo renombra automáticamente
```

> "Lo importante nuevamente es que sea fácil de leer para ustedes y otros desarrolladores. La computadora eventualmente traduce estas variables a nombres óptimos para trabajar por su lado."

---

## Refactorización de Clases e Interfaces

### Ejemplo de Nombres Técnicos Redundantes

```typescript
// ❌ MALO - Repiten información técnica
abstract class AbstractUser {}
interface IUser {}
class UserMixin {}
class UserImplementation {}
```

### Nombres Limpios

```typescript
// ✅ BUENO - Claros y sin redundancia
abstract class User {}       // La palabra 'abstract' está en la definición
interface User {}            // Se sabe que es interfaz por el contexto
class UserService {}         // Expresa propósito
class UserRepository {}      // Expresa propósito
```

---

## La Regla del Comentario Innecesario

> "Si ustedes tienen que poner un comentario sobre lo que hace la siguiente línea, significa que esa siguiente línea no está lo suficientemente clara. Ahí podríamos pensar en asignar un mejor nombre."

```typescript
// ❌ MALO - Comentario necesario porque el nombre es malo
// Archivos a evaluar, los marcados para borrar
const files = [{ id: 1, f: false }];

// ✅ BUENO - Comentario redundante (no debería existir)
// Archivos a evaluar, los marcados para borrar
const filesToEvaluate = [{ id: 1, markedForDeletion: false }];
//                         ↑ El nombre ya dice todo
```

---

## Lista de Verificación para Nombres

| Criterio | Pregunta para verificar |
|----------|------------------------|
| **Inglés** | ¿El nombre está en inglés? |
| **Pronunciable** | ¿Puedo leerlo en voz alta? |
| **Expresivo** | ¿Entiendo qué representa sin contexto adicional? |
| **Sin abreviaturas** | ¿Evité abreviaturas como `ntx`, `cat`, `f`? |
| **Convención del lenguaje** | ¿Respeto camelCase/PascalCase según corresponda? |
| **Sin redundancia técnica** | ¿Evité `IUser`, `AbstractUser`, `UserImpl`? |
| **Sin comentario necesario** | ¿El nombre es tan claro que no necesita comentario? |

---

## Frases Clave del Instructor

> "Intentemos no ahorrarnos caracteres en nombres. La idea es que cada uno de esos nombres sea bien expresivo."

> "No me sirve `const n = 73`. No tengo la menor idea de qué puede ser esa `n`."

> "`cat` puede ser un gato, puede ser categoría, puede ser cualquier cosa."

> "Si no seguimos correctamente las buenas prácticas y recomendaciones, así de fácil se puede complicar todo."

> "No es que ustedes estén obligados a hacerlo, no es que el programa no va a funcionar si no lo hace. Nada más tengan presente eso."

---

## Resumen Rápido de la Sesión

| Aspecto                         | Detalle                                                        |
| ------------------------------- | -------------------------------------------------------------- |
| **Instructor**                  | [Nombre no mencionado en esta sesión]                          |
| **Idioma obligatorio**          | Inglés                                                         |
| **Convención TypeScript**       | camelCase (variables), PascalCase (clases/interfaces)          |
| **Prohibido**                   | Abreviaturas no estándar, nombres de una letra                 |
| **Excepción aceptada**          | `id` (identificador universal)                                 |
| **Redundancia a evitar**        | `IUser`, `AbstractUser`, `UserImpl`                            |
| **Beneficio de nombres largos** | Claridad para humanos, minificado por bundlers                 |
| **Regla del comentario**        | Si necesitas comentario, el nombre no es suficientemente claro |
| **Ejercicio principal**         | Renombrar variables en `01-names.ts`                           |
| **Ubicación del código**        | `source/clean-code/01-names.ts`                                |