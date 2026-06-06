# Code Smells de Acoplamiento — Feature Envy, Intimidad Inapropiada, Cadena de Mensajes y Middleman

**Objetivos:**

- Identificar el code smell "Feature Envy" (envidia de características)
- Reconocer la "Intimidad Inapropiada" entre clases que saben demasiado la una de la otra
- Detectar "Cadenas de Mensajes" como señales de acoplamiento excesivo
- Comprender el "Middleman" (hombre intermedio) como delegación excesiva
- Aplicar refactorizaciones para reducir el acoplamiento entre clases

---

## Grupo: Acopladores (Couplers)

> "Todos los valores de este grupo contribuyen al acoplamiento excesivo entre clases o muestran lo que sucede si el acoplamiento se reemplaza por una delegación excesiva."

---

## 1. Feature Envy (Envidia de Características)

### Síntomas

> "Un método accede a los datos de otro objeto más que a sus propios datos."

```typescript
// ❌ FEATURE ENVY - El método usa más datos de Phone que de User
class User {
    constructor(
        public name: string,
        public phone: Phone
    ) {}
    
    // Este método está más interesado en los datos de Phone que en los suyos propios
    getPhoneInfo(): string {
        // Accede a múltiples propiedades de Phone
        return `Country: ${this.phone.countryCode}, 
                Number: ${this.phone.number}, 
                Type: ${this.phone.type},
                Extension: ${this.phone.extension}`;
    }
}

class Phone {
    constructor(
        public countryCode: string,
        public number: string,
        public type: string,
        public extension: string
    ) {}
}
```

### ¿Por qué es un problema?

> "Este olor puede ocurrir después de que los campos se mueven a otra clase y la refactorización no fue exitosa o no ha terminado. Significa que ese método posiblemente no pertenezca a ese lugar."

| Causa | Explicación |
|-------|-------------|
| **Refactorización incompleta** | Se movieron datos pero no los métodos que los usan |
| **Método mal ubicado** | El método debería estar en la clase cuyos datos usa |

### Tratamiento

> "Como regla básica: si las cosas cambian al mismo tiempo, debes mantenerlas en el mismo lugar. Los datos y funciones que usan estos datos se cambian juntos."

```typescript
// ✅ REFACTORIZADO - Mover el método a la clase que corresponde

class Phone {
    constructor(
        public countryCode: string,
        public number: string,
        public type: string,
        public extension: string
    ) {}
    
    // El método se mueve aquí, donde pertenece
    getFormattedInfo(): string {
        return `Country: ${this.countryCode}, 
                Number: ${this.number}, 
                Type: ${this.type},
                Extension: ${this.extension}`;
    }
}

class User {
    constructor(
        public name: string,
        public phone: Phone
    ) {}
    
    getPhoneInfo(): string {
        // Ahora solo delega
        return this.phone.getFormattedInfo();
    }
}
```

> "Cuando un método hace mucha referencia a una función/método de otro módulo, tenemos que considerar que tal vez esa refactorización no fue muy buena y esa función debería estar en el otro lugar."

---

## 2. Intimidad Inapropiada (Inappropriate Intimacy)

### Síntomas

> "Cuando una clase usa campos y métodos internos de otra clase."

```typescript
// ❌ INTIMIDAD INAPROPIADA - Las clases saben demasiado la una de la otra
class Order {
    private _total: number;
    private _items: Item[];
    
    getTotal(): number { return this._total; }
    getItems(): Item[] { return this._items; }
}

class Invoice {
    generate(order: Order): string {
        // Accede a múltiples métodos internos de Order
        const total = order.getTotal();
        const items = order.getItems();
        
        // Calcula cosas que deberían estar en Order
        const subtotal = items.reduce((sum, item) => sum + item.price, 0);
        const tax = subtotal * 0.21;
        
        return `Total: ${total}, Tax: ${tax}`;
    }
}
```

### ¿Por qué es un problema?

> "Hay que estar atento a las clases que pasan demasiado tiempo juntas. Las buenas clases deben saber lo menos posible de otras clases. Tales clases son más fáciles de mantener y de reutilizar."

| Problema | Consecuencia |
|----------|--------------|
| **Alto acoplamiento** | Cambios en una afectan a la otra |
| **Baja encapsulación** | Se exponen detalles internos |
| **Difícil de mantener** | Lógica de negocio esparcida |

