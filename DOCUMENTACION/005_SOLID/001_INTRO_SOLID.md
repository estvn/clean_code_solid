# Introducción a los Principios SOLID

**Objetivos:**

- Comprender que SOLID son principios (recomendaciones), no reglas obligatorias
- Diferenciar entre reglas (incumplimiento = error) y principios (incumplimiento = deuda técnica)
- Reconocer que probablemente ya aplicas algunos principios sin saber sus nombres
- Identificar los cinco principios SOLID y su propósito fundamental
- Entender que la violación de principios debe ser la excepción, no la regla
- Preparar el terreno para ejercicios prácticos de cada principio

---

## Sección 5: Principios SOLID

> "Estamos entrando a la sección 5, que al fin es sobre los principios SOLID. Están aquí para ayudarnos a escribir un mejor código y evitar los code smells."

---

## Principios vs Reglas

### ¿Cuál es la diferencia?

> "Son principios y no reglas. ¿Qué significa eso? ¿Cuál es la diferencia?"

| Concepto | Definición | Consecuencia del incumplimiento |
|----------|------------|--------------------------------|
| **Regla** | Algo que debes cumplir obligatoriamente | Algo sale mal, se comete una infracción |
| **Principio** | Recomendación para escribir mejor código | El código podría mejorarse, se genera deuda técnica |

### La Excepción, no la Regla

> "Si ustedes irrespetan un principio, simplemente algo se podría haber hecho mejor. Puede ser que sea necesario irrespetar este principio, pero eso debería ser la excepción, no la regla."

```typescript
// Ejemplo de excepción válida para violar un principio
class MathUtils {
    // Podría violar algún principio por razones de rendimiento extremo
    static fastSqrt(value: number): number {
        // Implementación altamente optimizada, pero menos mantenible
        // Esto es la EXCEPCIÓN, no la regla
    }
}
```

> "Si ustedes están irrespetando los principios a cada rato, significa que su código no tiene la suficiente calidad y también están incrementando la deuda técnica."

---

## Ya Aplicas SOLID sin Saberlo

> "Posiblemente ustedes, muchas veces en su programación, en su software, en las aplicaciones que están creando, ya los están aplicando sin darse cuenta. Solo que ahora ustedes ya van a saber un nombre específico para cada uno de los principios."

**Ejemplo:**

```typescript
// Ya aplicas SRP sin saberlo
class UserValidator { }      // Solo valida
class UserRepository { }     // Solo guarda
class EmailService { }       // Solo envía emails

// ¡Ya estás aplicando el Principio de Responsabilidad Única!
```

---

## Los Cinco Principios SOLID

### Acrónimo y Significado

| Letra | Principio | Traducción |
|-------|-----------|------------|
| **S** | Single Responsibility Principle | Principio de Responsabilidad Única |
| **O** | Open/Closed Principle | Principio de Abierto/Cerrado |
| **L** | Liskov Substitution Principle | Principio de Sustitución de Liskov |
| **I** | Interface Segregation Principle | Principio de Segregación de Interfaces |
| **D** | Dependency Inversion Principle | Principio de Inversión de Dependencias |

---

### S — Single Responsibility Principle (SRP)

> "Principio de responsabilidad única."

**Idea fundamental:** Una clase debe tener una sola razón para cambiar.

```typescript
// ✅ SRP - Una responsabilidad
class UserRepository {
    save(user: User): void { }
}

// ❌ Violación SRP - Múltiples responsabilidades
class UserManager {
    save(user: User): void { }
    sendEmail(email: string): void { }
    generateReport(): void { }
}
```

---

### O — Open/Closed Principle (OCP)

> "Principio de Abierto/Cerrado. Deben de ser abiertos a la extensión, pero cerrados a la modificación."

**Idea fundamental:** Las entidades deben poder extenderse sin modificar su código fuente.

```typescript
// ✅ OCP - Abierto a extensión, cerrado a modificación
interface DiscountStrategy {
    apply(price: number): number;
}

class PercentageDiscount implements DiscountStrategy {
    constructor(private percentage: number) {}
    apply(price: number): number {
        return price * (1 - this.percentage / 100);
    }
}

class FixedDiscount implements DiscountStrategy {
    constructor(private amount: number) {}
    apply(price: number): number {
        return price - this.amount;
    }
}

// La clase PriceCalculator NO necesita modificarse cuando añadimos nuevos descuentos
class PriceCalculator {
    calculate(price: number, strategy: DiscountStrategy): number {
        return strategy.apply(price);
    }
}
```

---

### L — Liskov Substitution Principle (LSP)

> "Principio de Sustitución de Liskov. Suena raro, súper complicado."

**Idea fundamental:** Las clases derivadas deben poder sustituir a sus clases base sin alterar el funcionamiento del programa.

