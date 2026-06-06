# Beneficios de OCP y SRP — Removiendo Axios sin Romper la Aplicación

**Objetivos:**

- Demostrar cómo una abstracción bien diseñada protege el código de cambios externos
- Mostrar el proceso de remover una dependencia de terceros (Axios) sin modificar los servicios
- Implementar un adaptador HTTP personalizado usando Fetch API nativa
- Verificar que la aplicación sigue funcionando exactamente igual después del cambio
- Comprender el valor práctico del patrón adaptador en la vida real

---

## El Escenario: Remover Axios por Petición del Equipo

> "Puede ser que alguien me diga: 'Fernando, Axios está haciendo que la aplicación crezca mucho, es demasiado pesada. Hay que remover la dependencia de Axios'."

---

## Paso 1: Remover la Dependencia de Axios

### Comando para remover

```bash
# Usando yarn
yarn remove axios

# Usando npm
npm uninstall axios
```

> "Lo primero que haría es remover la dependencia directamente. Si corro el proyecto, la aplicación ya no funciona porque Axios no se encuentra."

---

## Paso 2: El Impacto es Mínimo (Gracias a OCP)

### Antes de la abstracción (Sin OCP)

```typescript
// ❌ SIN LA ABSTRACCIÓN - Cada servicio se rompe
class TodoService {
    async getTodo() {
        // ❌ Error: axios is not defined
        const { data } = await axios.get('https://...');
        return data;
    }
}

class PostService {
    async getPosts() {
        // ❌ Error: axios is not defined (también se rompe)
        const { data } = await axios.get('https://...');
        return data;
    }
}

// ¡TODOS los servicios se rompen al mismo tiempo!
```

### Después de la abstracción (Con OCP)

```typescript
// ✅ CON LA ABSTRACCIÓN - Solo una clase se ve afectada

// ❌ Solo HttpClient tiene el error (axios is not defined)
class HttpClient {
    async get(url: string) {
        const { data, status } = await axios.get(url);  // ← Único error
        return { data, status };
    }
}

// ✅ Los servicios siguen intactos (no dependen de Axios directamente)
class TodoService {
    constructor(private http: HttpClient) {}  // ← Sigue funcionando
    async getTodo() {
        const { data } = await this.http.get('https://...');  // ← No sabe qué hay dentro
        return data;
    }
}
```

> "Si removemos Axios, solo esta clase se está viendo afectada. Eso es lo que estamos buscando."

---

## Paso 3: Implementar un Nuevo HttpClient con Fetch API

### Código original (con Axios)

```typescript
// Con Axios
class HttpClient {
    async get(url: string) {
        const { data, status } = await axios.get(url);
        return { data, status };
    }
}
```

### Nueva implementación (con Fetch nativo)

```typescript
// ✅ NUEVA IMPLEMENTACIÓN - Usando Fetch API (nativo de JavaScript)

class HttpClient {
    async get(url: string) {
        // Fetch es nativo, no requiere dependencia externa
        const response = await fetch(url);
        
        // Extraer los datos en formato JSON
        const data = await response.json();
        
        // Obtener el status code
        const status = response.status;
        
        // Mantener la misma interfaz que antes
        return { data, status };
    }
}
```

> "Removemos la dependencia de Axios y usamos fetch. Fetch es algo que ya viene en JavaScript desde ES5 y tenemos acceso a él."

---

## Código Final (Sin Axios)

```typescript
// Archivo: 03-http-client.ts (SIN AXIOS)

class HttpClient {
    async get(url: string) {
        const response = await fetch(url);
        const data = await response.json();
        const status = response.status;
        
        return { data, status };
    }
}

// Los servicios NO cambian en absoluto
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

// Uso (exactamente igual que antes)
(async () => {
    const httpClient = new HttpClient();  // ← Ahora usa Fetch, no Axios
    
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

## Demostración de que Sigue Funcionando

### Verificación

```bash
# La aplicación sigue funcionando exactamente igual
yarn dev
# Abrir http://localhost:3000
# Los datos se cargan correctamente usando Fetch en lugar de Axios
```

> "Si yo grabo los cambios y regreso al navegador web, van a notar que funciona exactamente igual. Gracias a este patrón adaptador y al principio de Open/Closed, yo no tengo que modificar absolutamente nada de los servicios."

---

## El Patrón Adaptador (Adapter Pattern)

### ¿Qué es el patrón adaptador?

> "Cuando ustedes dependan altamente de una dependencia de terceros, se recomienda hacer una clase adaptadora para que sea más fácil hacer modificaciones a futuro."

```typescript
// Sin adaptador (acoplamiento directo)
class MyService {
    // Dependencia directa de Axios
    async getData() {
        return await axios.get('/api/data');
    }
}

