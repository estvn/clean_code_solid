# Ejercicio Práctico — Aplicando SRP a un Componente de Lógica de Negocio

**Objetivos:**

- Identificar múltiples responsabilidades en una clase existente (ProductBusinessLogic)
- Extraer responsabilidades a clases separadas: CartLogic, ProductService, Mailer
- Refactorizar paso a paso manteniendo el mismo comportamiento externo
- Comprender cómo la violación de SRP se manifiesta en métodos no relacionados
- Verificar que el código sigue funcionando después de la refactorización

---

## Configuración del Ejercicio

### Creación del Archivo

```bash
# En la carpeta source/solid/
01-srp.ts
```

### Contenido Inicial (desde GIST)

```typescript
// Archivo: 01-srp.ts

(() => {
    // ============================================
    // INTERFACES
    // ============================================
    
    interface Product {
        id: number;
        name: string;
    }
    
    // ============================================
    // CLASE CON VIOLACIÓN DE SRP
    // ============================================
    
    class ProductBusinessLogic {
        loadProduct(id: number): Product {
            console.log(`Loading product ${id} from database`);
            return { id, name: "OLED TV" };
        }
        
        saveProduct(product: Product): void {
            console.log(`Saving product ${product.name} to database`);
        }
        
        notifyClients(): void {
            console.log("Sending email to clients about new product");
        }
        
        addToCart(productId: number): void {
            console.log(`Adding product ${productId} to shopping cart`);
        }
    }
    
    // ============================================
    // USO ACTUAL
    // ============================================
    
    const productBL = new ProductBusinessLogic();
    const product = productBL.loadProduct(10);
    productBL.saveProduct(product);
    productBL.notifyClients();
    productBL.addToCart(product.id);
})();
```

### Ejecución Inicial

```typescript
// En main.ts
import './solid/01-srp';

// Luego:
// yarn dev
```

**Salida en consola:**

```
Loading product 10 from database
Saving product OLED TV to database
Sending email to clients about new product
Adding product 10 to shopping cart
```

---

## Análisis del Código

### ¿Qué "huele mal" aquí?

| Método | ¿Relacionado con producto? | ¿Debería estar aquí? |
|--------|---------------------------|---------------------|
| `loadProduct` | ✅ Sí (cargar producto) | ✅ Sí |
| `saveProduct` | ✅ Sí (guardar producto) | ✅ Sí |
| `notifyClients` | ⚠️ Indirectamente | ❌ No (debería estar en Mailer) |
| `addToCart` | ⚠️ Indirectamente | ❌ No (debería estar en CartLogic) |

> "Esto se siente un poco raro, especialmente `addToCart` porque no hay una relación directa con el producto. Tal vez hay una relación indirecta porque al carrito se agregan productos, pero no tiene mucho sentido."

---

## Refactorización Paso a Paso

### Paso 1: Extraer `addToCart` a una clase separada

**Problema:** `addToCart` no está directamente relacionado con la lógica de negocio de productos.

```typescript
// ✅ NUEVA CLASE - Responsabilidad: Manejar el carrito de compras
class CartLogic {
    private items: number[] = [];  // IDs de productos en el carrito
    
    addToCart(productId: number): void {
        this.items.push(productId);
        console.log(`Adding product ${productId} to shopping cart`);
    }
    
    getItems(): number[] {
        return [...this.items];
    }
}
```

**Modificar el uso:**

```typescript
// Antes
const productBL = new ProductBusinessLogic();
productBL.addToCart(product.id);

// Después
const productBL = new ProductBusinessLogic();
const cart = new CartLogic();
cart.addToCart(product.id);
```

### Paso 2: Extraer `notifyClients` a una clase separada

**Problema:** Enviar emails no es responsabilidad de la lógica de productos.

```typescript
// ✅ NUEVA CLASE - Responsabilidad: Envío de correos electrónicos
class Mailer {
    private fromEmail: string = "fernando@google.com";
    
    sendEmail(toList: string[], template: string): void {
        console.log(`Sending email to clients: ${toList.join(', ')}`);
        console.log(`Template: ${template}`);
    }
    
    notifyClients(): void {
        this.sendEmail(
            ["client1@example.com", "client2@example.com"],
            "New product available!"
        );
    }
}
```

**Modificar el uso:**

```typescript
// Antes
productBL.notifyClients();

// Después
const mailer = new Mailer();
mailer.notifyClients();
```

### Paso 3: Extraer carga y guardado a `ProductService`

**Problema:** La forma de obtener y guardar productos podría cambiar (API, base de datos, cache).

```typescript
// ✅ NUEVA CLASE - Responsabilidad: Acceso a datos de productos
class ProductService {
    loadProduct(id: number): Product {
        console.log(`Loading product ${id} from database`);
        return { id, name: "OLED TV" };
    }
    
    saveProduct(product: Product): void {
        console.log(`Saving product ${product.name} to database`);
    }
}
```

### Paso 4: Refactorizar `ProductBusinessLogic` para usar composición

