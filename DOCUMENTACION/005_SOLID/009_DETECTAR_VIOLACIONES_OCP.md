# Cómo Detectar Violaciones del Principio Abierto/Cerrado (OCP)

**Objetivos:**

- Identificar la relación entre OCP y SRP (Responsabilidad Única)
- Reconocer cuándo los cambios frecuentes en una clase indican violación de OCP
- Detectar violaciones cuando una clase afecta múltiples capas de la aplicación
- Diferenciar entre optimización de rendimiento y claridad del código
- Aplicar el criterio de legibilidad sobre optimización prematura

---

## Relación entre OCP y SRP

> "El principio de Open/Closed está estrechamente relacionado con el Principio de Responsabilidad Única."

### ¿Por qué están relacionados?

| Principio | Relación |
|-----------|----------|
| **SRP** | Una clase tiene una sola razón para cambiar |
| **OCP** | Una clase debe estar cerrada a modificaciones |
| **Conexión** | Si una clase tiene una sola responsabilidad, hay menos razones para modificarla |

```typescript
// ❌ Violación de SRP y OCP
class UserManager {
    // Responsabilidad 1: Validación
    validateUser(user: User): boolean { }
    
    // Responsabilidad 2: Persistencia
    saveToDatabase(user: User): void { }
    
    // Responsabilidad 3: Notificaciones
    sendEmail(user: User): void { }
    
    // Responsabilidad 4: Reportes
    generateReport(user: User): void { }
}

// Cada nuevo requisito (cambiar email, modificar BD, nuevo reporte)
// implica MODIFICAR esta clase → Violación de OCP
```

```typescript
// ✅ SRP + OCP aplicados
class UserValidator { }
class UserRepository { }
class EmailService { }
class ReportGenerator { }

// Cada nueva funcionalidad requiere CREAR nuevas clases (extensión)
// No modificar las existentes → OCP cumplido
```

---

## Señales de Violación de OCP

### 1. Cambios Constantes en la Misma Clase

> "Cuando un nuevo requerimiento implica tener que abrir una clase, hacer modificaciones a los métodos, funciones o módulos, y así constantemente. En ese punto tenemos que darnos cuenta: 'esto no está bien'."

```typescript
// ❌ SEÑAL DE ALERTA - Cambios frecuentes en la misma clase

// Requerimiento #1: Soporte para descuento del 10%
class PriceCalculator {
    calculate(price: number, customerType: string): number {
        if (customerType === "premium") {
            return price * 0.9;  // ← Se modificó
        }
        return price;
    }
}

// Requerimiento #2: Soporte para descuento del 20% (VIP)
class PriceCalculator {
    calculate(price: number, customerType: string): number {
        if (customerType === "premium") {
            return price * 0.9;
        } else if (customerType === "vip") {  // ← Se modificó otra vez
            return price * 0.8;
        }
        return price;
    }
}

// Requerimiento #3: Soporte para empleados (15% descuento)
class PriceCalculator {
    calculate(price: number, customerType: string): number {
        if (customerType === "premium") {
            return price * 0.9;
        } else if (customerType === "vip") {
            return price * 0.8;
        } else if (customerType === "employee") {  // ← Se modificó otra vez
            return price * 0.85;
        }
        return price;
    }
}

// ¡CADA NUEVO REQUERIMIENTO REQUIERE MODIFICAR LA CLASE!
```

**Solución aplicando OCP:**

```typescript
// ✅ OCP - Abierto a extensión, cerrado a modificación
interface DiscountStrategy {
    apply(price: number): number;
}

class PremiumDiscount implements DiscountStrategy {
    apply(price: number): number { return price * 0.9; }
}

class VipDiscount implements DiscountStrategy {
    apply(price: number): number { return price * 0.8; }
}

class EmployeeDiscount implements DiscountStrategy {
    apply(price: number): number { return price * 0.85; }
}

class PriceCalculator {
    calculate(price: number, strategy: DiscountStrategy): number {
        return strategy.apply(price);  // ← No se modifica nunca
    }
}

// Nuevo requerimiento: solo CREAR nueva clase, no modificar
class SeasonalDiscount implements DiscountStrategy {
    apply(price: number): number { return price * 0.75; }
}
```

### 2. Clase que Afecta Múltiples Capas

> "Cuando una clase o módulo afecta muchas capas (capa de presentación, capa de almacenamiento, etc.), es decir, tiene demasiadas interacciones con diferentes partes de la aplicación."

```typescript
// ❌ SEÑAL DE ALERTA - La clase toca múltiples capas
class OrderProcessor {
    process(order: Order): void {
        // Capa de UI
        this.showLoadingSpinner();
        
        // Capa de Validación
        if (!order.isValid()) {
            this.showError("Invalid order");
            return;
        }
        
        // Capa de Negocio
        const total = this.calculateTotal(order);
        
        // Capa de Persistencia
        this.saveToDatabase(order);
        
        // Capa de Notificación
        this.sendEmail(order.customer.email, "Order processed");
        
        // Capa de UI (otra vez)
        this.showSuccessMessage();
    }
    
    private showLoadingSpinner() { /* UI */ }
    private showError(msg: string) { /* UI */ }
    private showSuccessMessage() { /* UI */ }
    private calculateTotal(order: Order) { /* Negocio */ }
    private saveToDatabase(order: Order) { /* Persistencia */ }
    private sendEmail(email: string, msg: string) { /* Notificación */ }
}
```

