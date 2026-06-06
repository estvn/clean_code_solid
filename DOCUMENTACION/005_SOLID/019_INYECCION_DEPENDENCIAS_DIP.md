# Inyección de Dependencias (Primer Paso) — Violación Persistente de DIP

**Objetivos:**

- Demostrar cómo la inyección de dependencias por sí sola no resuelve completamente DIP
- Identificar el problema de depender de implementaciones concretas en lugar de abstracciones
- Mostrar que incluso con inyección, cambiar entre proveedores sigue siendo problemático
- Preparar el terreno para aplicar abstracciones (interfaces)
- Entender que DIP requiere abstracciones, no solo inyección

---

## Estado Actual del Ejercicio

### Código con Inyección de Dependencias (pero aún violando DIP)

```typescript
// Archivo: solid/05-dependency-a.ts (con inyección básica)

import { LocalDatabaseService } from '../data/local-database';
import { JSONDatabaseService } from '../data/json-database';

interface Post {
    id: number;
    title: string;
    body: string;
}

export class PostService {
    // ✅ Inyección de dependencia (bueno)
    constructor(private postProvider: JSONDatabaseService) {}
    
    async getPosts(): Promise<Post[]> {
        // ❌ Pero sigue dependiendo de una implementación concreta
        return this.postProvider.getPosts();
    }
}

// ============================================
// USO
// ============================================

// Opción 1: Usar JSONDatabaseService
const jsonProvider = new JSONDatabaseService();
const postService = new PostService(jsonProvider);

// Opción 2: Intentar usar LocalDatabaseService
// const localProvider = new LocalDatabaseService();
// const postService2 = new PostService(localProvider); // ❌ ERROR!
```

---

## El Problema: Dependencia de Implementaciones Concretas

### ¿Qué falla?

```typescript
// ❌ No podemos cambiar de proveedor fácilmente

class JSONDatabaseService {
    getPosts(): Post[] {  // ← Método llamado "getPosts"
        return postsFromJSON;
    }
}

class LocalDatabaseService {
    getFakePosts(): Post[] {  // ← Método llamado "getFakePosts" (diferente)
        return fakePosts;
    }
}

// PostService espera un proveedor con método "getPosts"
class PostService {
    constructor(private postProvider: JSONDatabaseService) {}
    //                            ↑
    //                            Solo acepta JSONDatabaseService
}

// No podemos pasar LocalDatabaseService porque:
// 1. Es de un tipo diferente
// 2. Tiene un método diferente ("getFakePosts" vs "getPosts")
```

> "LocalDatabaseService no es asignable a JSONDatabaseService. Me dice que falta específicamente la implementación de `getPosts`. No me lo acepta."

---

## El Problema de los Cambios Frecuentes

### Escenario: Cambiar de JSON a LocalDatabase

```typescript
// Sin inyección (código original)
class PostService {
    constructor() {
        this.localDatabase = new LocalDatabaseService();  // ← Oculto
    }
    async getPosts() {
        return this.localDatabase.getFakePosts();  // ← getFakePosts
    }
}
// Cambiar a JSON requiere modificar el código interno

// Con inyección (paso intermedio)
class PostService {
    constructor(private postProvider: JSONDatabaseService) {}  // ← Específico
    async getPosts() {
        return this.postProvider.getPosts();  // ← getPosts
    }
}
// Cambiar a LocalDatabase requiere cambiar el tipo del constructor
```

### Comparativa

| Enfoque | Cambiar de JSON a LocalDatabase |
|---------|--------------------------------|
| **Sin inyección** | Modificar código interno de `PostService` |
| **Con inyección (solo)** | Modificar tipo del parámetro en constructor |
| **Con abstracción (DIP)** | Solo cambiar la instancia al crear `PostService` |

---

## El Problema con Múltiples Servicios

### Escenario Realista

