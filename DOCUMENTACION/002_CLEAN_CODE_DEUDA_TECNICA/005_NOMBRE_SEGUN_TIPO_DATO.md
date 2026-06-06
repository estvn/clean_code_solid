# Ejercicio Práctico: Nombres según Tipo de Dato

**Objetivos:**

- Aplicar las reglas de nomenclatura para arreglos, booleanos, números y funciones
- Refactorizar nombres poco expresivos en un archivo TypeScript
- Eliminar la necesidad de comentarios mediante nombres autoexplicativos
- Practicar el uso de prefijos `is`, `has`, `can` para booleanos
- Diferenciar entre nombres genéricos y específicos según el contexto

---

## Configuración del Ejercicio

### Creación del Archivo

```bash
# En la carpeta source/clean-code/
01-names.ts           # Archivo del ejercicio anterior
02-name-type.ts       # ← Nuevo archivo para este ejercicio
```

### Contenido Inicial (desde GIST)

El instructor proporciona un GIST con el siguiente código problemático:

```typescript
// Archivo: 02-name-type.ts

(() => {
    // ============================================
    // ARREGLOS
    // ============================================
    
    // Temperaturas en grados Celsius
    const t = [22, 25, 28, 30, 24];
    
    // Dirección IP del servidor
    const ip = "192.168.1.100";
    
    // Listado de usuarios
    const people = [
        { id: 1, email: "user1@example.com" },
        { id: 2, email: "user2@example.com" }
    ];
    
    // Listado de emails de los usuarios
    const emails = ["user1@example.com", "user2@example.com"];
    
    // ============================================
    // VARIABLES BOOLEANAS (videojuego)
    // ============================================
    
    const jump = true;      // ¿El personaje puede saltar?
    const run = true;       // ¿El personaje puede correr?
    const noItems = false;  // ¿El personaje no tiene items?
    const loading = false;  // ¿Está cargando?
    
    // ============================================
    // NÚMEROS (tiempos)
    // ============================================
    
    const start = Date.now();
    // ... algún proceso ...
    const end = Date.now();
    const elapsed = end - start;
    
    // ============================================
    // FUNCIONES
    // ============================================
    
    // Obtiene los libros
    function book() {
        return ["Libro 1", "Libro 2", "Libro 3"];
    }
    
    // Obtiene libros desde un URL
    function GETBOOKSBYURL(url: string) {
        return fetch(url).then(res => res.json());
    }
    
    // Obtiene el área de un cuadrado basado en sus lados
    function area(side: number) {
        return side * side;
    }
    
    // Imprime un trabajo si está activo
    function printJob(job: any, isActive: boolean) {
        if (isActive) {
            console.log(job);
        }
    }
})();
```

---

## Solución Propuesta por el Instructor

### 1. Arreglos

| Original | Problema | Mejora | Justificación |
|----------|----------|--------|---------------|
| `t` | Una letra, sin contexto | `temperaturesCelsius` | Especifica unidad y contenido |
| `ip` | Demasiado genérico | `serverIp` | Contexto del servidor |
| `people` | Término genérico | `users` | Son objetos usuario |
| `emails` | No especifica de quién | `userEmails` | Son emails de usuarios |

```typescript
// ✅ SOLUCIÓN
const temperaturesCelsius = [22, 25, 28, 30, 24];
const serverIp = "192.168.1.100";
const users = [
    { id: 1, email: "user1@example.com" },
    { id: 2, email: "user2@example.com" }
];
const userEmails = ["user1@example.com", "user2@example.com"];
```

### Mejora Adicional en el Mapeo

El instructor también mejora el nombre de la variable en el callback:

```typescript
// ❌ Original
const userEmails = users.map(u => u.email);  // 'u' no es expresivo

// ✅ Mejorado
const userEmails = users.map(user => user.email);  // 'user' es claro
```

> "Yo rápidamente con solo verlo debería saber qué es. Voy a cambiar esa `u` por `user`. `user.email` es lo que estoy regresando."

---

### 2. Variables Booleanas (Videojuego)

| Original | Problema | Mejora | Regla aplicada |
|----------|----------|--------|----------------|
| `jump` | Sin prefijo, ¿acción o estado? | `canJump` | `can` para capacidad |
| `run` | Sin prefijo, ambiguo | `canRun` | `can` para capacidad |
| `noItems` | Negación en el nombre | `hasItems` | Positivo + `has` |
| `loading` | Sin prefijo | `isLoading` | `is` para estado |

```typescript
// ✅ SOLUCIÓN
const canJump = true;      // El personaje puede saltar
const canRun = true;       // El personaje puede correr
const hasItems = true;     // El personaje tiene items (true = sí tiene)
const isLoading = false;   // No está cargando
```

> "`hasItems`, esto quiere decir que tiene items. Claramente, fácilmente se puede leer esto."

### Ajuste de Valores Booleanos

```typescript
// Notar que el valor también debe ser coherente con el nombre
// Original: noItems = false  → "no tiene items" = false? Confuso
// Mejorado: hasItems = true  → "tiene items" = true (claro)
```

---

### 3. Números (Tiempos)

| Original | Problema | Mejora | Justificación |
|----------|----------|--------|---------------|
| `start` | ¿Inicio de qué? | `startTime` | Especifica que es un timestamp |
| `end` | ¿Fin de qué? | `endTime` | Especifica que es un timestamp |
| `elapsed` | Aceptable, puede mejorar | `elapsedTimeMs` | Más específico (unidad) |

```typescript
// ✅ SOLUCIÓN
const startTime = Date.now();
// ... algún proceso ...
const endTime = Date.now();
const elapsedTimeMs = endTime - startTime;
```

> "`startTime` claramente sé que es el punto de inicio. `endTime` claramente sé que es una medición del tiempo."

