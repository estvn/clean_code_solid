# Principio de Responsabilidad Única (SRP) — Single Responsibility Principle

**Objetivos:**

- Comprender que SOLID busca resolver code smells y mejorar la calidad del código
- Definir qué son los principios SOLID y cómo organizan componentes y sus interconexiones
- Diferenciar claramente entre principios (recomendaciones) y reglas (obligaciones)
- Entender el Principio de Responsabilidad Única (SRP) como "una única razón para cambiar"
- Distinguir entre "hacer una única cosa" y "tener una única responsabilidad"
- Preparar el terreno para ejemplos prácticos del SRP

---

## El Propósito de SOLID

### Resolviendo Code Smells

> "Antes de todos los code smells y todos los problemas que anteriormente vimos, los principios SOLID buscan tratar de resolverlos de una manera en la cual nuestro código no solo resuelva la tarea por la cual estamos creando, sino que tenga la calidad esperada."

| Problema anterior | Cómo SOLID ayuda |
|-------------------|------------------|
| Alto acoplamiento | Principios OCP, DIP |
| Baja cohesión | Principio SRP, ISP |
| Código no testeable | Principio DIP, inyección de dependencias |
| Duplicación | SRP + organización de componentes |

### Organización de Componentes

> "Los principios SOLID nos indican cómo organizar nuestras funciones y estructuras de datos en componentes y cómo dichos componentes deben estar interconectados entre sí."

**Aplicabilidad:**

| Paradigma | Aplicación de SOLID |
|-----------|---------------------|
| **Programación Orientada a Objetos** | Clases, herencia, interfaces |
| **Módulos en JavaScript** | Archivos, funciones de primera clase |
| **Estructuras de datos** | Agrupación de información y métodos |

> "Normalmente esto está más enfocado a la parte de las clases, aunque muchos de estos principios pueden ser aplicables no solo al paradigma de POO, sino también a nuestros módulos, archivos o funciones."

---

## Principios vs Reglas (Reiteración)

### Diferencia Fundamental

> "Son principios, no son reglas. Una regla es algo que es de obligatorio cumplimiento. Si no lo haces de esta manera, algo no va a funcionar. Los principios están aquí porque son recomendaciones que pueden ayudarte a hacer mejor las cosas."

| Concepto | Definición | Consecuencia de no seguirlo |
|----------|------------|----------------------------|
| **Regla** | Obligatorio, incumplimiento = error | El sistema falla o no compila |
| **Principio** | Recomendación, incumplimiento = deuda técnica | El código funciona pero es más difícil de mantener |

> "No significa que si tú decides no seguir un principio, no va a funcionar. Esa es la principal diferencia."

---

## S — Single Responsibility Principle (SRP)

### Definición Fundamental

> "Nunca debería haber más de un motivo por el cual cambiar una clase. Una clase debe tener una única responsabilidad."

```typescript
// ❌ Violación SRP - Múltiples motivos para cambiar
class User {
    // Motivo 1: Cambios en la lógica del usuario
    name: string;
    email: string;
    
    // Motivo 2: Cambios en la persistencia (base de datos)
    saveToDatabase(): void { }
    
    // Motivo 3: Cambios en la comunicación (email)
    sendWelcomeEmail(): void { }
    
    // Motivo 4: Cambios en validaciones
    validateEmail(): boolean { }
    
    // Motivo 5: Cambios en reportes
    generateReport(): void { }
}

// ✅ SRP - Cada clase tiene UNA razón para cambiar
class User {
    constructor(public name: string, public email: string) {}
}

class UserRepository {
    save(user: User): void { }  // Solo persistencia
}

class EmailService {
    sendWelcomeEmail(user: User): void { }  // Solo emails
}

class UserValidator {
    validateEmail(email: string): boolean { }  // Solo validaciones
}

class UserReportGenerator {
    generate(user: User): void { }  // Solo reportes
}
```

