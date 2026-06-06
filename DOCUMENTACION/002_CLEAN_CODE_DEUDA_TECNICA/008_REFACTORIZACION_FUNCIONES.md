# Ejercicio Práctico: Refactorización de Funciones

**Objetivos:**

- Identificar nombres de funciones que no reflejan su propósito real
- Renombrar funciones usando el patrón "verbo + sustantivo"
- Reducir el número de parámetros a máximo 3 usando objetos y desestructuración
- Eliminar comentarios redundantes haciéndolos innecesarios mediante nombres claros
- Aplicar el Principio de Responsabilidad Única (SRP) dentro de las funciones
- Crear interfaces para agrupar parámetros relacionados

---

## Configuración del Ejercicio

### Creación del Archivo

```bash
# En la carpeta source/clean-code/
03-functions.ts
```

### Contenido Inicial (desde GIST)

```typescript
// Archivo: 03-functions.ts

(() => {
    // ============================================
    // FUNCIÓN 1: Obtener información de película por ID
    // ============================================
    
    // Función para obtener información de una película por ID
    function getMovies(id: number) {
        // Lógica para obtener película
        return { id, title: "Inception", year: 2010 };
    }
    
    // ============================================
    // FUNCIÓN 2: Obtener actores de una película
    // ============================================
    
    // Función para obtener el casting de una película
    function getMovieActors(movieId: number) {
        // Lógica para obtener actores
        return ["Leonardo DiCaprio", "Joseph Gordon-Levitt"];
    }
    
    // ============================================
    // FUNCIÓN 3: Obtener biografía de un actor
    // ============================================
    
    // Función para obtener información del actor por ID
    function getUserBio(actorId: number) {
        // Lógica para obtener biografía
        return { id: actorId, name: "Leonardo DiCaprio", bio: "Actor..." };
    }
    
    // ============================================
    // FUNCIÓN 4: Crear una nueva película
    // ============================================
    
    // Función para crear una película
    function movie(title: string, description: string, rating: number, cast: string[]) {
        // Lógica para crear película
        return { title, description, rating, cast };
    }
    
    // ============================================
    // FUNCIÓN 5: Crear un nuevo actor
    // ============================================
    
    // Función para crear un actor (si no existe)
    function createActorIfNotExists(fullName: string, birthday: Date): boolean {
        // Verificar si ya existe
        const exists = checkIfActorExists(fullName);
        if (exists) {
            return false;
        }
        // Crear actor
        return true;
    }
    
    function checkIfActorExists(fullName: string): boolean {
        // Simulación de verificación
        return fullName === "Leonardo DiCaprio";
    }
})();
```

---

## Análisis y Refactorización

### Función 1: Obtener Película por ID

**Problemas identificados:**

| Problema | Explicación |
|----------|-------------|
| `getMovies` sugiere múltiples películas | El nombre está en plural pero devuelve una |
| Comentario redundante | La función debería explicarse sola |

```typescript
// ❌ ANTES
// Función para obtener información de una película por ID
function getMovies(id: number) {
    return { id, title: "Inception", year: 2010 };
}
```

```typescript
// ✅ DESPUÉS
function getMovieById(id: number) {
    return { id, title: "Inception", year: 2010 };
}
```

> "`getMovies` no tiene absolutamente nada de sentido. Si yo leo esta función esperaría obtener un arreglo de películas. Aquí podríamos ponerle `getMovieById`. Eso no estaría tan mal."

---

### Función 2: Obtener Actores de una Película

**Problemas identificados:**

| Problema | Explicación |
|----------|-------------|
| `getMovieActors` es aceptable pero mejorable | Podría ser más específico |
| El parámetro `movieId` está bien | Es claro y expresivo |

```typescript
// ❌ ANTES
// Función para obtener el casting de una película
function getMovieActors(movieId: number) {
    return ["Leonardo DiCaprio", "Joseph Gordon-Levitt"];
}
```

```typescript
// ✅ DESPUÉS (opción 1)
function getMovieCastById(movieId: number) {
    return ["Leonardo DiCaprio", "Joseph Gordon-Levitt"];
}

// ✅ DESPUÉS (opción 2 - más clara)
function getMovieActorsById(movieId: number) {
    return ["Leonardo DiCaprio", "Joseph Gordon-Levitt"];
}
```

