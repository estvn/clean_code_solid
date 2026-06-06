# Code Smells Adicionales — Inflación, Obsesión Primitiva y Listas Largas de Parámetros

**Objetivos:**

- Identificar métodos y clases excesivamente largos como un code smell (inflación)
- Reconocer la obsesión por tipos primitivos como una mala práctica
- Aplicar refactorización para extraer métodos y clases cuando sea necesario
- Evaluar el impacto real del rendimiento vs la legibilidad del código
- Comprender cómo las listas largas de parámetros afectan la mantenibilidad
- Implementar objetos de parámetros para reducir listas largas de argumentos

---

## Fuente de Información

> "La mayoría de la información que estoy a punto de facilitarles la extraje de **Refactoring.guru**. Ustedes pueden ir a ese sitio web, hay muchos ejemplos y explicaciones."

**Referencia:** [refactoring.guru](https://refactoring.guru) — (El sitio está en inglés, pero hay mucha información importante que pueden visitar)

---

## Code Smell 1: Inflación (Métodos y Clases Largas)

### Método Largo

> "Un método largo contiene demasiadas líneas de código. En general, cualquier método de más de 10 líneas debería hacerlos pensar en la existencia del mismo."

#### ¿Por qué es un problema?

> "Usualmente siempre se agrega algo a un nuevo método o función, pero nunca se quita nada. Es más fácil escribir nuevo código que cortar o leer el existente. Esto pasa desapercibido hasta que se convierte en una bola de gran tamaño."

| Problema | Explicación |
|----------|-------------|
| **Difícil de leer** | Demasiadas líneas, se pierde el propósito |
| **Difícil de mantener** | Un cambio afecta múltiples responsabilidades |
| **Difícil de probar** | Múltiples caminos de ejecución |
| **Propenso a errores** | Alta complejidad ciclomática |

```typescript
// ❌ MÉTODO LARGO (más de 10-15 líneas)
function processOrder(order: Order): void {
    // Validación (10 líneas)
    if (!order.items || order.items.length === 0) {
        throw new Error('No items');
    }
    if (order.total < 0) {
        throw new Error('Invalid total');
    }
    if (!order.customer) {
        throw new Error('No customer');
    }
    
    // Cálculo de precios (15 líneas)
    let subtotal = 0;
    for (const item of order.items) {
        subtotal += item.price * item.quantity;
    }
    let tax = subtotal * 0.21;
    let discount = 0;
    if (order.customer.isPremium) {
        discount = subtotal * 0.1;
    }
    let total = subtotal + tax - discount;
    
    // Aplicar descuentos adicionales (10 líneas)
    if (order.couponCode === 'SAVE10') {
        total = total * 0.9;
    } else if (order.couponCode === 'SAVE20') {
        total = total * 0.8;
    }
    
    // Guardar en BD (10 líneas)
    database.save({ ...order, total });
    
    // Enviar notificación (10 líneas)
    emailService.send(order.customer.email, 'Order processed', `Total: ${total}`);
    
    // ¡Más de 50 líneas en una sola función!
}
```

#### Tratamiento

> "Lo que vamos a terminar buscando es cortar o hacer más pequeño ese método. Delegar ese método enorme en pequeños submétodos que cada uno haga una tarea específica y la haga bien."

```typescript
// ✅ REFACTORIZADO - Métodos pequeños y enfocados
function processOrder(order: Order): void {
    validateOrder(order);
    const total = calculateTotal(order);
    saveOrder(order, total);
    notifyCustomer(order, total);
}

function validateOrder(order: Order): void { /* ... */ }
function calculateTotal(order: Order): number { /* ... */ }
function saveOrder(order: Order, total: number): void { /* ... */ }
function notifyCustomer(order: Order, total: number): void { /* ... */ }
```

### Clase Super Grande

> "Las clases generalmente comienzan pequeñas pero con el tiempo se van hinchando. A los programadores les resulta menos exigente mentalmente colocar una nueva característica en una clase existente que crear una nueva clase para cada característica."

```typescript
// ❌ CLASE SUPER GRANDE
class UserManager {
    // Hace todo: limpia las plantas, llama por celular, aspira, cocina...
    createUser() { }
    updateUser() { }
    deleteUser() { }
    sendEmail() { }
    generateReport() { }
    calculateTax() { }
    validateCreditCard() { }
    saveToDatabase() { }
    backupData() { }
    sendSMS() { }
    // ... 50 métodos más
}
```

#### Tratamiento

> "Cuando vean una clase que tiene demasiados hombros (hace muchas cosas), cada una de esas responsabilidades se pueden separar en pequeñas subclases o módulos."

```typescript
// ✅ REFACTORIZADO - Clases con responsabilidades únicas
class UserRepository { }
class EmailService { }
class ReportGenerator { }
class TaxCalculator { }
class CreditCardValidator { }
```

> "Dividir clases grandes en partes pequeñas evita duplicidad de código, ayuda a que cada clase realice una tarea específica, mejora la reutilización y son más fáciles de probar."

### La Objeción del Rendimiento

> "Muchas personas se preocupan porque dividir métodos y clases afecta el rendimiento. Y la verdad es que es cierto: no es lo mismo llamar 10 funciones que llamar una sola. Pero en casi todos los casos, el impacto es tan insignificante que ni siquiera vale la pena preocuparse."

| Preocupación | Realidad |
|--------------|----------|
| "Son muchas llamadas a funciones" | El overhead es mínimo |
| "El código será más lento" | La diferencia es microsegundos |
| "La computadora sufre" | El humano que lee el código sufre más |

> "Muchas veces nos preocupamos más porque la computadora lo haga más rápido, que preocuparnos de que al día de mañana otra persona (o nosotros mismos) vayan a leer este código y sea muy difícil de leer."

---

## Code Smell 2: Obsesión Primitiva (Primitive Obsession)

### ¿Qué es?

> "El uso de primitivos (strings, numbers, booleans) en lugar de objetos pequeños para tareas simples como manejar datos de moneda, rangos, números de teléfono, etc."

#### Signos y síntomas

| Síntoma | Ejemplo |
|---------|---------|
| Uso de primitivos para datos complejos | `price: number` sin unidad, `phoneNumber: string` sin validación |
| Constantes para codificar información | `const USER_ADMIN_ROLE = 1` |
| Uso de strings como nombres de campos | `data['fieldName']` en lugar de objeto tipado |
| Matrices de datos sin estructura | `const user = ['John', 'Doe', 30]` |

```typescript
// ❌ OBSESIÓN PRIMITIVA
class Order {
    // Problema: ¿Son euros? ¿Dólares? ¿Tiene IVA?
    total: number;
    
    // Problema: Formato libre, sin validación
    phoneNumber: string;
    
    // Problema: ¿1 = admin? ¿2 = user? Documentación necesaria
    role: number;
    
    // Problema: ¿Qué es cada posición?
    address: string[];  // ['Calle', 'Número', 'Ciudad', 'Código Postal']
}
```

#### ¿Por qué es un problema?

> "La obsesión primitiva nace por momentos de prisa. Lo más fácil es crear una bandera o un primitivo para resolver algo. 'Solo necesito este pequeño espacio de memoria' — crear un campo primitivo es más fácil que crear una clase nueva."

| Consecuencia | Explicación |
|--------------|-------------|
| **Código frágil** | Validaciones esparcidas por toda la aplicación |
| **Difícil de mantener** | Cambios en el formato requieren múltiples modificaciones |
| **Sin semántica** | `1` no dice nada; `Role.ADMIN` sí |
| **Errores silenciosos** | Un string vacío puede pasar desapercibido |

#### Tratamiento

> "Si tiene una gran cantidad de campos primitivos, agrúpelos de manera lógica en su propia clase u objeto. Asocie el comportamiento relevante a esa nueva clase."

```typescript
// ✅ REFACTORIZADO - Objetos con significado

// En lugar de number → objeto Money
class Money {
    constructor(
        public amount: number,
        public currency: 'EUR' | 'USD' | 'GBP'
    ) {}
    
    add(other: Money): Money {
        if (this.currency !== other.currency) {
            throw new Error('Different currencies');
        }
        return new Money(this.amount + other.amount, this.currency);
    }
}

// En lugar de string → objeto PhoneNumber
class PhoneNumber {
    constructor(private value: string) {
        if (!this.isValid(value)) {
            throw new Error('Invalid phone number');
        }
    }
    
    private isValid(phone: string): boolean {
        return /^[0-9+\-\s]{8,15}$/.test(phone);
    }
    
    getValue(): string { return this.value; }
}

// En lugar de number → enum o objeto Role
enum Role {
    ADMIN = 'admin',
    USER = 'user',
    GUEST = 'guest'
}

// En lugar de array → objeto Address
class Address {
    constructor(
        public street: string,
        public number: string,
        public city: string,
        public postalCode: string
    ) {}
}

class Order {
    constructor(
        public total: Money,        // ← Tipo específico
        public phoneNumber: PhoneNumber,  // ← Validado
        public role: Role,                  // ← Semántico
        public address: Address            // ← Estructurado
    ) {}
}
```

---

## Code Smell 3: Lista Larga de Parámetros

### Síntomas

> "Más de tres o cuatro argumentos en un método."

```typescript
// ❌ LISTA LARGA DE PARÁMETROS (7 parámetros)
function createUser(
    firstName: string,
    lastName: string,
    email: string,
    phone: string,
    address: string,
    city: string,
    country: string
): User {
    // ...
}
```

#### ¿Por qué es un problema?

| Causa | Explicación |
|-------|-------------|
| **Algoritmos complejos** | Varios tipos de datos mezclados en un solo método |
| **Esfuerzo por juntar todo** | Tratar de hacer que un método haga demasiado |
| **Subproducto de refactorizaciones incompletas** | Se añaden parámetros sin eliminar los obsoletos |

#### Tratamiento

> "Si varios parámetros son resultados de llamadas a otros métodos, podemos reemplazar el llamado a ese método. En lugar de pasar un grupo de datos recibidos de otro objeto como parámetros, pase el objeto mismo al método."

**Opción 1: Objeto de parámetros**

```typescript
// ✅ Crear un objeto que agrupe los parámetros relacionados
interface UserCreationData {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: Address;  // ← Address ya es un objeto
}

function createUser(data: UserCreationData): User {
    // ...
}

// Uso
createUser({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com',
    phone: '+123456789',
    address: new Address('Main St', '123', 'New York', '10001')
});
```

**Opción 2: Pasar el objeto existente**

```typescript
// ❌ Pasando campos individuales de un objeto
function updateUserProfile(
    userId: string,
    name: string,
    email: string,
    phone: string,
    address: string
) { }

// ✅ Pasando el objeto completo
function updateUserProfile(user: User): void {
    // El objeto User ya contiene name, email, phone, address...
}
```

**Opción 3: Dividir el método**

```typescript
// ❌ Un método que recibe muchos parámetros no relacionados
function processData(
    userData: UserData,
    productData: ProductData,
    orderData: OrderData
) { }

// ✅ Múltiples métodos específicos
function processUser(userData: UserData) { }
function processProduct(productData: ProductData) { }
function processOrder(orderData: OrderData) { }
```

---

## Resumen de Code Smells Adicionales

| Code Smell | Problema | Solución |
|------------|----------|----------|
| **Método largo** | >10-15 líneas | Extraer métodos pequeños |
| **Clase grande** | Múltiples responsabilidades | Separar en clases especializadas |
| **Obsesión primitiva** | Usar primitivos en lugar de objetos | Crear clases específicas (Money, PhoneNumber, etc.) |
| **Lista larga de parámetros** | >3-4 argumentos | Objeto de parámetros, pasar objeto completo |

---

## Frases Clave del Instructor

> "Cualquier método de más de 10 líneas debería hacerlos pensar en la existencia del mismo."

> "Es más fácil escribir nuevo código que cortar o leer el existente."

> "Dividir clases grandes en partes pequeñas evita duplicidad de código, ayuda a la reutilización y son más fáciles de probar."

> "Muchas veces nos preocupamos más porque la computadora lo haga más rápido que porque una persona pueda leer el código."

> "La obsesión primitiva nace por momentos de prisa. Crear un campo primitivo es más fácil que crear una clase nueva."

> "Cuando vean muchos campos primitivos, piensen en agruparlos lógicamente en su propia clase."

---

## Resumen Rápido de la Sesión

| Aspecto                    | Detalle                                         |
| -------------------------- | ----------------------------------------------- |
| **Fuente**                 | Refactoring.guru (recomendado para ejemplos)    |
| **Método largo**           | >10 líneas → extraer métodos más pequeños       |
| **Clase grande**           | Múltiples responsabilidades → separar en clases |
| **Rendimiento**            | El impacto es insignificante vs legibilidad     |
| **Obsesión primitiva**     | Usar primitivos en lugar de objetos específicos |
| **Ejemplo obsesión**       | `number` para moneda → `Money` class            |
| **Lista larga parámetros** | >3-4 argumentos → objeto de parámetros          |
| **Tratamiento genérico**   | Extraer, encapsular, agrupar, crear objetos     |