# Nombres de Variables según Tipo de Dato (Arreglos, Booleanos, Números y Funciones)

**Objetivos:**

- Aplicar pluralización para nombrar arreglos (evitar `fruitList` cuando `fruits` es suficiente)
- Diferenciar entre nombres según el contenido real del arreglo (nombres vs instancias)
- Usar prefijos `is`, `has`, `can` para variables booleanas
- Evitar negaciones en nombres booleanos (`notEmpty` → `isEmpty`)
- Utilizar palabras específicas para números: `min`, `max`, `total`
- Construir nombres de funciones como "verbo + sustantivo"
- Evitar detalles de implementación en nombres de funciones (evitar `ifNotExists`)

---

## Nombres para Arreglos (Listas Iterables)

### El Problema de `fruit`

```typescript
// ❌ MALO - Singular sugiere un solo elemento
const fruit = ['manzana', 'platano', 'fresa'];
// Al leer 'fruit', pienso en una sola fruta, no en varias
```

> "Al leerlo sin observar el valor, yo pensaría que estamos hablando de una sola fruta. No estoy pensando en que voy a tener 2, 3 o 4."

| Nombre | Lo que sugiere | ¿Adecuado para arreglo? |
|--------|----------------|--------------------------|
| `fruit` | Una sola fruta | ❌ No |
| `fruitName` | El nombre de una fruta (string) | ❌ No |
| `fruitList` | Una lista de frutas | ⚠️ Mejor, pero con matices |
| `fruits` | Múltiples frutas | ✅ Sí |
| `fruitNames` | Múltiples nombres de frutas | ✅ Sí (más específico) |

### Escala de Calidad para Nombres de Arreglos

```typescript
// NIVEL 1: MALO
const fruit = ['manzana', 'platano', 'fresa'];

// NIVEL 2: MEJOR (pero con problemas de semántica)
const fruitList = ['manzana', 'platano', 'fresa'];
// Problema: No sé si contiene strings, objetos Fruit, o qué

// NIVEL 3: BUENO (genérico)
const fruits = ['manzana', 'platano', 'fresa'];
// Sé que son múltiples frutas

// NIVEL 4: EXCELENTE (específico sobre el contenido)
const fruitNames = ['manzana', 'platano', 'fresa'];
// Sé exactamente que son strings con nombres de frutas
```

> "Si nosotros tuviéramos `fruitList` o `fruits`, internamente tendría mejor nombre si internamente de ese arreglo nosotros tuviéramos instancias de clases o instancias de frutas. Pero en este caso, literalmente lo que tenemos son nombres de frutas."

### Regla de Oro para Arreglos

| Si el arreglo contiene... | Nombre recomendado |
|---------------------------|-------------------|
| Strings con nombres | `fruitNames`, `userNames` |
| Objetos/instancias | `fruits`, `users`, `products` |
| IDs numéricos | `userIds`, `productIds` |
| Fechas | `dates`, `timestamps` |

---

## Nombres para Variables Booleanas

### Prefijos que Ayudan

> "El uso de prefijos como `is`, `has`, `can` puede ayudar muchísimo a que la variable tenga mucho más sentido semántico por sí sola."

| Prefijo | Significado | Ejemplo |
|---------|-------------|---------|
| `is` | Estado o condición | `isActive`, `isOpen`, `isValid` |
| `has` | Posesión o contención | `hasFruit`, `hasValues`, `hasPermission` |
| `can` | Capacidad o permiso | `canWrite`, `canEdit`, `canDelete` |

### Ejemplos: Malos vs Buenos

```typescript
// ❌ MALOS - Sin contexto semántico
const open = true;        // ¿Qué está abierto?
const write = false;      // ¿Escribir qué?
const fruit = true;       // ¿Tiene fruta? ¿Es fruta? Sin sentido
const active = true;      // ¿Activo qué?
const noValues = true;    // Negación + sin contexto
const notEmpty = true;    // Doble negación mental
```

