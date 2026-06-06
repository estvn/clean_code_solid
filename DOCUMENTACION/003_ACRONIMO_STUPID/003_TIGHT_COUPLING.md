# Tight Coupling (Alto Acoplamiento) y Baja Cohesión — Conceptos Fundamentales

**Objetivos:**

- Comprender la diferencia entre acoplamiento y cohesión en el diseño de software
- Identificar las desventajas del alto acoplamiento (efecto dominó, dificultad de pruebas, baja reusabilidad)
- Reconocer las características de una buena cohesión (clases enfocadas en un propósito único)
- Visualizar la diferencia entre bajo acoplamiento + alta cohesión vs alto acoplamiento + baja cohesión
- Entender por qué el diseño ideal es "bajo acoplamiento, alta cohesión"
- Preparar el terreno para ejemplos prácticos con código

---

## Introducción al Segundo Code Smell

> "Es momento de hablar sobre el segundo code smell que es el alto acoplamiento y una pésima cohesión o baja cohesión."

---

## Lo Ideal vs Lo que Queremos Evitar

### La Fórmula del Buen Diseño

> "Lo ideal que vamos a buscar en cualquier desarrollo de software es que tengamos un **bajo acoplamiento** y una **buena cohesión**."

| Concepto | Lo que QUEREMOS | Lo que NO queremos |
|----------|-----------------|-------------------|
| **Acoplamiento** | Bajo (pocas dependencias) | Alto (muchas dependencias) |
| **Cohesión** | Alta (propósito único y claro) | Baja (múltiples responsabilidades) |

---

## Visualización: Cubos que Representan Clases

### Alto Acoplamiento + Baja Cohesión (MALO)

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│    ┌───┐    ┌───┐    ┌───┐    ┌───┐    ┌───┐              │
│    │ A │◄──►│ B │◄──►│ C │◄──►│ D │◄──►│ E │              │
│    └───┘    └───┘    └───┘    └───┘    └───┘              │
│       ↖       ↑       ↖       ↑       ↗                     │
│        └─────┘ └───────┘ └───────┘                         │
│                                                             │
│   Cada clase depende de muchas otras                        │
│   Las flechas representan dependencias                      │
└─────────────────────────────────────────────────────────────┘
```

### Bajo Acoplamiento + Alta Cohesión (BUENO)

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│    ┌───┐         ┌───┐         ┌───┐                      │
│    │ A │         │ B │         │ C │                      │
│    └─┬─┘         └─┬─┘         └─┬─┘                      │
│      │             │             │                         │
│      ▼             ▼             ▼                         │
│   ┌─────┐       ┌─────┐       ┌─────┐                      │
│   │ Int │       │ Int │       │ Int │                      │
│   └─────┘       └─────┘       └─────┘                      │
│                                                             │
│   Cada clase es independiente                               │
│   Se comunican a través de interfaces bien definidas       │
└─────────────────────────────────────────────────────────────┘
```

---

## Cohesión: ¿Qué tan Enfocada está una Clase?

### Definición

> "La cohesión se refiere a lo que hace la clase o el módulo. Es lo que puede hacer, es lo que hace ese módulo propiamente."

### Baja Cohesión (MALO)

> "Baja cohesión significa que la clase realiza una gran cantidad de acciones, es amplia, no se enfoca en lo que debe hacer."

```typescript
// ❌ BAJA COHESIÓN - Esta clase hace de todo
class User {
    // Lo que debería hacer: manejar usuario
    name: string;
    email: string;
    
    // ¿Qué hace esto aquí?
    calculateTax(amount: number): number {
        return amount * 0.21;
    }
    
    // ¿Y esto?
    sendEmail(subject: string, body: string): void {
        // Enviar email...
    }
    
    // ¿Esto también?
    saveToDatabase(): void {
        // Guardar en BD...
    }
    
    // ¿Validación de tarjeta de crédito?
    validateCreditCard(cardNumber: string): boolean {
        return cardNumber.length === 16;
    }
}
```

### Alta Cohesión (BUENO)

> "Alta cohesión significa que la clase se enfoca en lo que debería estar haciendo. Solo los métodos relacionados con la intención de la clase."

```typescript
// ✅ ALTA COHESIÓN - Cada clase tiene un propósito claro

class User {
    constructor(
        public name: string,
        public email: string
    ) {}
}

class TaxCalculator {
    calculate(amount: number): number {
        return amount * 0.21;
    }
}

class EmailService {
    send(to: string, subject: string, body: string): void {
        // Enviar email...
    }
}

class UserRepository {
    save(user: User): void {
        // Guardar en BD...
    }
}

class CreditCardValidator {
    validate(cardNumber: string): boolean {
        return cardNumber.length === 16;
    }
}
```

---

## Acoplamiento: ¿Qué tan Dependientes son las Clases?

### Definición

> "El acoplamiento se refiere a cuán relacionadas o dependientes son dos clases o módulos entre sí."

### Alto Acoplamiento (MALO)

> "Alto acoplamiento significa que un cambio en un módulo genera un efecto dominó, afectando muchos otros módulos."