### ¿Por qué es importante?

> "Tener más de una responsabilidad en nuestras clases o módulos hace que nuestro código sea difícil de leer, testear y de mantener. Hace que el código sea menos flexible, más rígido y, en definitiva, menos tolerante al cambio."

| Consecuencia de violar SRP | Explicación |
|---------------------------|-------------|
| **Difícil de leer** | La clase tiene demasiados métodos no relacionados |
| **Difícil de testear** | Probar una responsabilidad requiere mockear las otras |
| **Difícil de mantener** | Un cambio por un motivo afecta a otros no relacionados |
| **Menos flexible** | Reutilizar una responsabilidad arrastra las demás |
| **Menos tolerante al cambio** | Alto riesgo de efectos secundarios |

---

## Una Única Responsabilidad ≠ Una Única Tarea

### Aclaración Importante

> "Tener una única responsabilidad no es sinónimo de hacer una única cosa. Nuestras clases y módulos deben enfocarse en realizar una serie de procesos que estén estrechamente relacionados entre sí."

```typescript
// ❌ MALA INTERPRETACIÓN - Una sola tarea (demasiado granular)
class CalculateTotal {
    execute(items: Item[]): number { /* ... */ }
}

class CalculateTax {
    execute(subtotal: number): number { /* ... */ }
}

class ApplyDiscount {
    execute(total: number): number { /* ... */ }
}

// ✅ SRP BIEN APLICADO - Una responsabilidad: "Cálculo de precios"
// Todos los métodos están estrechamente relacionados
class PriceCalculator {
    calculateSubtotal(items: Item[]): number { /* ... */ }
    calculateTax(subtotal: number): number { /* ... */ }
    applyDiscount(total: number, discountCode: string): number { /* ... */ }
    getFinalPrice(items: Item[], discountCode: string): number {
        const subtotal = this.calculateSubtotal(items);
        const withTax = this.calculateTax(subtotal);
        return this.applyDiscount(withTax, discountCode);
    }
}
```

> "El Principio de Responsabilidad Única no va a crear clases con un solo método, sino en diseñar componentes que solo estén expuestos a una fuente de cambio."

### Ejemplo de "Fuente de Cambio"

```typescript
// Esta clase tiene UNA razón para cambiar:
// "Cuando las reglas de cálculo de precios cambien"
class PriceCalculator {
    // Todos los métodos están relacionados con cálculo de precios
    // Todos cambian por la misma razón
}

// Esta clase tiene OTRA razón para cambiar:
// "Cuando la estructura de la base de datos cambie"
class UserRepository {
    // Todos los métodos están relacionados con persistencia
    // Todos cambian por la misma razón
}

// Esta clase tiene OTRA razón para cambiar:
// "Cuando el formato de los emails cambie"
class EmailService {
    // Todos los métodos están relacionados con envío de emails
    // Todos cambian por la misma razón
}
```

---

## Cómo Identificar Violaciones de SRP

### Señales de Alerta

| Señal | Ejemplo | Por qué es problema |
|-------|---------|---------------------|
| **Nombre genérico** | `UserManager`, `DataProcessor` | La clase probablemente hace demasiado |
| **Múltiples imports no relacionados** | Importa `fs`, `http`, `email`, `db` | Dependencias diversas |
| **Métodos con diferentes propósitos** | `save()`, `send()`, `validate()`, `render()` | Responsabilidades mezcladas |
| **Cambios frecuentes por diferentes razones** | Un cambio en BD requiere modificar la clase | Un mismo cambio afecta lógica no relacionada |

### Preguntas para Evaluar SRP

| Pregunta | Si la respuesta es "sí" → Violación SRP |
|----------|------------------------------------------|
| ¿Esta clase tiene métodos que podrían vivir en clases separadas? | Sí |
| ¿Un cambio en la base de datos afectaría la lógica de email? | Sí |
| ¿Puedo describir el propósito de la clase con una sola frase? | No |
| ¿La clase tiene más de 3-4 métodos no relacionados? | Sí |