```typescript
// ✅ BUENOS - Claros y autoexplicativos
const isOpen = true;       // "Está abierto"
const canWrite = false;    // "Puede escribir"
const hasFruit = true;     // "Tiene fruta"
const isActive = true;     // "Está activo"
const hasValues = false;   // "Tiene valores" (falso = no tiene valores)
const isEmpty = false;     // "Está vacío" (falso = no está vacío)
```

> "Cuando nosotros estemos viendo `noValues` o `notEmpty`, y tenemos que dedicarle unas neuronas o tiempo para leer la variable y tratar de determinar qué contiene, significa que es un nombre malo. Rápidamente deberíamos poder leer esa variable y saber a qué se refiere."

### Regla: Siempre en Positivo

> "Su significado siempre sea positivo y eviten las negaciones en el nombre."

```typescript
// ❌ EVITAR negaciones en el nombre
const notEmpty = true;    // Fuerza doble negación mental: "not empty es true" = está vacío? No...
const noValues = true;    // "no values es true" = no hay valores

// ✅ USAR nombres positivos
const isEmpty = false;    // "isEmpty es false" = no está vacío
const hasValues = false;  // "hasValues es false" = no tiene valores
```

### Tabla de Comparación

| Mal nombre | Problema | Buen nombre | Claridad |
|------------|----------|-------------|----------|
| `open` | ¿Qué está abierto? | `isOpen` | El estado de "abierto" |
| `write` | ¿Escribir? ¿Quién? | `canWrite` | Permiso de escritura |
| `fruit` | Sin relación con boolean | `hasFruit` | Posesión de fruta |
| `active` | ¿Activo qué? | `isActive` | Estado activo |
| `noValues` | Negación confusa | `hasValues` | Posesión de valores |
| `notEmpty` | Negación + ambigüedad | `isEmpty` | Estado de vacío |

---

## Nombres para Variables Numéricas

### Palabras Útiles para Números

> "Podemos utilizar palabras como `min`, `max`, `total` para que quede más específico qué representa la variable numérica."

```typescript
// ❌ MALOS - Sin contexto
const fruits = 3;     // ¿Hay 3 frutas? ¿Máximo 3? ¿Mínimo 3?
const cars = 10;      // ¿Total de carros? ¿Límite?
```

```typescript
// ✅ BUENOS - Claros sobre el significado
const maxFruits = 3;      // Cantidad máxima permitida
const minFruits = 1;      // Cantidad mínima requerida
const totalFruits = 3;    // Suma total de frutas

const totalCars = 10;     // Total de carros en el sistema
const maxCars = 10;       // Límite máximo de carros
const availableCars = 10; // Carros disponibles actualmente
```

### Sufijos y Prefijos Recomendados

| Término | Uso | Ejemplo |
|---------|-----|---------|
| `max` | Límite superior | `maxUsers`, `maxRetries` |
| `min` | Límite inferior | `minAge`, `minLength` |
| `total` | Suma o conteo final | `totalSales`, `totalItems` |
| `count` | Número de elementos | `userCount`, `attemptCount` |
| `index` | Posición en secuencia | `currentIndex`, `selectedIndex` |
| `limit` | Restricción numérica | `rateLimit`, `pageLimit` |

> "`fruits = 3` no sé a qué se refiere. Yo tengo que sentarme y tratar de adivinar qué es. Puede ser que la persona quería determinar la cantidad máxima de frutas permitidas. Ah, `maxFruits`."

---

## Nombres para Funciones

### Estructura: Verbo + Sustantivo

> "Los nombres de las funciones deben representar acciones. Deben construirse usando el verbo que representa la acción seguido de un sustantivo."

```typescript
// ❌ MALO - No es claro
function user() {}           // ¿Obtener? ¿Crear? ¿Actualizar?
function handle() {}         // ¿Manejar qué?
function process() {}        // ¿Procesar qué y cómo?
```

```typescript
// ✅ BUENO - Verbo + Sustantivo
function createUser() {}     // Acción clara: crear
function updateUser() {}     // Acción clara: actualizar
function sendEmail() {}      // Acción clara: enviar
function validateFields() {} // Acción clara: validar
```