```typescript
// ❌ ALTO ACOPLAMIENTO - La clase A depende directamente de implementaciones concretas

class MySQLDatabase {
    saveUser(user: User): void {
        console.log('Guardando en MySQL:', user);
    }
}

class UserService {
    private db: MySQLDatabase;  // Dependencia concreta
    
    constructor() {
        this.db = new MySQLDatabase();  // Instanciación directa
    }
    
    saveUser(user: User): void {
        // Si queremos cambiar a PostgreSQL, ¡hay que modificar UserService!
        this.db.saveUser(user);
    }
}

class ReportGenerator {
    private db: MySQLDatabase;  // Otra clase con la misma dependencia
    
    constructor() {
        this.db = new MySQLDatabase();
    }
    
    generateReport(): void {
        // Mismo problema
        this.db.saveUser(...);
    }
}
```

### Bajo Acoplamiento (BUENO)

> "Bajo acoplamiento significa que cambiar algo importante en una clase no debería de afectar a otra clase."

```typescript
// ✅ BAJO ACOPLAMIENTO - Dependencia de abstracciones, no de implementaciones

interface Database {
    saveUser(user: User): void;
}

class MySQLDatabase implements Database {
    saveUser(user: User): void {
        console.log('Guardando en MySQL:', user);
    }
}

class PostgreSQLDatabase implements Database {
    saveUser(user: User): void {
        console.log('Guardando en PostgreSQL:', user);
    }
}

class UserService {
    constructor(private db: Database) {}  // Dependencia de abstracción
    
    saveUser(user: User): void {
        this.db.saveUser(user);  // No importa qué DB sea
    }
}

// Uso: podemos cambiar la implementación fácilmente
const mySQL = new MySQLDatabase();
const userService = new UserService(mySQL);

// O cambiarlo sin modificar UserService
const postgres = new PostgreSQLDatabase();
const anotherService = new UserService(postgres);
```

---

## Desventajas del Alto Acoplamiento

> "Las desventajas que podríamos tener con un alto acoplamiento son:"

| Desventaja | Explicación |
|------------|-------------|
| **Efecto dominó** | Un cambio en un módulo afecta a muchos otros |
| **Ensamblaje complejo** | Requiere más esfuerzo por las múltiples dependencias |
| **Difícil de reutilizar** | Un módulo arrastra todas sus dependencias |
| **Difícil de probar** | Probar un módulo requiere incluir todos sus submódulos |

---

## Soluciones al Alto Acoplamiento

### Identificando Acoplamiento

> "Un módulo A está acoplado a B si:"

| Situación | Nivel de acoplamiento |
|-----------|----------------------|
| A tiene un atributo que se refiere a B | Acoplamiento |
| A llama servicios de un objeto B | Acoplamiento |
| A tiene un método que hace referencia a B (retorno o parámetro) | Acoplamiento |
| A es subclase de B o implementa B | Acoplamiento |

### Lo que Buscamos

> "Lo que queremos diseñar es que nuestros componentes sean **autocontenidos**, **autosuficientes** e **independientes** con un objetivo y propósito bien definido."

**Características del buen diseño:**

| Característica | Significado |
|----------------|-------------|
| **Autocontenido** | No necesita conocimiento de otros componentes para entenderse |
| **Autosuficiente** | Puede funcionar de manera independiente |
| **Independiente** | Los cambios externos no lo afectan directamente |
| **Propósito bien definido** | Su nombre explica claramente qué hace |

---

## Resumen Visual

### Comparativa

| Aspecto | MALO (Alto Acoplamiento + Baja Cohesión) | BUENO (Bajo Acoplamiento + Alta Cohesión) |
|---------|------------------------------------------|--------------------------------------------|
| **Cambios** | Afectan todo el sistema | Cambios locales, aislados |
| **Pruebas** | Difíciles (múltiples dependencias) | Fáciles (módulos aislados) |
| **Reutilización** | Difícil (arrastra dependencias) | Fácil (módulos independientes) |
| **Mantenimiento** | Costoso y riesgoso | Económico y seguro |
| **Legibilidad** | Baja (múltiples responsabilidades) | Alta (propósito único y claro) |

> "Un buen diseño de software tiene una **alta cohesión** y un **bajo acoplamiento**."

---

## Lo que Viene

> "Les parece si hacemos un ejemplo para que esto quede aún más claro pero con código. Eso es en la próxima clase."

**Ejemplo práctico que veremos:**
- Código con alto acoplamiento y baja cohesión
- Refactorización paso a paso
- Aplicación de principios para lograr bajo acoplamiento y alta cohesión

---

## Frases Clave del Instructor

> "Lo ideal que vamos a buscar es un bajo acoplamiento y una buena cohesión."

> "Baja cohesión significa que la clase realiza una gran cantidad de acciones, no se enfoca en lo que debe hacer."

> "Alta cohesión significa que la clase se enfoca en lo que debería estar haciendo."

> "Alto acoplamiento: un cambio en un módulo genera un efecto dominó."

> "Un buen diseño de software tiene una alta cohesión y un bajo acoplamiento."

---

## Resumen Rápido de la Sesión

| Aspecto | Detalle |
|---------|---------|
| **Segundo code smell** | Tight Coupling (Alto acoplamiento) + Baja cohesión |
| **Acoplamiento** | Qué tan dependientes son dos clases/módulos |
| **Cohesión** | Qué tan enfocada está una clase en su propósito |
| **Lo ideal** | Bajo acoplamiento + Alta cohesión |
| **Alto acoplamiento causa** | Efecto dominó, difícil pruebas, baja reusabilidad |
| **Baja cohesión causa** | Clases con múltiples responsabilidades |
| **Solución** | Autocontenido, autosuficiente, independiente |
| **Próximo paso** | Ejemplo práctico con código |