**Solución aplicando SRP + OCP:**

```typescript
// ✅ Separación por capas
class OrderUI {
    showLoadingSpinner() { }
    showError(msg: string) { }
    showSuccessMessage() { }
}

class OrderValidator {
    isValid(order: Order): boolean { }
}

class OrderCalculator {
    calculateTotal(order: Order): number { }
}

class OrderRepository {
    save(order: Order): void { }
}

class OrderNotifier {
    sendEmail(email: string, msg: string): void { }
}

class OrderProcessor {
    constructor(
        private ui: OrderUI,
        private validator: OrderValidator,
        private calculator: OrderCalculator,
        private repository: OrderRepository,
        private notifier: OrderNotifier
    ) {}
    
    async process(order: Order): Promise<void> {
        this.ui.showLoadingSpinner();
        
        if (!this.validator.isValid(order)) {
            this.ui.showError("Invalid order");
            return;
        }
        
        const total = this.calculator.calculateTotal(order);
        await this.repository.save(order);
        await this.notifier.sendEmail(order.customer.email, "Order processed");
        
        this.ui.showSuccessMessage();
    }
}
```

---

## Resumen de Señales de Violación de OCP

| Señal | Qué observar | Por qué viola OCP |
|-------|--------------|-------------------|
| **Cambios frecuentes** | Cada nuevo requerimiento modifica la misma clase | La clase no está cerrada a modificación |
| **Múltiples capas** | La clase interactúa con UI, BD, email, etc. | Tiene múltiples responsabilidades (SRP) |
| **Cadena de if/else** | Nuevos casos requieren nuevos `if` | No es extensible sin modificar |
| **Modificaciones en cascada** | Cambiar A requiere cambiar B, C, D | Alto acoplamiento |

---

## Legibilidad vs Optimización

### El Dilema

> "Cuando tengan una duda entre optimizar el código para ganarse unas cuantas milésimas de segundo o hacer un código que sea más fácil de leer para otras personas, opten por escribir un mejor código que sea fácil de leer."

```typescript
// ❌ Optimización prematura (difícil de leer)
const r = a => a.reduce((s,i)=>s+i.p,0);

// ✅ Legible (fácil de entender)
function calculateTotalPrice(items: Item[]): number {
    return items.reduce((sum, item) => sum + item.price, 0);
}
```

### La Diferencia es Mínima

| Enfoque | Ventaja | Desventaja |
|---------|---------|------------|
| **Optimizado** | Microsegundos más rápido | Difícil de leer, mantener y depurar |
| **Legible** | Fácil de entender y modificar | Microsegundos más lento (imperceptible) |

> "Si ustedes pueden escribir una función en una sola línea, pero es muy difícil de leer y están ganando muy poco o casi nada, opten por hacer funciones y código que sea más fácil de leer."

### La Prioridad en el Mundo Real

| Prioridad | Explicación |
|-----------|-------------|
| 1º **Legibilidad** | El código se lee muchas más veces de las que se escribe |
| 2º **Mantenibilidad** | El costo de mantenimiento supera el costo inicial |
| 3º **Rendimiento** | Solo optimizar cuando sea necesario (medido, no asumido) |

> "Usualmente, la diferencia es mínima entre estos dos puntos. Opten por escribir un mejor código que sea fácil de leer para otras personas."

---

## Frases Clave del Instructor

> "El principio de Open/Closed está estrechamente relacionado con el Principio de Responsabilidad Única."

> "Cuando un nuevo requerimiento implica tener que abrir una clase constantemente, en ese punto tenemos que darnos cuenta: 'esto no está bien'."

> "Cuando una clase afecta muchas capas (presentación, almacenamiento), usualmente significa que tiene demasiadas responsabilidades."

> "Los principios no son reglas, son sugerencias para escribir código de mejor calidad."

> "Opten por escribir un mejor código que sea fácil de leer para otras personas."

> "Si pueden escribir una función en una sola línea pero es muy difícil de leer, opten por hacer código más fácil de leer."

---

## Resumen Rápido de la Sesión

| Aspecto                         | Detalle                                                                        |
| ------------------------------- | ------------------------------------------------------------------------------ |
| **Relación OCP-SRP**            | Clases con una sola responsabilidad son más fáciles de cerrar a modificaciones |
| **Señal #1**                    | Cambios frecuentes en la misma clase ante nuevos requerimientos                |
| **Señal #2**                    | Clase que afecta múltiples capas (UI, BD, email)                               |
| **Solución**                    | Separar responsabilidades, usar estrategias/abstracciones                      |
| **Legibilidad vs Optimización** | Priorizar legibilidad sobre microoptimizaciones                                |
| **Regla de oro**                | El código se lee muchas más veces de las que se escribe                        |
| **Naturaleza**                  | Principios = sugerencias, no reglas obligatorias                               |
| **Próximo principio**           | Liskov Substitution (LSP)                                                      |