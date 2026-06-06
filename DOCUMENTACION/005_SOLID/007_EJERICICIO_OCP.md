# Principio de Abierto/Cerrado (OCP) — Ejercicio Práctico con Cliente HTTP

**Objetivos:**

- Identificar violaciones del OCP en servicios que dependen directamente de librerías externas (Axios)
- Aplicar OCP mediante la creación de una abstracción (HttpClient) que protege el código de cambios externos
- Desacoplar dependencias de terceros para facilitar cambios futuros
- Demostrar cómo una abstracción permite cambiar implementaciones sin modificar el código cliente
- Comprender la relación entre OCP e inyección de dependencias

---

## Configuración del Ejercicio

### Archivos a Crear

```bash
# En la carpeta source/solid/

# Archivo original (viola OCP)
02-open-close-a.ts

# Archivo refactorizado (aplica OCP)
02-open-close-c.ts

# Cliente HTTP personalizado (abstracción)
03-http-client.ts
```

### Instalación de Dependencia

```bash
# Axios es necesario para el ejemplo inicial
yarn add axios
# o
npm install axios
```

---

## Análisis del Código Original (Violación de OCP)

### El Problema: Dependencia Directa de Axios

```typescript
// ❌ VIOLACIÓN DE OCP - Dependencia directa de Axios
import axios from 'axios';

class TodoService {
    async getTodo() {
        // Dependencia directa de Axios
        const { data } = await axios.get('https://jsonplaceholder.typicode.com/todos');
        return data;
    }
}

class PostService {
    async getPosts() {
        // Dependencia directa de Axios (duplicada)
        const { data } = await axios.get('https://jsonplaceholder.typicode.com/posts');
        return data;
    }
}

class PhotoService {
    async getPhotos() {
        // Dependencia directa de Axios (duplicada otra vez)
        const { data } = await axios.get('https://jsonplaceholder.typicode.com/photos');
        return data;
    }
}
```

### ¿Por qué es una violación de OCP?

| Problema | Explicación |
|----------|-------------|
| **Dependencia directa** | Cada servicio está acoplado a Axios |
| **Cambio externo afecta todo** | Si Axios cambia su API, hay que modificar N servicios |
| **No es extensible** | Para usar otro cliente HTTP, hay que modificar todas las clases |
| **Código duplicado** | La lógica de petición está repetida |

> "Si al día de mañana Axios ya no llama al método `get` sino a `getRequest`, habría que hacer un montón de modificaciones en todas nuestras clases."

---

## Paso 1: Crear una Abstracción (HttpClient)

### Aplicando OCP

```typescript
// Archivo: 03-http-client.ts

import axios from 'axios';

class HttpClient {
    async get(url: string) {
        const { data, status } = await axios.get(url);
        return { data, status };
    }
}
```

> "Vamos a crear una clase `HttpClient`. Esta clase es una abstracción sobre Axios. Si alguien dice 'remueve la dependencia de Axios', solo tendremos que modificar esta clase."

### ¿Qué logramos con esto?

| Antes | Después |
|-------|---------|
| Cada servicio llamaba directamente a Axios | Los servicios llaman a `HttpClient` |
| Cambios en Axios afectaban a todos los servicios | Solo `HttpClient` se ve afectado |
| Difícil de probar (mock de Axios) | Fácil de probar (mock de `HttpClient`) |

---

## Paso 2: Modificar Servicios para Usar HttpClient

### Aplicando Inyección de Dependencias

```typescript
// ✅ OCP APLICADO - Servicios que dependen de la abstracción, no de Axios

class TodoService {
    // Dependencia inyectada (HttpClient)
    constructor(private http: HttpClient) {}
    
    async getTodo() {
        const { data } = await this.http.get('https://jsonplaceholder.typicode.com/todos');
        return data;
    }
}

class PostService {
    constructor(private http: HttpClient) {}
    
    async getPosts() {
        const { data } = await this.http.get('https://jsonplaceholder.typicode.com/posts');
        return data;
    }
}

class PhotoService {
    constructor(private http: HttpClient) {}
    
    async getPhotos() {
        const { data } = await this.http.get('https://jsonplaceholder.typicode.com/photos');
        return data;
    }
}
```

### ¿Por qué esto respeta OCP?

| Principio OCP | Cómo se aplica aquí |
|---------------|---------------------|
| **Abierto a extensión** | Podemos crear nuevos tipos de `HttpClient` (Mock, Fetch, etc.) |
| **Cerrado a modificación** | Los servicios NO necesitan modificarse para cambiar el cliente HTTP |

> "Nuestras clases tienen una fuerte dependencia a Axios. No deberíamos tener una fuerte dependencia con código de terceros porque no controlamos ese código."

---

## Paso 3: Composición Final