### Tratamiento

> "Mejora la organización del código, simplifica suporte y la utilización del código."

```typescript
// ✅ REFACTORIZADO - Mover la lógica donde pertenece

class Order {
    private _total: number;
    private _items: Item[];
    
    getTotal(): number { return this._total; }
    
    // La lógica de cálculo se encapsula dentro de Order
    calculateSubtotal(): number {
        return this._items.reduce((sum, item) => sum + item.price, 0);
    }
    
    calculateTax(): number {
        return this.calculateSubtotal() * 0.21;
    }
}

class Invoice {
    generate(order: Order): string {
        // Ahora solo usa lo que necesita a través de una interfaz limpia
        return `Total: ${order.getTotal()}, Tax: ${order.calculateTax()}`;
    }
}
```

---

## 3. Cadena de Mensajes (Message Chain)

### Síntomas

> "Cuando tenemos una función A que llama a B, que llama a C, que llama a D."

```typescript
// ❌ CADENA DE MENSAJES - Dependencia profunda
function getCustomerCity(order: Order): string {
    // Cadena: Order → Customer → Address → City
    return order.getCustomer().getAddress().getCity();
}

// Uso en múltiples lugares
function processOrder(order: Order): void {
    const city = order.getCustomer().getAddress().getCity();
    const street = order.getCustomer().getAddress().getStreet();
    const postalCode = order.getCustomer().getAddress().getPostalCode();
    // ... mucho código repetido
}
```

### ¿Por qué es un problema?

> "Una cadena de mensajes ocurre cuando un cliente obtiene un objeto, solicita otro objeto, ese objeto solicita otro más, y así sucesivamente. Estas cadenas significan que el cliente depende de la navegación a lo largo de toda la estructura de clases."

| Problema | Explicación |
|----------|-------------|
| **Alta dependencia** | El cliente conoce toda la estructura interna |
| **Frágil** | Cualquier cambio en la cadena rompe el código |
| **Difícil de probar** | Requiere mockear toda la cadena |

### Tratamiento

> "Si A quiere llamar a D, que tenga algún tipo de comunicación directa a D y así evitar la comunicación de padre, hijo, nieto."

```typescript
// ✅ REFACTORIZADO - Ocultar la cadena con un método de delegación

class Order {
    private customer: Customer;
    
    getCustomer(): Customer { return this.customer; }
    
    // Método de delegación para ocultar la cadena
    getCustomerCity(): string {
        return this.customer.getCity();
    }
}

class Customer {
    private address: Address;
    
    getAddress(): Address { return this.address; }
    
    // Método de delegación
    getCity(): string {
        return this.address.getCity();
    }
}

class Address {
    private city: string;
    private street: string;
    private postalCode: string;
    
    getCity(): string { return this.city; }
    getStreet(): string { return this.street; }
    getPostalCode(): string { return this.postalCode; }
}

// Uso simplificado
function getCustomerCity(order: Order): string {
    return order.getCustomerCity();  // Una sola llamada
}

function processOrder(order: Order): void {
    const city = order.getCustomerCity();
    const street = order.getCustomer().getStreet();
    const postalCode = order.getCustomer().getPostalCode();
    // Mejor, pero aún se puede mejorar más
}
```

**Mejora adicional: Objeto completo cuando tenga sentido**

```typescript
// Si siempre necesitas los tres datos juntos
class CustomerAddress {
    constructor(
        public city: string,
        public street: string,
        public postalCode: string
    ) {}
}

class Customer {
    private address: Address;
    
    getFullAddress(): CustomerAddress {
        return new CustomerAddress(
            this.address.getCity(),
            this.address.getStreet(),
            this.address.getPostalCode()
        );
    }
}

// Uso
function processOrder(order: Order): void {
    const address = order.getCustomer().getFullAddress();
    // city, street, postalCode disponibles juntos
}
```

---

## 4. Middleman (Hombre Intermedio)

### Síntomas

> "Si una clase realiza solo una acción y esa acción es delegar el trabajo a otra clase, ¿entonces por qué existe esa clase?"

