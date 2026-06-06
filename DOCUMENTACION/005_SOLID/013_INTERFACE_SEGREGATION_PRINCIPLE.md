# Principio de Segregación de Interfaces (ISP) — Interface Segregation Principle

**Objetivos:**

- Comprender la definición del Principio de Segregación de Interfaces (ISP)
- Identificar por qué los clientes no deben depender de interfaces que no utilizan
- Reconocer el problema de las interfaces "gordas" o "contaminadas"
- Entender cómo los cambios en métodos no utilizados pueden afectar innecesariamente
- Diferenciar entre lenguajes de tipado fuerte (TypeScript, Java, C#) y débil (JavaScript)

---

## El Cuarto Principio SOLID: Interface Segregation (ISP)

> "Vamos con el cuarto principio, que es Interface Segregation o Segregación de Interfaces."

---

## Definición del Principio ISP

### La Regla Fundamental

> "Los clientes no deben estar obligados a depender de interfaces que no utilizan."

```typescript
// ❌ VIOLACIÓN DE ISP - Interfaz "gorda" que obliga a implementar métodos no necesarios
interface Worker {
    work(): void;
    eat(): void;
    sleep(): void;
}

// Esta clase necesita work(), pero también tiene que implementar eat() y sleep()
class Robot implements Worker {
    work(): void {
        console.log("Robot working...");
    }
    
    eat(): void {
        // ❌ Los robots no comen, pero me obligan a implementarlo
        throw new Error("Robots don't eat!");
    }
    
    sleep(): void {
        // ❌ Los robots no duermen, pero me obligan a implementarlo
        throw new Error("Robots don't sleep!");
    }
}
```

### ¿Por qué es un problema?

> "Si algún método cambia (por ejemplo, `eat()` o `sleep()`), la clase `Robot` se ve afectada a pesar de que no usa esos métodos para nada."

---

## Ejemplo Conceptual: La Persona que No Puede Volar

### El Problema Explicado con una Analogía

> "Si me obligan a implementar un método `fly()` (volar) como persona, pero yo no puedo volar, ¿para qué lo voy a tener? Si hay cambios en el método `fly()` o en la clase que trabaja con métodos de vuelo, yo me voy a ver afectado a pesar de que no lo uso para nada."

```typescript
// ❌ VIOLACIÓN DE ISP - Interfaz con métodos que no aplican a todas las implementaciones

interface LivingBeing {
    breathe(): void;
    walk(): void;
    fly(): void;
    swim(): void;
}

class Human implements LivingBeing {
    breathe(): void { console.log("Breathing..."); }
    walk(): void { console.log("Walking..."); }
    
    fly(): void {
        // ❌ Los humanos no vuelan, pero me obligan a implementarlo
        throw new Error("Humans can't fly!");
    }
    
    swim(): void {
        console.log("Swimming...");  // Algunos humanos sí nadan
    }
}

class Bird implements LivingBeing {
    breathe(): void { console.log("Breathing..."); }
    walk(): void { console.log("Walking..."); }
    fly(): void { console.log("Flying..."); }
    
    swim(): void {
        // ❌ Muchas aves no nadan
        throw new Error("This bird can't swim!");
    }
}

class Fish implements LivingBeing {
    breathe(): void { console.log("Breathing underwater..."); }
    
    walk(): void {
        // ❌ Los peces no caminan
        throw new Error("Fish can't walk!");
    }
    
    fly(): void {
        // ❌ Los peces no vuelan
        throw new Error("Fish can't fly!");
    }
    
    swim(): void { console.log("Swimming..."); }
}
```

---

## Solución: Segregar Interfaces

### Aplicando ISP

```typescript
// ✅ ISP APLICADO - Interfaces pequeñas y específicas

interface Workable {
    work(): void;
}

interface Eatable {
    eat(): void;
}

interface Sleepable {
    sleep(): void;
}

interface Flyable {
    fly(): void;
}

interface Swimmable {
    swim(): void;
}

interface Walkable {
    walk(): void;
}

interface Breathable {
    breathe(): void;
}

// Ahora las clases implementan SOLO lo que necesitan
class Robot implements Workable {
    work(): void {
        console.log("Robot working...");
    }
    // No necesita eat() ni sleep()
}

class Human implements Workable, Eatable, Sleepable, Walkable, Breathable, Swimmable {
    work(): void { console.log("Working..."); }
    eat(): void { console.log("Eating..."); }
    sleep(): void { console.log("Sleeping..."); }
    walk(): void { console.log("Walking..."); }
    breathe(): void { console.log("Breathing..."); }
    swim(): void { console.log("Swimming..."); }
    // No implementa fly() porque no vuela
}

class Bird implements Workable, Eatable, Sleepable, Flyable, Walkable, Breathable {
    work(): void { console.log("Building nest..."); }
    eat(): void { console.log("Eating seeds..."); }
    sleep(): void { console.log("Sleeping..."); }
    fly(): void { console.log("Flying..."); }
    walk(): void { console.log("Walking..."); }
    breathe(): void { console.log("Breathing..."); }
    // No implementa swim() porque no nada
}
```

---

## ISP en TypeScript vs JavaScript

### Consideraciones del Lenguaje

> "Esto en general no es algo que se pueda aplicar directamente en JavaScript porque es un lenguaje débilmente tipado. Esto se ve más aplicable en lenguajes de programación fuertemente tipados como C#, Java, y TypeScript."

| Lenguaje | Tipado | Aplicabilidad de ISP |
|----------|--------|---------------------|
| **TypeScript** | Fuerte (en tiempo de compilación) | ✅ Alta |
| **Java** | Fuerte | ✅ Alta |
| **C#** | Fuerte | ✅ Alta |
| **JavaScript** | Débil | ⚠️ Limitada (aunque con clases se puede) |

### En JavaScript Puro (sin TypeScript)

```javascript
// En JavaScript, no hay interfaces, pero el concepto aplica a las clases
// Una clase con métodos que no se usan sigue siendo un problema

class Robot {
    work() { console.log("Working..."); }
    eat() { throw new Error("Robots don't eat!"); }  // ← Método innecesario
    sleep() { throw new Error("Robots don't sleep!"); }  // ← Método innecesario
}
```

> "TypeScript es un superset de JavaScript, algunos no lo consideran un lenguaje de programación aparte, pero ustedes me entienden."

---

## Señales de Violación de ISP

| Señal | Descripción | Ejemplo |
|-------|-------------|---------|
| **Métodos que lanzan "Not implemented"** | La interfaz tiene métodos que no aplican | `throw new Error("Method not implemented")` |
| **Métodos vacíos** | Implementaciones que no hacen nada | `eat(): void { }` (vacío) |
| **Comentarios "TODO"** | Métimos que se dejaron pendientes | `// TODO: Implementar para esta clase` |
| **Interfaz con muchos métodos** | Más de 3-4 métodos no relacionados | 10+ métodos en una interfaz |

---

## Beneficios de Aplicar ISP

| Beneficio | Explicación |
|-----------|-------------|
| **Menos acoplamiento** | Las clases dependen solo de lo que necesitan |
| **Más cohesión** | Las interfaces tienen un propósito claro |
| **Cambios aislados** | Modificar `Flyable` no afecta a `Robot` |
| **Código más claro** | Las interfaces pequeñas son más fáciles de entender |
| **Mejor testabilidad** | Mocks más simples y específicos |

---

## Ejemplo Real: Sistema de Notificaciones

### Violación de ISP

```typescript
// ❌ Interfaz demasiado grande
interface NotificationService {
    sendEmail(email: string, subject: string, body: string): void;
    sendSMS(phone: string, message: string): void;
    sendPushNotification(deviceId: string, message: string): void;
    sendWhatsApp(phone: string, message: string): void;
}

class EmailOnlyService implements NotificationService {
    sendEmail(email: string, subject: string, body: string): void {
        console.log(`Sending email to ${email}`);
    }
    
    // ❌ Métodos que no necesita
    sendSMS(phone: string, message: string): void {
        throw new Error("SMS not supported");
    }
    
    sendPushNotification(deviceId: string, message: string): void {
        throw new Error("Push notification not supported");
    }
    
    sendWhatsApp(phone: string, message: string): void {
        throw new Error("WhatsApp not supported");
    }
}
```

### Aplicando ISP

```typescript
// ✅ ISP aplicado - Interfaces segregadas

interface EmailSender {
    sendEmail(email: string, subject: string, body: string): void;
}

interface SMSSender {
    sendSMS(phone: string, message: string): void;
}

interface PushSender {
    sendPushNotification(deviceId: string, message: string): void;
}

interface WhatsAppSender {
    sendWhatsApp(phone: string, message: string): void;
}

// Cada clase implementa solo lo que necesita
class EmailOnlyService implements EmailSender {
    sendEmail(email: string, subject: string, body: string): void {
        console.log(`Sending email to ${email}`);
    }
}

class FullNotificationService implements EmailSender, SMSSender, PushSender {
    sendEmail(email: string, subject: string, body: string): void {
        console.log(`Sending email to ${email}`);
    }
    
    sendSMS(phone: string, message: string): void {
        console.log(`Sending SMS to ${phone}`);
    }
    
    sendPushNotification(deviceId: string, message: string): void {
        console.log(`Sending push to ${deviceId}`);
    }
    // No implementa WhatsApp porque no lo necesita
}
```

---

## Lo que Viene

> "Creo que esto se puede explicar mejor con un ejemplo que vamos a ver en la próxima clase."

**Próximo ejercicio:**
- Ejemplo práctico de violación de ISP
- Refactorización aplicando segregación de interfaces
- Código TypeScript/JavaScript ejecutable

---

## Frases Clave del Instructor

> "Los clientes no deben estar obligados a depender de interfaces que no utilizan."

> "Si me obligan a implementar un método `fly()` como persona, pero yo no puedo volar, ¿para qué lo voy a tener?"

> "Si hay cambios en el método `fly()`, yo me voy a ver afectado a pesar de que no lo uso para nada."

> "Esto se ve más aplicable en lenguajes fuertemente tipados como C#, Java, y TypeScript."

> "Creo que esto se puede explicar mejor con un ejemplo."

---

## Resumen Rápido de la Sesión

| Aspecto          | Detalle                                                                  |
| ---------------- | ------------------------------------------------------------------------ |
| **Principio**    | Interface Segregation (ISP)                                              |
| **Definición**   | Clientes no deben depender de interfaces que no usan                     |
| **Problema**     | Interfaces "gordas" con métodos innecesarios                             |
| **Consecuencia** | Cambios en métodos no usados afectan a clases que no deberían            |
| **Analogía**     | Forzar a una persona a implementar `fly()`                               |
| **Lenguajes**    | Más aplicable en TypeScript, Java, C#                                    |
| **Solución**     | Interfaces pequeñas, específicas, segregadas                             |
| **Ejemplo**      | Separar `Workable`, `Eatable`, `Sleepable` en lugar de una sola `Worker` |
| **Próximo paso** | Ejemplo práctico de violación y corrección de ISP                        |