```typescript
// Archivo: 02-open-close-c.ts (COMPOSICIÓN FINAL)

import { HttpClient } from './03-http-client';

// ============================================
// SERVICIOS (Dependen de la abstracción)
// ============================================

class TodoService {
    constructor(private http: HttpClient) {}
    
    async getTodo() {
        const { data } = await this.http.get('https://jsonplaceholder.typicode.com/todos');
        return data;
    }
}

class PostService {
    constructor(private http: HttpClient) {}
    
    async getPosts() {
        const { data } = await this.http.get('https://jsonplaceholder.typicode.com/posts');
        return data;
    }
}

class PhotoService {
    constructor(private http: HttpClient) {}
    
    async getPhotos() {
        const { data } = await this.http.get('https://jsonplaceholder.typicode.com/photos');
        return data;
    }
}

// ============================================
// USO (COMPOSICIÓN)
// ============================================

(async () => {
    const httpClient = new HttpClient();
    
    const todoService = new TodoService(httpClient);
    const postService = new PostService(httpClient);
    const photoService = new PhotoService(httpClient);
    
    const todos = await todoService.getTodo();
    const posts = await postService.getPosts();
    const photos = await photoService.getPhotos();
    
    console.log({ todos, posts, photos });
})();
```

---

## Demostración de OCP: Cambiar Implementación sin Modificar Servicios

### Escenario: Reemplazar Axios con Fetch

```typescript
// ✅ NUEVA IMPLEMENTACIÓN - Sin modificar los servicios

class HttpClientWithFetch {
    async get(url: string) {
        const response = await fetch(url);
        const data = await response.json();
        const status = response.status;
        return { data, status };
    }
}

// Uso - Los servicios siguen funcionando sin cambios
const httpClient = new HttpClientWithFetch();  // ← Solo cambiamos esta línea
const todoService = new TodoService(httpClient);  // ← TodoService NO cambió
const posts = await todoService.getTodo();  // ← Sigue funcionando
```

> "Ahora si alguien dice 'remueve la dependencia de Axios', solo tendremos que modificar `HttpClient`. Las demás clases deberían seguir trabajando sin ninguna modificación futura."

---

## Beneficios de esta Refactorización

| Beneficio | Explicación |
|-----------|-------------|
| **Desacoplamiento** | Los servicios no conocen Axios, solo conocen `HttpClient` |
| **Testabilidad** | Podemos crear un `MockHttpClient` para pruebas |
| **OCP cumplido** | Abierto a nuevas implementaciones de `HttpClient`, cerrado a modificaciones |
| **SRP cumplido** | Cada servicio tiene una responsabilidad (manejar un tipo de dato) |
| **Cambios aislados** | Modificar `HttpClient` no afecta a los servicios |

---

## Pruebas Unitarias con Mock (Beneficio Adicional)

```typescript
// Mock para pruebas
class MockHttpClient {
    async get(url: string) {
        return {
            data: [{ id: 1, title: "Mock Todo" }],
            status: 200
        };
    }
}

// Prueba aislada - No necesita red real
const mockHttp = new MockHttpClient();
const todoService = new TodoService(mockHttp);
const result = await todoService.getTodo();
console.log(result); // [{ id: 1, title: "Mock Todo" }]
```

---

## Resumen del Proceso de Refactorización

| Paso | Acción | Resultado |
|------|--------|-----------|
| **1** | Identificar dependencia directa de Axios | Violación de OCP detectada |
| **2** | Crear clase `HttpClient` | Abstracción sobre Axios |
| **3** | Modificar servicios para recibir `HttpClient` | Inyección de dependencias |
| **4** | Componer las dependencias en el punto de uso | Bajo acoplamiento |
| **5** | (Opcional) Reemplazar implementación | Demostración de OCP |

---

## Frases Clave del Instructor

> "Las clases deben estar abiertas a la extensión pero cerradas a la modificación."

> "Si tenemos que abrir una clase para modificar algo, estamos violentando OCP."

> "No deberíamos tener una fuerte dependencia con código de terceros porque no controlamos ese código."

> "Si al día de mañana Axios cambia su API, habría que hacer un montón de modificaciones."

> "Solo tendremos que modificar `HttpClient`. Las demás clases deberían seguir trabajando."

> "Agregar dependencias en el constructor es mínimo lo que se va a perder de rendimiento, casi imperceptible."

---

## Resumen Rápido de la Sesión

| Aspecto                 | Detalle                                               |
| ----------------------- | ----------------------------------------------------- |
| **Principio**           | Open/Closed (OCP)                                     |
| **Problema original**   | Servicios acoplados directamente a Axios              |
| **Solución**            | Abstracción `HttpClient` + inyección de dependencias  |
| **OCP aplicado**        | Abierto a nuevas implementaciones de `HttpClient`     |
| **Cliente HTTP**        | Encapsula la lógica de peticiones HTTP                |
| **Beneficio clave**     | Cambiar Axios por Fetch solo modifica `HttpClient`    |
| **Dependencia añadida** | `axios` (instalar con `yarn add axios`)               |
| **Próximo paso**        | Remover Axios completamente manteniendo funcionalidad |