```typescript
// ❌ MIDDLEMAN - Clase que solo delega
class OrderService {
    private db: Database;
    
    constructor(db: Database) {
        this.db = db;
    }
    
    // Todos los métodos solo delegan
    saveOrder(order: Order): void {
        this.db.save(order);
    }
    
    getOrder(id: string): Order {
        return this.db.getOrder(id);
    }
    
    deleteOrder(id: string): void {
        this.db.delete(id);
    }
    
    updateOrder(order: Order): void {
        this.db.update(order);
    }
}

// El cliente podría llamar directamente a Database
```

### ¿Por qué es un problema?

> "Esto puede ser el resultado de la eliminación excesiva de cadenas de mensajes. Puede ser el resultado de desechos de una refactorización que quedó incompleta."

| Causa | Explicación |
|-------|-------------|
| **Refactorización excesiva** | Se eliminó una cadena de mensajes pero quedó un intermediario |
| **Clase fantasma** | No aporta valor real |
| **Código muerto** | La clase no debería existir |

### Tratamiento

> "Las clases deben tratar de evitar ese punto intermedio porque no queremos tener más funciones de las necesarias."

```typescript
// ✅ REFACTORIZADO - Eliminar el intermediario si no aporta valor

// Opción 1: Eliminar la clase Middleman si realmente no hace nada
class Database {
    saveOrder(order: Order): void { /* ... */ }
    getOrder(id: string): Order { /* ... */ }
    deleteOrder(id: string): void { /* ... */ }
    updateOrder(order: Order): void { /* ... */ }
}

// El cliente usa Database directamente
const db = new Database();
db.saveOrder(order);

// Opción 2: Si el Middleman sí tiene valor (validaciones, logging, etc.)
class OrderService {
    private db: Database;
    private logger: Logger;
    
    constructor(db: Database, logger: Logger) {
        this.db = db;
        this.logger = logger;
    }
    
    saveOrder(order: Order): void {
        // Ahora hace MÁS que solo delegar
        this.logger.log(`Saving order ${order.id}`);
        this.validateOrder(order);
        this.db.saveOrder(order);
        this.logger.log(`Order ${order.id} saved`);
    }
    
    private validateOrder(order: Order): void {
        // Lógica de validación real
        if (order.total <= 0) throw new Error('Invalid total');
    }
}
```

---

## Resumen de Acopladores (Couplers)

| Code Smell | Síntoma | Solución |
|------------|---------|----------|
| **Feature Envy** | Método usa más datos de otra clase | Mover el método a la clase cuyos datos usa |
| **Intimidad Inapropiada** | Clases conocen demasiado la una de la otra | Encapsular, reducir exposición, mover lógica |
| **Cadena de Mensajes** | A → B → C → D (dependencia profunda) | Métodos de delegación, ocultar la cadena |
| **Middleman** | Clase que solo delega trabajo | Eliminar la clase o darle responsabilidad real |

---

## Recomendación Final

> "Los invito a que vayan a la página de Refactoring.guru. Ahí hay muchos ejercicios. Pueden googlearla en un par de horas y sacar mucha información útil."

---

## Frases Clave del Instructor

> "Un método accede a los datos de otro objeto más que a sus propios datos."

> "Si las cosas cambian al mismo tiempo, debes mantenerlas en el mismo lugar."

> "Las buenas clases deben saber lo menos posible de otras clases."

> "Si A quiere llamar a D, que tenga comunicación directa a D y evitar la comunicación de padre, hijo, nieto."

> "Si una clase realiza solo una acción y esa acción es delegar el trabajo a otra clase, ¿por qué existe esa clase?"

---

## Resumen Rápido de la Sesión

| Aspecto | Detalle |
|---------|---------|
| **Grupo** | Couplers (Acopladores) |
| **Feature Envy** | Método más interesado en otra clase que en sí misma |
| **Solución Feature Envy** | Mover el método a la clase que lo necesita |
| **Intimidad Inapropiada** | Clases saben demasiado la una de la otra |
| **Solución Intimidad** | Encapsular, reducir exposición |
| **Cadena de Mensajes** | A → B → C → D |
| **Solución Cadena** | Métodos de delegación, ocultar la cadena |
| **Middleman** | Clase que solo delega |
| **Solución Middleman** | Eliminar o dar responsabilidad real |
| **Fuente** | Refactoring.guru |