```typescript
// ✅ LSP - Puedes cambiar una implementación por otra sin problemas
interface Bird {
    move(): string;
}

class Sparrow implements Bird {
    move(): string { return "Flying"; }
}

class Penguin implements Bird {
    move(): string { return "Swimming"; }  // No vuela, pero sigue siendo un pájaro
}

function makeBirdMove(bird: Bird): string {
    return bird.move();  // Funciona con cualquier implementación de Bird
}

// ❌ Violación LSP - La subclase no puede sustituir a la base
class Bird {
    fly(): string { return "Flying"; }
}

class Penguin extends Bird {
    fly(): string { throw new Error("Penguins can't fly!"); }  // ❌ Rompe LSP
}
```

---

### I — Interface Segregation Principle (ISP)

> "Principio de Segregación de Interfaces."

**Idea fundamental:** Los clientes no deberían depender de interfaces que no utilizan.

```typescript
// ❌ Violación ISP - Interfaz "gorda"
interface Worker {
    work(): void;
    eat(): void;
    sleep(): void;
}

class Robot implements Worker {
    work(): void { }
    eat(): void { throw new Error("Robots don't eat!"); }  // ❌ Método forzado
    sleep(): void { throw new Error("Robots don't sleep!"); } // ❌ Método forzado
}

// ✅ ISP - Interfaces segregadas
interface Workable {
    work(): void;
}

interface Eatable {
    eat(): void;
}

interface Sleepable {
    sleep(): void;
}

class Human implements Workable, Eatable, Sleepable {
    work(): void { }
    eat(): void { }
    sleep(): void { }
}

class Robot implements Workable {
    work(): void { }
    // No necesita eat() ni sleep()
}
```

> "Si una clase hereda de otra y no necesita funciones o métodos que está heredando, eso es lo que tenemos que evitar."

---

### D — Dependency Inversion Principle (DIP)

> "Principio de Inversión de Dependencias."

**Idea fundamental:** Depender de abstracciones, no de implementaciones concretas.

```typescript
// ❌ Violación DIP - Dependencia concreta
class EmailService {
    send(email: string): void {
        console.log(`Sending email to ${email}`);
    }
}

class NotificationService {
    private emailService: EmailService;  // Dependencia concreta
    
    constructor() {
        this.emailService = new EmailService();  // Acoplamiento fuerte
    }
    
    notify(email: string): void {
        this.emailService.send(email);
    }
}

// ✅ DIP - Dependencia de abstracción
interface MessageSender {
    send(recipient: string): void;
}

class EmailService implements MessageSender {
    send(email: string): void {
        console.log(`Sending email to ${email}`);
    }
}

class SMSService implements MessageSender {
    send(phone: string): void {
        console.log(`Sending SMS to ${phone}`);
    }
}

class NotificationService {
    constructor(private sender: MessageSender) {}  // Dependencia de abstracción
    
    notify(recipient: string): void {
        this.sender.send(recipient);  // No le importa cómo se envía
    }
}
```

> "La inversión de dependencias se trata de evitar que tengamos código acoplado dentro de nuestras clases o funciones. Para lograr esto, aplicaremos el principio de **inyección de dependencias**."

---

## Lo que Viene

> "Todo esto sonará muy complicado especialmente porque no hay ninguna diapositiva, no hay código. No sé si les pasa como a mí, que aprendo mejor viendo código que viendo exposiciones. Eso es lo que vamos a hacer en esta sección."

**Estructura de la sección:**

| Para cada principio | Contenido |
|--------------------|-----------|
| Explicación teórica | Concepto y propósito |
| Ejercicio práctico | Código que viola el principio |
| Resolución | Código refactorizado aplicando el principio |
| Cómo detectar violaciones | Señales de que se está incumpliendo |

---

## Frases Clave del Instructor

> "Son principios y no reglas. Una regla es algo que debes cumplir; los principios son recomendaciones."

> "Si ustedes están irrespetando los principios a cada rato, significa que su código no tiene suficiente calidad y están incrementando la deuda técnica."

> "Posiblemente ustedes ya los están aplicando sin darse cuenta, solo que ahora van a saber el nombre específico para cada principio."

> "El de Liskov suena raro y súper complicado, pero con ejercicios queda mucho más claro."

> "Aprendo mejor viendo código que viendo exposiciones. Eso es lo que vamos a hacer."

---

## Resumen Rápido de la Sesión

| Aspecto              | Detalle                                           |
| -------------------- | ------------------------------------------------- |
| **Sección**          | 5 — Principios SOLID                              |
| **Propósito**        | Escribir mejor código, evitar code smells         |
| **Naturaleza**       | Principios (recomendaciones), no reglas           |
| **S**                | Single Responsibility (Responsabilidad Única)     |
| **O**                | Open/Closed (Abierto/Cerrado)                     |
| **L**                | Liskov Substitution (Sustitución de Liskov)       |
| **I**                | Interface Segregation (Segregación de Interfaces) |
| **D**                | Dependency Inversion (Inversión de Dependencias)  |
| **Violar principio** | Debe ser excepción, no regla                      |
| **Próximos videos**  | Ejercicios prácticos para cada principio          |