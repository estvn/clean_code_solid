# Ejercicio Práctico — Violación de Inversión de Dependencias (DIP)

**Objetivos:**

- Identificar una violación del Principio de Inversión de Dependencias (DIP) en código real
- Reconocer dependencias ocultas creadas dentro de los constructores
- Comprender cómo las dependencias ocultas dificultan los cambios futuros
- Preparar el terreno para aplicar inyección de dependencias
- Identificar los problemas de testabilidad y mantenibilidad del código actual

---

## Configuración del Ejercicio

### Estructura de Archivos

```bash
source/
├── data/
│   └── local-database.ts      # Servicio simulado de base de datos local
├── solid/
│   ├── 05-dependency-a.ts     # Versión que viola DIP
│   ├── 05-dependency-b.ts     # Para refactorización
│   └── 05-dependency-c.ts     # Para refactorización
└── main.ts
```

### Contenido de los Archivos

```typescript
// Archivo: data/local-database.ts
export class LocalDatabaseService {
    getFakePosts(): Post[] {
        return [
            { id: 1, title: "First Post", body: "This is the first post" },
            { id: 2, title: "Second Post", body: "This is the second post" }
        ];
    }
}

// Archivo: solid/05-dependency-a.ts (VIOLA DIP)
import { LocalDatabaseService } from '../data/local-database';

interface Post {
    id: number;
    title: string;
    body: string;
}

export class PostService {
    private localDatabase: LocalDatabaseService;
    
    constructor() {
        // ❌ Dependencia oculta - creada dentro del constructor
        this.localDatabase = new LocalDatabaseService();
    }
    
    async getPosts(): Promise<Post[]> {
        // ❌ Dependencia directa de la implementación concreta
        return this.localDatabase.getFakePosts();
    }
}

// Archivo: main.ts
import { PostService } from './solid/05-dependency-a';

(async () => {
    const postService = new PostService();
    const posts = await postService.getPosts();
    console.log(posts);
})();
```

### Ejecución

```bash
yarn dev
# Abrir http://localhost:3000
# Consola muestra los posts del LocalDatabaseService
```

---

## Análisis del Problema

### ¿Qué está mal en este código?

| Problema | Explicación |
|----------|-------------|
| **Dependencia oculta** | `new LocalDatabaseService()` dentro del constructor |
| **Alto acoplamiento** | `PostService` depende directamente de una implementación concreta |
| **Difícil de probar** | No podemos mockear `LocalDatabaseService` fácilmente |
| **Difícil de cambiar** | Cambiar a otra fuente de datos requiere modificar `PostService` |
| **Violación de DIP** | Módulo de alto nivel depende de módulo de bajo nivel |

> "Yo no tengo ninguna manera de saber que hay una dependencia aquí, excepto que vea el `getPosts()` y vea que se usa `this.localDatabase`."

### El Problema de los Cambios

```typescript
// 😱 Escenario: El método getFakePosts cambia de nombre
class LocalDatabaseService {
    getPostsFromLocalDB(): Post[] {  // ← Cambió el nombre
        // ...
    }
}

// ❗ PostService se rompe porque llama a getFakePosts()
class PostService {
    async getPosts(): Promise<Post[]> {
        return this.localDatabase.getFakePosts();  // ❌ Error!
    }
}
```

> "No tiene mucho sentido que yo tenga que cambiar la forma como estoy obteniendo mis posts desde la base de datos, modificando `PostService`."

---

## Escenarios de Cambio Futuros

### Posibles fuentes de datos para posts

| Fuente | Método | Cambio requerido (sin DIP) |
|--------|--------|---------------------------|
| **LocalDatabaseService** | `getFakePosts()` | N/A |
| **Archivo JSON local** | `readJSONFile()` | Modificar `PostService` |
| **API REST** | `fetch('/api/posts')` | Modificar `PostService` |
| **GraphQL** | `client.query()` | Modificar `PostService` |
| **MongoDB** | `db.collection.find()` | Modificar `PostService` |

> "Mi servicio debería ser capaz de trabajar con cualquier proveedor de posts. No debería preocuparse de dónde vienen los datos."

---

## La Dependencia Oculta en Detalle

### Código Actual

```typescript
export class PostService {
    private localDatabase: LocalDatabaseService;
    
    constructor() {
        // ❌ Dependencia oculta: no es visible desde fuera
        this.localDatabase = new LocalDatabaseService();
    }
    
    async getPosts(): Promise<Post[]> {
        return this.localDatabase.getFakePosts();
    }
}

// Uso: no sabemos que PostService depende de LocalDatabaseService
const postService = new PostService();  // ← Parece independiente
```

### Lo que debería ser (con inyección)

```typescript
export class PostService {
    // ✅ Dependencia explícita
    constructor(private postProvider: PostProvider) {}
    
    async getPosts(): Promise<Post[]> {
        return this.postProvider.getPosts();
    }
}

// Uso: la dependencia es clara
const provider = new LocalDatabaseService();
const postService = new PostService(provider);  // ← Dependencia visible
```

---

## Relación con Otros Principios Violados

| Principio | Violación en este código |
|-----------|-------------------------|
| **DIP** | Módulo de alto nivel depende de módulo de bajo nivel |
| **OCP** | Nuevas fuentes de datos requieren modificar `PostService` |
| **LSP** | No podemos sustituir `LocalDatabaseService` fácilmente |
| **SRP** | `PostService` se preocupa por crear su dependencia |
| **ISP** | (No aplica directamente aquí) |

---

## Lo que Viene

> "Empecemos a resolver este ejercicio y a crear otros proveedores de posts en la próxima clase."

**Pasos a seguir:**
1. Crear una abstracción (interfaz) para el proveedor de posts
2. Aplicar inyección de dependencias en el constructor
3. Crear múltiples implementaciones del proveedor
4. Demostrar que los cambios son aislados y sencillos

---

## Frases Clave del Instructor

> "El problema es que tenemos una dependencia oculta. No hay manera de saber que hay una dependencia aquí excepto que vea el `getPosts()`."

> "No tiene mucho sentido que yo tenga que cambiar `PostService` por una modificación en la base de datos."

> "`PostService` está demasiado conectado con `LocalDatabaseService`."

> "Aquí estamos irrespetando varios principios: DIP, OCP, LSP."

> "Mi servicio debería ser capaz de trabajar con cualquier proveedor, sin importar si es data simulada, archivo JSON, API o GraphQL."

> "Si alguien dice 'cambiemos de REST a GraphQL', no deberíamos rugar la cara ni decir 'eso va a tomar meses'."

---

## Resumen Rápido de la Sesión

| Aspecto                 | Detalle                                                |
| ----------------------- | ------------------------------------------------------ |
| **Archivos creados**    | `05-dependency-a.ts`, `local-database.ts`              |
| **Carpeta data**        | `source/data/` (contiene `local-database.ts`)          |
| **Violación principal** | Dependencia oculta (`new LocalDatabaseService()`)      |
| **Problema**            | `PostService` acoplado a implementación concreta       |
| **Dependencia**         | `PostService` → `LocalDatabaseService`                 |
| **Cambio futuro**       | Nueva fuente de datos requiere modificar `PostService` |
| **Principios violados** | DIP, OCP, LSP, SRP                                     |
| **Solución anticipada** | Inyección de dependencias + abstracción                |
| **Próximo paso**        | Crear proveedores alternativos y aplicar DIP           |