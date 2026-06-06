# Principio de Inversión de Dependencias (DIP) — Solución Final con Abstracciones

**Objetivos:**

- Aplicar el Principio de Inversión de Dependencias usando clases abstractas como abstracciones
- Demostrar cómo DIP permite intercambiar implementaciones sin modificar el código cliente
- Aplicar simultáneamente LSP (Liskov Substitution) y OCP (Open/Closed)
- Crear un nuevo proveedor (Web API) sin modificar `PostService`
- Comprender el valor práctico de trabajar con abstracciones en lugar de implementaciones concretas

---

## Solución: Aplicando DIP con Clase Abstracta

### Paso 1: Crear la Abstracción (Clase Abstracta)

```typescript
// Archivo: solid/05-dependency-c.ts (SOLUCIÓN FINAL)

import { Post } from './05-dependency-a';

// ✅ ABSTRACCIÓN - Clase abstracta que define el contrato
export abstract class PostProvider {
    abstract getPosts(): Promise<Post[]>;
}
```

> "El principio de inversión de dependencias habla de basarnos en abstracciones. Esto significa que trabajemos con clases abstractas."

### Paso 2: Modificar `PostService` para Depender de la Abstracción

```typescript
// ✅ PostService depende de la abstracción, no de implementaciones concretas
export class PostService {
    constructor(private postProvider: PostProvider) {}
    
    async getPosts(): Promise<Post[]> {
        return this.postProvider.getPosts();
    }
}
```

> "Esto significa que `PostService` está trabajando con abstracciones, con una clase abstracta. No importa qué sea, yo sé que mi `postProvider` va a tener el método `getPosts`."

### Paso 3: Hacer que las Implementaciones Concretas Hereden de la Abstracción

```typescript
// ✅ LocalDatabaseService ahora implementa PostProvider
export class LocalDatabaseService extends PostProvider {
    async getPosts(): Promise<Post[]> {
        // Antes se llamaba getFakePosts(), ahora implementa getPosts()
        return [
            { id: 1, title: "First Post", body: "This is the first post" },
            { id: 2, title: "Second Post", body: "This is the second post" }
        ];
    }
}

// ✅ JSONDatabaseService ahora implementa PostProvider
export class JSONDatabaseService extends PostProvider {
    async getPosts(): Promise<Post[]> {
        // Importar y retornar datos del archivo JSON
        return localPosts;
    }
}
```

---

## Código Final Refactorizado

```typescript
// Archivo: solid/05-dependency-c.ts (COMPLETO)

import { Post } from './05-dependency-a';

// ============================================
// ABSTRACCIÓN
// ============================================

export abstract class PostProvider {
    abstract getPosts(): Promise<Post[]>;
}

// ============================================
// IMPLEMENTACIONES CONCRETAS
// ============================================

export class LocalDatabaseService extends PostProvider {
    async getPosts(): Promise<Post[]> {
        return [
            { id: 1, title: "First Post", body: "This is the first post" },
            { id: 2, title: "Second Post", body: "This is the second post" }
        ];
    }
}

export class JSONDatabaseService extends PostProvider {
    async getPosts(): Promise<Post[]> {
        // Simulando lectura de archivo JSON
        return [
            { id: 1, title: "JSON Post 1", body: "Content 1" },
            { id: 2, title: "JSON Post 2", body: "Content 2" },
            { id: 3, title: "JSON Post 3", body: "Content 3" },
            { id: 4, title: "JSON Post 4", body: "Content 4" },
            { id: 5, title: "JSON Post 5", body: "Content 5" }
        ];
    }
}

export class WebAPIService extends PostProvider {
    async getPosts(): Promise<Post[]> {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        const posts = await response.json();
        return posts;  // Retorna 100 posts
    }
}

// ============================================
// SERVICIO QUE DEPENDE DE LA ABSTRACCIÓN
// ============================================

export class PostService {
    constructor(private postProvider: PostProvider) {}
    
    async getPosts(): Promise<Post[]> {
        return this.postProvider.getPosts();
    }
}

// ============================================
// USO - Podemos intercambiar proveedores fácilmente
// ============================================

(async () => {
    // Opción 1: Usar datos locales (2 posts)
    const localProvider = new LocalDatabaseService();
    const postService1 = new PostService(localProvider);
    console.log(await postService1.getPosts());
    
    // Opción 2: Usar JSON (5 posts)
    const jsonProvider = new JSONDatabaseService();
    const postService2 = new PostService(jsonProvider);
    console.log(await postService2.getPosts());
    
    // Opción 3: Usar Web API (100 posts)
    const apiProvider = new WebAPIService();
    const postService3 = new PostService(apiProvider);
    console.log(await postService3.getPosts());
})();
```

---

## Principios Aplicados Simultáneamente

### 1. Inversión de Dependencias (DIP)

```typescript
// ❌ Antes: Dependencia de implementación concreta
class PostService {
    constructor(private provider: JSONDatabaseService) {}
}

// ✅ Después: Dependencia de abstracción
class PostService {
    constructor(private provider: PostProvider) {}
}
```