> "`getMovieActors` no está mal, pero luego tenemos `movieId`. Claramente yo podría identificar que lo que hace es obtener el cast de una película por ese ID. Tiene mucho sentido."

---

### Función 3: Obtener Biografía de Actor

**Problemas identificados:**

| Problema | Explicación |
|----------|-------------|
| `getUserBio` habla de "usuario", no de "actor" | El dominio es incorrecto |
| El comentario dice "actor" pero la función dice "user" | Inconsistencia |

```typescript
// ❌ ANTES
// Función para obtener información del actor por ID
function getUserBio(actorId: number) {
    return { id: actorId, name: "Leonardo DiCaprio", bio: "Actor..." };
}
```

```typescript
// ✅ DESPUÉS
function getActorBioById(actorId: number) {
    return { id: actorId, name: "Leonardo DiCaprio", bio: "Actor..." };
}
```

> "`getUserBio` no tiene nada de sentido. Espero que hayan cambiado eso. Aquí podríamos poner `getActorBioById`."

---

### Función 4: Crear Película (El Caso Más Interesante)

**Problemas identificados:**

| Problema | Explicación |
|----------|-------------|
| `movie` como nombre de función | Parece una variable, no una acción |
| 4 parámetros posicionales | Excede el límite recomendado de 3 |
| Difícil de leer en la invocación | Los argumentos no tienen contexto |

```typescript
// ❌ ANTES
// Función para crear una película
function movie(title: string, description: string, rating: number, cast: string[]) {
    return { title, description, rating, cast };
}
```

**Paso 1: Renombrar la función**

```typescript
// ✅ Renombrar a verbo + sustantivo
function createMovie(title: string, description: string, rating: number, cast: string[]) {
    return { title, description, rating, cast };
}
```

**Paso 2: Crear interfaz para los parámetros**

```typescript
// Interfaz con orden alfabético
interface Movie {
    cast: string[];
    description: string;
    rating: number;
    title: string;
}
```

**Paso 3: Usar objeto con desestructuración**

```typescript
// ✅ SOLUCIÓN FINAL
interface Movie {
    cast: string[];
    description: string;
    rating: number;
    title: string;
}

function createMovie({ cast, description, rating, title }: Movie) {
    return { cast, description, rating, title };
}

// Uso mucho más claro
createMovie({
    cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt"],
    description: "Un ladrón que roba secretos del subconsciente",
    rating: 8.8,
    title: "Inception"
});
```

> "Crear una interfaz `Movie` con cada una de estas definiciones. También se recomienda ordenar los elementos ascendentemente (alfabéticamente). Cuando se lea, sea más fácil de ver, como un índice más fácil de leer."

**Comparativa visual:**

```typescript
// ❌ Antes: difícil de leer
movie("Inception", "Un ladrón...", 8.8, ["Leonardo DiCaprio"]);

// ✅ Después: autoexplicativo
createMovie({
    cast: ["Leonardo DiCaprio"],
    description: "Un ladrón...",
    rating: 8.8,
    title: "Inception"
});
```

> "`createMovie` tiene mucho más sentido así como está. Esta función espera un parámetro de tipo `Movie` y esto es claramente más fácil."

---

### Función 5: Crear Actor (Con SRP)

**Problemas identificados:**

| Problema | Explicación |
|----------|-------------|
| `createActorIfNotExists` nombre muy largo | Incluye detalle de implementación |
| La función hace dos cosas | Verificar existencia + crear |
| Violación del Principio de Responsabilidad Única | Una función debería hacer una sola cosa |

```typescript
// ❌ ANTES
function createActorIfNotExists(fullName: string, birthday: Date): boolean {
    const exists = checkIfActorExists(fullName);
    if (exists) {
        return false;
    }
    return true;
}
```

**Paso 1: Simplificar el nombre**

```typescript
// ✅ Renombrar (simplificado)
function createActor(fullName: string, birthday: Date): boolean {
    const exists = checkIfActorExists(fullName);
    if (exists) {
        return false;
    }
    return true;
}
```

**Paso 2: Aplicar SRP (separar responsabilidades)**

```typescript
// ✅ Aplicando SRP - Separar verificación de creación

function isActorNameAvailable(fullName: string): boolean {
    return !checkIfActorExists(fullName);
}

function createActor(fullName: string, birthday: Date): boolean {
    if (!isActorNameAvailable(fullName)) {
        return false;
    }
    // Lógica para crear actor
    return true;
}
```