---

## Ejemplo Práctico (Vista Previa)

### Código que Viola SRP

```typescript
class OrderProcessor {
    constructor(private order: Order) {}
    
    // Responsabilidad 1: Validación
    validateOrder(): boolean {
        return this.order.items.length > 0 && this.order.total > 0;
    }
    
    // Responsabilidad 2: Cálculo de precios
    calculateTotal(): number {
        return this.order.items.reduce((sum, item) => sum + item.price, 0);
    }
    
    // Responsabilidad 3: Persistencia
    saveToDatabase(): void {
        database.save(this.order);
    }
    
    // Responsabilidad 4: Notificaciones
    sendConfirmationEmail(): void {
        emailService.send(this.order.customer.email, "Order confirmed");
    }
    
    // Responsabilidad 5: Logging
    logProcess(): void {
        logger.log(`Order ${this.order.id} processed`);
    }
}
```

### Código que Aplica SRP

```typescript
// Cada clase tiene UNA responsabilidad
class OrderValidator {
    validate(order: Order): boolean { }
}

class PriceCalculator {
    calculateTotal(order: Order): number { }
}

class OrderRepository {
    save(order: Order): void { }
}

class OrderNotifier {
    sendConfirmation(order: Order): void { }
}

class OrderLogger {
    logProcess(order: Order): void { }
}

// Orquestador (también tiene una responsabilidad: coordinar)
class OrderProcessor {
    constructor(
        private validator: OrderValidator,
        private calculator: PriceCalculator,
        private repository: OrderRepository,
        private notifier: OrderNotifier,
        private logger: OrderLogger
    ) {}
    
    process(order: Order): void {
        if (!this.validator.validate(order)) throw new Error("Invalid order");
        const total = this.calculator.calculateTotal(order);
        this.repository.save(order);
        this.notifier.sendConfirmation(order);
        this.logger.logProcess(order);
    }
}
```

---

## Lo que Viene

> "¿Qué les parece si hacemos un ejemplo para poner esto en práctica y que esto quede aún más claro? Eso será en el próximo video."

**Próximo ejercicio:**
- Código con violación de SRP
- Identificación de múltiples responsabilidades
- Refactorización aplicando SRP

---

## Frases Clave del Instructor

> "Los principios SOLID buscan resolver los code smells para que nuestro código tenga la calidad esperada."

> "SOLID nos indica cómo organizar funciones y estructuras de datos en componentes y cómo deben interconectarse."

> "Son principios, no reglas. Las reglas son obligatorias; los principios son recomendaciones."

> "Nunca debería haber más de un motivo por el cual cambiar una clase."

> "Tener más de una responsabilidad hace que el código sea difícil de leer, testear y mantener."

> "Una única responsabilidad no es sinónimo de hacer una única cosa. Es exponer la clase a una sola fuente de cambio."

---

## Resumen Rápido de la Sesión

| Aspecto                         | Detalle                                                   |
| ------------------------------- | --------------------------------------------------------- |
| **Propósito de SOLID**          | Resolver code smells, mejorar calidad del código          |
| **Aplicabilidad**               | Clases, módulos, funciones, estructuras de datos          |
| **Naturaleza**                  | Principios (recomendaciones), no reglas (obligaciones)    |
| **SRP definición**              | Una clase debe tener una única razón para cambiar         |
| **SRP NO es**                   | Hacer una única cosa (demasiado granular)                 |
| **SRP SÍ es**                   | Diseñar componentes expuestos a una sola fuente de cambio |
| **Consecuencias de violar SRP** | Código difícil de leer, testear, mantener, rígido         |
| **Señal de violación**          | Nombre genérico (`Manager`), métodos no relacionados      |
| **Próximo paso**                | Ejemplo práctico de SRP                                   |