```typescript
// ✅ AHORA ProductBusinessLogic SOLO coordina, usando composición
class ProductBusinessLogic {
    constructor(
        private productService: ProductService,
        private mailer: Mailer,
        private cartLogic: CartLogic
    ) {}
    
    processNewProduct(productId: number): void {
        const product = this.productService.loadProduct(productId);
        this.productService.saveProduct(product);
        this.mailer.notifyClients();
        this.cartLogic.addToCart(product.id);
    }
}
```

---

## Código Final Refactorizado

```typescript
// Archivo: 01-srp.ts (REFACTORIZADO)

(() => {
    // ============================================
    // INTERFACES
    // ============================================
    
    interface Product {
        id: number;
        name: string;
    }
    
    // ============================================
    // CLASE 1: ACCESO A DATOS DE PRODUCTOS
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
    // CLASE 2: ENVÍO DE CORREOS
    // ============================================
    
    class Mailer {
        private fromEmail: string = "fernando@google.com";
        
        sendEmail(toList: string[], template: string): void {
            console.log(`Sending email to: ${toList.join(', ')}`);
            console.log(`Template: ${template}`);
        }
        
        notifyClients(): void {
            this.sendEmail(
                ["client1@example.com", "client2@example.com"],
                "New product available!"
            );
        }
    }
    
    // ============================================
    // CLASE 3: LÓGICA DEL CARRITO
    // ============================================
    
    class CartLogic {
        private items: number[] = [];
        
        addToCart(productId: number): void {
            this.items.push(productId);
            console.log(`Adding product ${productId} to shopping cart`);
        }
        
        getItems(): number[] {
            return [...this.items];
        }
    }
    
    // ============================================
    // CLASE 4: COORDINADOR (ANTIGUA ProductBusinessLogic)
    // ============================================
    
    class ProductBusinessLogic {
        constructor(
            private productService: ProductService,
            private mailer: Mailer,
            private cartLogic: CartLogic
        ) {}
        
        processNewProduct(productId: number): void {
            const product = this.productService.loadProduct(productId);
            this.productService.saveProduct(product);
            this.mailer.notifyClients();
            this.cartLogic.addToCart(product.id);
        }
    }
    
    // ============================================
    // USO (COMPOSICIÓN)
    // ============================================
    
    const productService = new ProductService();
    const mailer = new Mailer();
    const cartLogic = new CartLogic();
    const productBL = new ProductBusinessLogic(productService, mailer, cartLogic);
    
    productBL.processNewProduct(10);
})();
```

**Nueva salida en consola (mismo comportamiento, mejor estructura):**

```
Loading product 10 from database
Saving product OLED TV to database
Sending email to: client1@example.com, client2@example.com
Template: New product available!
Adding product 10 to shopping cart
```

---

## Beneficios de la Refactorización

| Aspecto | Antes | Después |
|---------|-------|---------|
| **Responsabilidades en ProductBusinessLogic** | 4 (carga, guardado, email, carrito) | 1 (coordinación) |
| **Clases totales** | 1 | 4 |
| **Testabilidad** | Difícil (todo junto) | Fácil (cada clase aislada) |
| **Mantenimiento** | Cambios afectan todo | Cambios aislados por clase |
| **Reusabilidad** | Baja | Alta (ProductService, Mailer, CartLogic reusables) |

---

## Principio de Organización de Archivos

> "Usualmente nosotros crearíamos una carpeta y archivos independientes para manejar cada interfaz y clase. Pero como aquí estoy haciendo un montón de ejercicios, los tengo todos en el mismo directorio."

**Estructura recomendada en un proyecto real:**

```
src/
├── interfaces/
│   └── product.interface.ts
├── services/
│   ├── product.service.ts
│   ├── mailer.service.ts
│   └── cart-logic.service.ts
├── business-logic/
│   └── product-business-logic.ts
└── main.ts
```

---

## Frases Clave del Instructor

> "Esto se siente un poco raro, especialmente `addToCart` porque no hay una relación directa con el producto."

> "No tengan miedo de refactorizar el código."

> "`addToCart` debería estar en un bloque totalmente independiente, una clase `CartLogic`."

> "La forma de cargar el producto debería ser independiente a nuestro bloque, para que si el servicio cambia, no tengamos que hacer muchas modificaciones."

> "La parte de notificación de clientes no debería tener su implementación aquí, solo debería llamar a la instrucción para mandar el email."

---

## Resumen Rápido de la Sesión

| Aspecto                               | Detalle                                                  |
| ------------------------------------- | -------------------------------------------------------- |
| **Archivo creado**                    | `01-srp.ts`                                              |
| **Clase original**                    | `ProductBusinessLogic` (4 responsabilidades)             |
| **Clases extraídas**                  | `ProductService`, `Mailer`, `CartLogic`                  |
| **Nuevo rol de ProductBusinessLogic** | Coordinador (una responsabilidad)                        |
| **Comportamiento**                    | ✅ Idéntico al original                                   |
| **Testabilidad**                      | ✅ Mejorada (cada clase independiente)                    |
| **Mantenibilidad**                    | ✅ Mejorada (cambios aislados)                            |
| **Reusabilidad**                      | ✅ Mejorada (clases reutilizables)                        |
| **Lección principal**                 | Una clase = una responsabilidad = una razón para cambiar |