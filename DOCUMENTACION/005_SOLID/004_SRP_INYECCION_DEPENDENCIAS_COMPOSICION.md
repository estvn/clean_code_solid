# SRP en Acción — Inyección de Dependencias y Composición

**Objetivos:**

- Aplicar inyección de dependencias para cumplir con el Principio de Responsabilidad Única
- Comprender cómo centralizar responsabilidades en servicios especializados
- Identificar las ventajas de la inyección de dependencias para pruebas unitarias (mocks)
- Reconocer que una clase puede tener múltiples métodos siempre que estén estrechamente relacionados
- Diferenciar entre hacer más código (pero más mantenible) vs código corto pero frágil

---

## Continuación del Ejercicio Anterior

### Recordatorio: El Estado Actual

En la clase anterior, extrajimos `ProductService` y `Mailer` como clases independientes. Ahora vamos a integrarlas en `ProductBusinessLogic` mediante **inyección de dependencias**.

---

## Inyección de Dependencias (Dependency Injection)

### ¿Qué es y para qué sirve?

> "Lo que estoy haciendo aquí es tratar de inyectar estas dependencias en mi bloque (ProductBusinessLogic)."

```typescript
// ❌ SIN inyección de dependencias (acoplamiento fuerte)
class ProductBusinessLogic {
    loadProduct(id: number): Product {
        // Dependencia creada internamente
        const db = new Database();
        return db.query(`SELECT * FROM products WHERE id = ${id}`);
    }
}

// ✅ CON inyección de dependencias (bajo acoplamiento)
class ProductBusinessLogic {
    constructor(private productService: ProductService) {}
    
    loadProduct(id: number): Product {
        // La dependencia viene de fuera
        return this.productService.getProduct(id);
    }
}
```

### Implementación Paso a Paso

**Paso 1: Modificar el constructor para recibir dependencias**

```typescript
class ProductBusinessLogic {
    constructor(
        private productService: ProductService,
        private mailer: Mailer
    ) {}
    
    loadProduct(id: number): Product {
        // Ya no implementa la carga aquí, delega a ProductService
        return this.productService.loadProduct(id);
    }
    
    saveProduct(product: Product): void {
        // Ya no implementa el guardado aquí, delega a ProductService
        this.productService.saveProduct(product);
    }
    
    notifyClients(): void {
        // Ya no implementa el email aquí, delega a Mailer
        this.mailer.sendEmail(["client@example.com"], "New product!");
    }
}
```

**Paso 2: Crear las instancias fuera y pasarlas**

```typescript
// Creación de dependencias
const productService = new ProductService();
const mailer = new Mailer();

// Inyección de dependencias en ProductBusinessLogic
const productBL = new ProductBusinessLogic(productService, mailer);

// Uso (igual que antes)
const product = productBL.loadProduct(10);
productBL.saveProduct(product);
productBL.notifyClients();
```

---

## Código Completo Final

```typescript
// Archivo: 01-srp.ts (VERSIÓN FINAL CON INYECCIÓN)

(() => {
    interface Product {
        id: number;
        name: string;
    }
    
    // ============================================
    // SERVICIO DE PRODUCTOS (Responsabilidad: Acceso a datos)
    // ============================================
    
    class ProductService {
        loadProduct(id: number): Product {
            console.log(`Loading product ${id} from database`);
            return { id, name: "OLED TV" };
        }
        
        saveProduct(product: Product): void {
            console.log(`Saving product ${product.name} to database`);
        }
    }
    
    // ============================================
    // SERVICIO DE EMAIL (Responsabilidad: Envío de correos)
    // ============================================
    
    class Mailer {
        private fromEmail: string = "fernando@google.com";
        
        sendEmail(to: string[], template: string): void {
            console.log(`Sending email to: ${to.join(', ')}`);
            console.log(`Template: ${template}`);
        }
    }
    
    // ============================================
    // LÓGICA DE NEGOCIO (Responsabilidad: Coordinar el flujo)
    // ============================================
    
    class ProductBusinessLogic {
        constructor(
            private productService: ProductService,
            private mailer: Mailer
        ) {}
        
        processProduct(productId: number): void {
            const product = this.productService.loadProduct(productId);
            this.productService.saveProduct(product);
            this.mailer.sendEmail(["client@example.com"], "New product available!");
        }
    }
    
    // ============================================
    // USO (Composición e Inyección)
    // ============================================
    
    const productService = new ProductService();
    const mailer = new Mailer();
    const productBL = new ProductBusinessLogic(productService, mailer);
    
    productBL.processProduct(10);
})();
```

---

## Ventajas de la Inyección de Dependencias

### 1. Centralización de Responsabilidades

> "El `ProductService` se va a encargar de manejar siempre los productos. Si hay algún cambio (cambió el correo electrónico o la contraseña), muy fácilmente corregimos todo."

| Sin inyección | Con inyección |
|---------------|---------------|
| Cambio en la forma de cargar productos → modificar múltiples clases | Cambio en un solo lugar: `ProductService` |
| Lógica de email duplicada | Lógica de email centralizada en `Mailer` |

### 2. Facilidad para Pruebas Unitarias (Mocks)

> "Si nosotros quisiéramos hacer una prueba sobre `ProductBusinessLogic`, vamos a poder probar directamente solo el bloque y hacer un **mock** de `ProductService` y `Mailer`."