// Con adaptador (desacoplado)
class HttpClient {  // ← Adaptador
    async get(url: string) {
        // Aquí puede haber Axios, Fetch, XHR, etc.
        return await fetch(url);
    }
}

class MyService {
    constructor(private http: HttpClient) {}  // ← Dependencia de la abstracción
    
    async getData() {
        return await this.http.get('/api/data');  // ← No sabe qué hay dentro
    }
}
```

### Beneficios del patrón adaptador

| Beneficio | Explicación |
|-----------|-------------|
| **Cambios aislados** | Solo se modifica el adaptador |
| **Librerías intercambiables** | Axios ↔ Fetch ↔ XHR sin afectar servicios |
| **Pruebas más fáciles** | Se puede mockear el adaptador |
| **Actualizaciones seguras** | Cambiar versión de librería afecta solo al adaptador |

> "Si la librería de terceros cambia, ustedes solo tienen que atacar un lado, no tienen que atacar toda su aplicación. Eso ahorra bastante dolor de cabeza."

---

## Comparativa: Con vs Sin Adaptador

| Escenario | Sin Adaptador | Con Adaptador |
|-----------|---------------|---------------|
| **Axios cambia su API** | Modificar N servicios | Modificar 1 clase (HttpClient) |
| **Reemplazar Axios por Fetch** | Modificar N servicios | Modificar 1 clase (HttpClient) |
| **Pruebas unitarias** | Mockear Axios (complejo) | Mockear HttpClient (simple) |
| **Código duplicado** | Lógica de petición repetida | Lógica centralizada |

---

## El Principio de Responsabilidad Única También Aplica

> "Gracias a SRP, cada clase tiene una responsabilidad bien definida. `HttpClient` se encarga de las peticiones HTTP. Los servicios se encargan de la lógica de negocio."

```typescript
// Responsabilidad Única:
// - HttpClient: Hacer peticiones HTTP
// - TodoService: Manejar lógica de todos
// - PostService: Manejar lógica de posts
// - PhotoService: Manejar lógica de fotos

// Open/Closed:
// - HttpClient: Abierto a nuevas implementaciones (Fetch, XHR, etc.)
// - Servicios: Cerrados a modificaciones cuando cambia HttpClient
```

---

## Lecciones Aprendidas

| Lección | Aplicación práctica |
|---------|---------------------|
| **Usar abstracciones** | Crear `HttpClient` en lugar de usar Axios directamente |
| **Inyectar dependencias** | Pasar `HttpClient` por constructor |
| **Aplicar OCP** | Los servicios no dependen de implementaciones concretas |
| **Aplicar SRP** | Cada clase tiene una sola razón para cambiar |
| **Usar patrón adaptador** | Aislar dependencias externas |

---

## Frases Clave del Instructor

> "Puede ser que alguien diga: 'Axios está haciendo la aplicación muy pesada, hay que remover la dependencia'."

> "Si removemos Axios, solo esta clase (HttpClient) se está viendo afectada. Eso es lo que estamos buscando."

> "Cuando dependan altamente de una dependencia de terceros, se recomienda hacer una clase adaptadora."

> "Si la librería de terceros cambia, ustedes solo tienen que atacar un lado, no toda su aplicación."

> "Gracias a este patrón adaptador y al principio de Open/Closed, yo no tengo que modificar absolutamente nada de los servicios."

> "Puedo hacer cualquier cambio y solo se va a ver afectada una pequeña parte de mi aplicación, no todos los componentes o módulos."

---

## Resumen Rápido de la Sesión

| Aspecto                  | Detalle                                                |
| ------------------------ | ------------------------------------------------------ |
| **Escenario**            | Remover Axios por petición del equipo                  |
| **Sin OCP**              | Todos los servicios se rompen                          |
| **Con OCP**              | Solo `HttpClient` se ve afectado                       |
| **Nueva implementación** | Fetch API (nativa de JavaScript)                       |
| **Tiempo de cambio**     | Minutos (vs horas sin OCP)                             |
| **Patrón utilizado**     | Adapter Pattern (clase adaptadora)                     |
| **Beneficio clave**      | Cambios aislados, fácil mantenimiento                  |
| **Verificación**         | `yarn dev` → La app sigue funcionando                  |
| **Lección principal**    | Abstraer dependencias externas siempre que sea posible |