```typescript
// Si tenemos 10 servicios que usan proveedores diferentes
class PostService { constructor(provider: JSONDatabaseService) {} }
class CommentService { constructor(provider: JSONDatabaseService) {} }
class UserService { constructor(provider: JSONDatabaseService) {} }
class AnalyticsService { constructor(provider: JSONDatabaseService) {} }
// ... 6 más

// Cambiar a LocalDatabaseService requiere modificar TODOS los constructores
// en 10 clases diferentes → Violación de OCP y DIP
```

> "Apliquen eso en 25 lugares, 30 lugares, o todavía 5 lugares. Ya es complicado y delicado."

---

## ¿Qué Falta para Aplicar DIP?

### La Clave: Abstracciones

```typescript
// ❌ Lo que tenemos: dependencia de implementación concreta
class PostService {
    constructor(private postProvider: JSONDatabaseService) {}
    //                            ↑
    //                      Implementación concreta
}

// ✅ Lo que necesitamos: dependencia de abstracción
interface PostProvider {
    getPosts(): Post[];
}

class PostService {
    constructor(private postProvider: PostProvider) {}
    //                            ↑
    //                         Abstracción
}
```

### Resultado Esperado

```typescript
// Con abstracción, ambos proveedores son intercambiables
class JSONDatabaseService implements PostProvider { ... }
class LocalDatabaseService implements PostProvider { ... }

// Ahora sí podemos cambiar fácilmente
const provider = new LocalDatabaseService();  // ← Solo cambiar esta línea
const postService = new PostService(provider);
```

---

## Resumen de la Situación Actual

| Etapa | Estado | Problema |
|-------|--------|----------|
| **Original** | Dependencia oculta | Difícil de probar, cambiar, entender |
| **Actual (inyección)** | Dependencia explícita pero concreta | No podemos intercambiar proveedores |
| **Objetivo (DIP)** | Dependencia de abstracción | Fácil de intercambiar y probar |

> "El corazón del Principio de Inversión de Dependencias es que tenemos que trabajar nuestro código basado en abstracciones, en lugar de implementaciones."

---

## Lo que Viene

> "Para poder resolver esto, nosotros ocupamos el Principio de Inversión de Dependencias. Lo aplicamos en la próxima clase."

**Próximos pasos:**
1. Crear una interfaz `PostProvider`
2. Hacer que ambos servicios la implementen
3. Modificar `PostService` para depender de la abstracción
4. Demostrar el intercambio fácil entre proveedores

---

## Frases Clave del Instructor

> "Apliquen ese cambio en 25 lugares. Ya es complicado y delicado."

> "Estamos violentando el principio Open/Close principalmente."

> "Esto no debería suceder así."

> "El corazón del Principio de Inversión de Dependencias es que tenemos que trabajar basados en abstracciones, en lugar de implementaciones."

> "LocalDatabaseService no es asignable a JSONDatabaseService. No me lo acepta."

> "Para poder aplicar este cambio fácilmente, ocupamos aplicar el Principio de Inversión de Dependencias."

---

## Resumen Rápido de la Sesión

| Aspecto                         | Detalle                                                        |
| ------------------------------- | -------------------------------------------------------------- |
| **Archivos involucrados**       | `05-dependency-a.ts`, `local-database.ts`, `json-database.ts`  |
| **Inyección aplicada**          | ✅ Sí (dependencia por constructor)                             |
| **DIP aplicado**                | ❌ No (dependencia de implementación concreta)                  |
| **Problema actual**             | `PostService` depende de `JSONDatabaseService` específicamente |
| **Intentar usar LocalDatabase** | ❌ Error de tipos (métodos diferentes)                          |
| **Cambio requerido**            | Modificar tipo del constructor en `PostService`                |
| **Consecuencia**                | Violación de OCP (abrir para modificar)                        |
| **Solución necesaria**          | Abstracción (interfaz `PostProvider`)                          |
| **Próximo paso**                | Aplicar DIP con abstracciones                                  |