**Alternativas posibles:**
- `processStartTime` / `processEndTime`
- `requestStartTime` / `requestEndTime`

---

### 4. Funciones

| Original | Problema | Mejora | Regla aplicada |
|----------|----------|--------|----------------|
| `book()` | Nombre sin verbo, ¿qué hace? | `getBooks()` | Verbo + sustantivo (plural) |
| `GETBOOKSBYURL()` | Mayúsculas inconsistentes, sin verbo claro | `getBooksByUrl()` | camelCase, verbo + sustantivo + especificador |
| `area()` | ¿Área de qué figura? | `getSquareArea()` | Especifica la figura geométrica |
| `printJob()` | Aceptable, pero parámetro `isActive` es redundante | `printJob()` (simplificado) | La función decide internamente |

```typescript
// ✅ SOLUCIÓN
function getBooks() {
    return ["Libro 1", "Libro 2", "Libro 3"];
}

function getBooksByUrl(url: string) {
    return fetch(url).then(res => res.json());
}

function getSquareArea(side: number) {
    return side * side;
}

function printJob(job: any, isActive: boolean) {
    if (isActive) {
        console.log(job);
    }
}
```

> "`getBooks` ya sé que esto va a obtener los libros. `getSquareArea` obtiene el área de un cuadrado. Si me dice usted que va a utilizar `getSquareArea`, aparentemente me va a pedir el `side` y eso queda muy claro."

### Observación sobre `printJob`

El instructor nota que el parámetro `isActive` podría ser manejado internamente:

```typescript
// Discutible, pero podría simplificarse
function printJob(job: any) {
    if (isJobActive(job)) {  // La función determina internamente
        console.log(job);
    }
}
```

---

## Verificación Final: Sin Comentarios

### Código Refactorizado Completamente

```typescript
(() => {
    // ============================================
    // ARREGLOS - Sin comentarios, los nombres hablan por sí mismos
    // ============================================
    const temperaturesCelsius = [22, 25, 28, 30, 24];
    const serverIp = "192.168.1.100";
    const users = [
        { id: 1, email: "user1@example.com" },
        { id: 2, email: "user2@example.com" }
    ];
    const userEmails = users.map(user => user.email);
    
    // ============================================
    // BOOLEANOS - Claros con prefijos
    // ============================================
    const canJump = true;
    const canRun = true;
    const hasItems = true;
    const isLoading = false;
    
    // ============================================
    // TIEMPOS - Específicos
    // ============================================
    const startTime = Date.now();
    const endTime = Date.now();
    const elapsedTimeMs = endTime - startTime;
    
    // ============================================
    // FUNCIONES - Verbo + sustantivo
    // ============================================
    function getBooks() {
        return ["Libro 1", "Libro 2", "Libro 3"];
    }
    
    function getBooksByUrl(url: string) {
        return fetch(url).then(res => res.json());
    }
    
    function getSquareArea(side: number) {
        return side * side;
    }
    
    function printJob(job: any, isActive: boolean) {
        if (isActive) {
            console.log(job);
        }
    }
})();
```

### Prueba de Legibilidad

> "Vamos a remover cada uno de estos comentarios y leerlo. `temperaturesCelsius`, claramente sé que es un arreglo de temperaturas en Celsius. `serverIp` está la dirección IP del servidor. `canJump` puedes saltar, `canRun` puedes correr, `hasItems` tiene items, `isLoading` está cargando. Claramente cada una de ellas tiene sentido."

---

## La Regla de Oro sobre Comentarios

> "No quiere decir que hay que satanizar los comentarios. No es que estén malos. Pero poner un comentario para que el nombre de una variable tenga sentido, no es algo que debería ser la norma. Debería ser la excepción."

| Situación | ¿Comentario necesario? |
|-----------|----------------------|
| Nombre autoexplicativo | ❌ No (el comentario sobra) |
| Nombre genérico pero contexto no obvio | ⚠️ Tal vez, pero mejor renombrar |
| Lógica compleja que no se puede simplificar | ✅ Sí (justificado) |
| Explicación del "por qué", no del "qué" | ✅ Sí (buena práctica) |

> "Nosotros, al poner un comentario para especificar algo, deberíamos justificar por qué decidimos colocarle ese nombre, en lugar de decir 'le puse ese nombre porque ahí contiene lo que sea'."

---

## Reflexión Final del Instructor

> "Aunque son tareas y ejercicios bastante sencillos, yo sé que más de uno de ustedes no comete estos errores. Pero estamos tomando el curso, y la idea es que aunque seamos expertos, practiquemos y practiquemos. Esa es la clave del éxito en cualquier cosa."

---

## Resumen Rápido de la Sesión

| Aspecto                    | Detalle                                                                       |
| -------------------------- | ----------------------------------------------------------------------------- |
| **Archivo creado**         | `02-name-type.ts`                                                             |
| **Tiempo estimado**        | < 5 minutos                                                                   |
| **Arreglo temperaturas**   | `temperaturesCelsius` (especifica unidad)                                     |
| **IP**                     | `serverIp` (contexto del servidor)                                            |
| **Lista usuarios**         | `users` (objetos usuario)                                                     |
| **Lista emails**           | `userEmails` (emails de usuarios)                                             |
| **Booleano capacidad**     | `canJump`, `canRun` (prefijo `can`)                                           |
| **Booleano posesión**      | `hasItems` (prefijo `has`)                                                    |
| **Booleano estado**        | `isLoading` (prefijo `is`)                                                    |
| **Función obtener libros** | `getBooks()`                                                                  |
| **Función área cuadrado**  | `getSquareArea()`                                                             |
| **Regla comentarios**      | Nombres autoexplicativos primero; comentarios solo como excepción justificada |