```typescript
// Ejemplo de prueba con mocks (Jest)
class MockProductService {
    loadProduct(id: number): Product {
        return { id, name: "Mock Product" };
    }
    
    saveProduct(product: Product): void {
        console.log("Mock save called");
    }
}

class MockMailer {
    sendEmail(to: string[], template: string): void {
        console.log("Mock email sent");
    }
}

// Prueba aislada
const mockProductService = new MockProductService();
const mockMailer = new MockMailer();
const productBL = new ProductBusinessLogic(mockProductService, mockMailer);

// Esta prueba NO depende de base de datos real, ni servidor de email real
productBL.processProduct(10);
```

> "Un mock no es más que una clase ficticia con funciones que me permiten saber si se llamó, con qué argumentos se llamó, etc. De esta manera es más fácil probar."

### 3. Bajo Acoplamiento

| Antes | Después |
|-------|---------|
| `ProductBusinessLogic` dependía directamente de implementaciones concretas | Depende de abstracciones (las clases inyectadas) |
| Cambios en `ProductService` requerían cambios en `ProductBusinessLogic` | `ProductBusinessLogic` no sabe cómo funciona `ProductService`, solo lo usa |

---

## ¿Más Código es Malo?

> "Aunque parezca que hicimos mucho más código que el que teníamos antes, tenemos toda nuestra lógica centralizada y es mucho más fácil de probar."

**Comparativa:**

| Métrica | Sin SRP | Con SRP |
|---------|---------|---------|
| Líneas de código | ~30 | ~80 |
| Clases | 1 | 3 |
| Testabilidad | Difícil | Fácil |
| Mantenibilidad | Baja | Alta |
| Reusabilidad | Nula | Alta |

> "Hicimos literalmente más código, pero tenemos toda nuestra lógica centralizada y es mucho más fácil de probar."

---

## Una Clase Puede Tener Múltiples Métodos (SRP bien aplicado)

### Aclaración Importante

> "Una clase puede tener diferentes métodos, siempre y cuando todos esos métodos estén estrechamente relacionados con el nombre de la clase."

```typescript
// ✅ SRP BIEN APLICADO - Múltiples métodos, UNA responsabilidad
class ProductService {
    // Todos estos métodos están relacionados con "acceso a datos de productos"
    loadProduct(id: number): Product { }
    saveProduct(product: Product): void { }
    deleteProduct(id: number): void { }
    updateProduct(product: Product): void { }
    findProductsByCategory(category: string): Product[] { }
    // ¡6 métodos, pero UNA responsabilidad!
}

// ❌ SRP VIOLADO - Métodos no relacionados
class ProductService {
    loadProduct(id: number): Product { }
    saveProduct(product: Product): void { }
    sendEmail(to: string): void { }      // ← No relacionado
    calculateTax(amount: number): number { } // ← No relacionado
    generateInvoice(order: Order): void { }  // ← No relacionado
}
```

> "Recuerden que una clase puede tener diferentes métodos, siempre y cuando todos esos métodos estén estrechamente relacionados con el nombre de la clase."

---

## Cómo Detectar Violaciones de SRP (Próximo Tema)

> "Vamos a hablar un poco más sobre cómo detectar que estamos violando el Principio de Responsabilidad Única en el próximo video."

**Señales de alerta resumen:**

| Señal | Descripción |
|-------|-------------|
| **Nombre genérico** | `Manager`, `Handler`, `Processor`, `Utils` |
| **Múltiples imports no relacionados** | Importa `fs`, `http`, `email`, `db` en la misma clase |
| **Métodos con prefijos no relacionados** | `save()`, `send()`, `calculate()`, `validate()` |
| **Dificultad para nombrar la clase** | Si no puedes describir su propósito en una frase corta |

---

## Frases Clave del Instructor

> "Lo que estoy haciendo aquí es tratar de inyectar estas dependencias en mi bloque."

> "El `ProductService` se va a encargar de manejar siempre los productos."

> "Si hay algún cambio, muy fácilmente corregimos todo."

> "Un mock no es más que una clase ficticia que me permite saber si se llamó, con qué argumentos se llamó, etc."

> "Hicimos literalmente más código, pero tenemos toda nuestra lógica centralizada y es mucho más fácil de probar."

> "Una clase puede tener diferentes métodos, siempre y cuando todos estén estrechamente relacionados con el nombre de la clase."

> "Recuerden que SOLID son principios, no reglas."

---

## Resumen Rápido de la Sesión

| Aspecto                        | Detalle                                            |
| ------------------------------ | -------------------------------------------------- |
| **Técnica aplicada**           | Inyección de dependencias                          |
| **Clases involucradas**        | `ProductService`, `Mailer`, `ProductBusinessLogic` |
| **ProductBusinessLogic ahora** | Coordinador que delega responsabilidades           |
| **Ventaja principal**          | Centralización de lógica y facilidad para pruebas  |
| **Mock**                       | Clase ficticia para pruebas aisladas               |
| **SRP permite**                | Múltiples métodos si están relacionados            |
| **Señal de violación SRP**     | Métodos no relacionados con el nombre de la clase  |
| **Próximo tema**               | Cómo detectar violaciones de SRP                   |