### Evitar Detalles de Implementación

> "El nombre de la función debe expresar lo que hace específicamente, pero también debe abstenerse de detallar la implementación."

```typescript
// ❌ EVITAR - Demasiados detalles en el nombre
function createUserIfNotExistsInDatabase() {}
function updateUserOnlyIfModified() {}
function sendEmailAfterValidation() {}

// ✅ PREFERIR - Nombres limpios y simples
function createUser() {}
function updateUser() {}
function sendEmail() {}
```

### El Caso Particular de `createUserIfNotExists`

> "A pesar de que el nombre queda bastante explícito de lo que hace, hay que tratar de evitar poner `ifNotExists`. Es algo que la función puede determinar internamente. `createUser` sería todo lo que necesito: si existe, no lo crea; si no existe, lo crea."

```typescript
// ⚠️ Discutible pero generalmente aceptado
function createUserIfNotExists(user: User): void {}

// ✅ Generalmente preferido (más limpio)
function createUser(user: User): void {
    if (userExists(user.id)) return;
    // crear usuario...
}
```

> "Esto puede ser subjetivo. Hay personas que van a preferir `createUserIfNotExistsInDatabase` o algo así. Pero tratemos de que nuestros nombres se puedan leer y comprender fácilmente con solo una ojeada."

### Funciones sin Verbos Explícitos

```typescript
// ❌ Nombres pobres
function userData() {}        // ¿Obtener? ¿Crear?
function emailSender() {}     // ¿Es una función o una clase?
function validation() {}      // ¿Validar qué?

// ✅ Nombres con verbo + sustantivo
function getUserData() {}     // Obtener datos de usuario
function sendEmail() {}       // Enviar email (acción directa)
function validateInput() {}   // Validar entrada
```

---

## Resumen de Reglas por Tipo de Dato

| Tipo de Dato | Regla | Ejemplo Bueno | Ejemplo Malo |
|--------------|-------|---------------|---------------|
| **Arreglos** | Pluralizar, especificar contenido si son strings | `fruitNames`, `users` | `fruit`, `fruitList` |
| **Booleanos** | Prefijos `is`/`has`/`can`, evitar negaciones | `isActive`, `hasValues` | `active`, `notEmpty` |
| **Números** | Usar `min`/`max`/`total`/`count` | `maxUsers`, `totalCars` | `users`, `cars` |
| **Funciones** | Verbo + sustantivo, sin detalles de implementación | `createUser`, `sendEmail` | `user`, `createUserIfNotExists` |

---

## Frases Clave del Instructor

> "Pluralizar el nombre es una buena idea para arreglos."

> "El uso de prefijos como `is`, `has`, `can` puede ayudar muchísimo a que la variable tenga mucho más sentido semántico por sí sola."

> "Su significado siempre sea positivo y eviten las negaciones en el nombre."

> "Cuando tenemos que dedicarle tiempo a leer la variable y tratar de determinar qué contiene, significa que es un nombre malo."

> "Los nombres de las funciones deben representar acciones, construidas con verbo + sustantivo."

> "Hay que tratar de evitar poner `ifNotExists` en el nombre. La función puede determinar eso internamente."

---

## Resumen Rápido de la Sesión

| Aspecto | Detalle |
|---------|---------|
| **Arreglos** | Pluralizar: `fruits`, `users`. Si contienen strings simples: `fruitNames` |
| **Booleanos** | Usar `is`, `has`, `can`. Nunca negaciones en el nombre |
| **Números** | Usar `min`, `max`, `total`, `count` para dar contexto |
| **Funciones** | Verbo + sustantivo. Evitar detalles de implementación |
| **Ejemplo booleano malo** | `notEmpty = true` (confuso) |
| **Ejemplo booleano bueno** | `isEmpty = false` (claro) |
| **Ejemplo función malo** | `createUserIfNotExists` |
| **Ejemplo función bueno** | `createUser` |
| **Regla de oro** | Leer la variable/función debe tomar <1 segundo para entender su propósito |