### 2. Sustitución de Liskov (LSP)

```typescript
// Podemos sustituir cualquier proveedor sin alterar PostService
const providers: PostProvider[] = [
    new LocalDatabaseService(),  // ✅ Sustituible
    new JSONDatabaseService(),    // ✅ Sustituible
    new WebAPIService()           // ✅ Sustituible
];

providers.forEach(provider => {
    const service = new PostService(provider);  // ← Funciona con todos
});
```

> "Estamos aplicando, sin darnos cuenta, el Principio de Sustitución de Liskov. Podemos reemplazar cualquier clase por otra que implemente `PostProvider`."

### 3. Abierto/Cerrado (OCP)

```typescript
// ✅ Abierto a extensión (nuevos proveedores)
class GraphQLProvider extends PostProvider {
    async getPosts(): Promise<Post[]> {
        // Nueva implementación sin modificar PostService
    }
}

class MongoDBProvider extends PostProvider {
    async getPosts(): Promise<Post[]> {
        // Nueva implementación sin modificar PostService
    }
}

// ✅ Cerrado a modificación - PostService NO necesita cambios
```

> "Estamos aplicando Open/Closed porque nuestras clases están abiertas a la expansión pero cerradas a la modificación."

---

## La Tarea: Crear un WebAPIService

### Instrucciones

> "Necesito que se creen un nuevo proveedor que se llame `WebAPIService` o `PostServiceAPIService`. Tiene que implementar `PostProvider` y hacer un llamado a la siguiente API."

**API a utilizar:** `https://jsonplaceholder.typicode.com/posts`

### Solución de la Tarea

```typescript
export class WebAPIService extends PostProvider {
    async getPosts(): Promise<Post[]> {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        const posts = await response.json();
        return posts;  // 100 posts
    }
}

// Uso
const apiProvider = new WebAPIService();
const postService = new PostService(apiProvider);
const posts = await postService.getPosts();
console.log(posts);  // 100 entradas
```

> "Al finalizar el ejercicio, deberían de poder tener este nuevo proveedor sin tocar en absoluto el archivo de `PostService`. Deberían ver 100 entradas."

---

## Beneficios de Aplicar DIP

| Beneficio | Explicación |
|-----------|-------------|
| **Sin dependencias ocultas** | Las dependencias son explícitas en el constructor |
| **Fácil de probar** | Podemos inyectar mocks fácilmente |
| **Intercambiabilidad** | Cambiar de proveedor es trivial |
| **Cumple OCP** | Nuevos proveedores = extensión, no modificación |
| **Cumple LSP** | Todos los proveedores son sustituibles |
| **Mantenible** | Cada clase tiene una responsabilidad clara |

---

## El Valor de Refactorizar

> "Muchas veces preferimos resolver la necesidad rápido porque 'no hay tiempo' o 'la gente lo ocupaba para ayer'. Pero tratemos hasta donde sea posible de tener una buena visión a futuro e implementar estos principios."

### Reflexión Final

| Situación | Consecuencia |
|-----------|--------------|
| **Código sin principios** | Dependencias ocultas, difícil de cambiar y probar |
| **Código con principios** | Tolerante al cambio, fácil de mantener y probar |

> "El día de mañana, las personas que le den mantenimiento a nuestras aplicaciones, o nosotros mismos, van a decir: 'qué bueno que esta persona decidió aplicar estos principios, porque así me es mucho más fácil la vida'."

---

## Frases Clave del Instructor

> "El principio de inversión de dependencias habla de basarnos en abstracciones. Esto significa trabajar con clases abstractas."

> "Estamos aplicando, sin darnos cuenta, LSP y OCP."

> "Podemos seguir expandiendo mis proveedores. La modificación es mucho más sencilla."

> "Si al día de mañana viene un nuevo proveedor, ustedes solo tienen que cambiar la implementación de este método."

> "Aplicamos muchos principios sin darnos cuenta."

> "Tratemos hasta donde sea posible de escribir el mejor código que podamos en este momento."

---

## Resumen Rápido de la Sesión

| Aspecto              | Detalle                                                         |
| -------------------- | --------------------------------------------------------------- |
| **Abstracción**      | Clase abstracta `PostProvider` con método `getPosts()`          |
| **DIP aplicado**     | `PostService` depende de `PostProvider`, no de implementaciones |
| **Implementaciones** | `LocalDatabaseService`, `JSONDatabaseService`, `WebAPIService`  |
| **LSP aplicado**     | Todos los proveedores son intercambiables                       |
| **OCP aplicado**     | Nuevos proveedores no requieren modificar `PostService`         |
| **Tarea**            | Crear `WebAPIService` que consume JSONPlaceholder API           |
| **Resultado tarea**  | 100 posts sin tocar `PostService`                               |
| **Beneficio clave**  | Código mantenible, testable, tolerante al cambio                |
| **Lección final**    | La calidad del código es una inversión a largo plazo            |