> "Cada una de nuestras funciones debería hacer un único trabajo. La función solo debería ser esa tarea. Si yo quiero crear un actor, está bien, esta función debería ser solo para crear el actor."

**Paso 3: Mejorar con interfaz (opcional)**

```typescript
// ✅ Versión mejorada con interfaz
interface CreateActorParams {
    birthday: Date;
    fullName: string;
}

function isActorNameAvailable(fullName: string): boolean {
    return !checkIfActorExists(fullName);
}

function createActor({ birthday, fullName }: CreateActorParams): boolean {
    if (!isActorNameAvailable(fullName)) {
        return false;
    }
    // Lógica para crear actor
    return true;
}
```

---

## Código Final Refactorizado

```typescript
(() => {
    // ============================================
    // FUNCIÓN 1: Obtener película por ID
    // ============================================
    function getMovieById(id: number) {
        return { id, title: "Inception", year: 2010 };
    }
    
    // ============================================
    // FUNCIÓN 2: Obtener actores de una película
    // ============================================
    function getMovieActorsById(movieId: number) {
        return ["Leonardo DiCaprio", "Joseph Gordon-Levitt"];
    }
    
    // ============================================
    // FUNCIÓN 3: Obtener biografía de actor
    // ============================================
    function getActorBioById(actorId: number) {
        return { id: actorId, name: "Leonardo DiCaprio", bio: "Actor..." };
    }
    
    // ============================================
    // FUNCIÓN 4: Crear película (con interfaz)
    // ============================================
    interface Movie {
        cast: string[];
        description: string;
        rating: number;
        title: string;
    }
    
    function createMovie({ cast, description, rating, title }: Movie) {
        return { cast, description, rating, title };
    }
    
    // ============================================
    // FUNCIÓN 5: Crear actor (con SRP)
    // ============================================
    interface CreateActorParams {
        birthday: Date;
        fullName: string;
    }
    
    function isActorNameAvailable(fullName: string): boolean {
        return !checkIfActorExists(fullName);
    }
    
    function createActor({ birthday, fullName }: CreateActorParams): boolean {
        if (!isActorNameAvailable(fullName)) {
            return false;
        }
        return true;
    }
    
    function checkIfActorExists(fullName: string): boolean {
        return fullName === "Leonardo DiCaprio";
    }
})();
```

---

## Reflexión Final del Instructor

> "La idea es que si nosotros quisiéramos verificar el nombre, haríamos algo como crearnos una variable booleana. Se podría resolver de varias maneras con el objetivo de que podamos tener un código más fácil de leer."

> "Al final del día, toda la parte del Clean Code radica en que nosotros seamos capaces de escribir código que otras personas van a comprender más fácilmente. Y esas otras personas somos nosotros también."

---

## Lista de Verificación para el Ejercicio

| Función | ¿Nombre claro? | ¿Parámetros ≤ 3? | ¿Comentario eliminado? | ¿SRP? |
|---------|---------------|------------------|----------------------|-------|
| `getMovieById` | ✓ | ✓ (1) | ✓ | ✓ |
| `getMovieActorsById` | ✓ | ✓ (1) | ✓ | ✓ |
| `getActorBioById` | ✓ | ✓ (1) | ✓ | ✓ |
| `createMovie` | ✓ | ✓ (1 objeto) | ✓ | ✓ |
| `createActor` | ✓ | ✓ (1 objeto) | ✓ | ✓ (con función auxiliar) |

---

## Resumen Rápido de la Sesión

| Aspecto                  | Detalle                                          |
| ------------------------ | ------------------------------------------------ |
| **Archivo creado**       | `03-functions.ts`                                |
| **Problema principal 1** | Nombres de funciones que no reflejan su acción   |
| **Problema principal 2** | 4+ parámetros posicionales                       |
| **Problema principal 3** | Comentarios redundantes                          |
| **Problema principal 4** | Mezcla de responsabilidades (SRP)                |
| **Solución nombres**     | `getMovieById`, `createMovie`, `getActorBioById` |
| **Solución parámetros**  | Interfaz `Movie` + desestructuración             |
| **Solución comentarios** | Nombres autoexplicativos                         |
| **Solución SRP**         | Separar `isActorNameAvailable` de `createActor`  |
| **Recomendación extra**  | Orden alfabético de propiedades en interfaces    |