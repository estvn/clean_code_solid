# Principio de Inversión de Dependencias (DIP) — Dependency Inversion Principle

**Objetivos:**

- Comprender la definición formal del Principio de Inversión de Dependencias (DIP)
- Diferenciar entre módulos de alto nivel y bajo nivel
- Identificar dependencias ocultas como violaciones de DIP
- Aplicar inyección de dependencias para cumplir con DIP
- Comprender cómo DIP facilita el testing y la tolerancia al cambio

---

## El Último Principio SOLID: Dependency Inversion (DIP)

> "Es momento de hablar del último principio SOLID, que es Dependency Inversion o Inversión de Dependencias."

---

## Definición Formal (Complicada)

### Lo que dice la teoría

> "Los módulos de alto nivel no deben depender de los módulos de bajo nivel. Ambos deben depender de abstracciones. Las abstracciones no deben depender de concretiones. Los detalles deben depender de las abstracciones."

> "Dios santo, no entendí nada. Esto no me quedó absolutamente nada claro."

---

## Explicación en Palabras Simples

### Módulos de Alto Nivel vs Bajo Nivel

> "Los módulos de alto nivel no deben depender de los módulos de bajo nivel. Cuando se habla de esa manera, se refiere a que los componentes importantes (capa superior) no deben depender de los componentes menos importantes."

| Tipo de módulo | Descripción | Ejemplo |
|----------------|-------------|---------|
| **Alto nivel** | Reglas de negocio, lógica central de la aplicación | `OrderProcessor`, `UserService` |
| **Bajo nivel** | Infraestructura, persistencia, UI, APIs externas | `Database`, `HttpClient`, `EmailSender` |

> "Dicho en otras palabras: que el frontend sea quien dicte las reglas de negocio no tiene sentido absoluto."

### Ejemplo de Violación

```typescript
// ❌ VIOLACIÓN DE DIP - Módulo de alto nivel depende de módulo de bajo nivel

// Módulo de bajo nivel (infraestructura)
class MySQLDatabase {
    saveUser(user: User): void {
        console.log("Saving user to MySQL...");
    }
}

// Módulo de alto nivel (reglas de negocio)
class UserService {
    private database: MySQLDatabase;  // ← Dependencia concreta
    
    constructor() {
        this.database = new MySQLDatabase();  // ← Dependencia oculta
    }
    
    registerUser(user: User): void {
        // Lógica de negocio...
        this.database.saveUser(user);  // ← Alto nivel depende de bajo nivel
    }
}
```

---

## La Solución: Depender de Abstracciones

### Aplicando DIP

```typescript
// ✅ DIP APLICADO - Ambos dependen de abstracciones

// Abstracción (interfaz)
interface Database {
    saveUser(user: User): void;
}

// Módulo de bajo nivel (implementación concreta)
class MySQLDatabase implements Database {
    saveUser(user: User): void {
        console.log("Saving user to MySQL...");
    }
}

// Módulo de alto nivel (depende de la abstracción)
class UserService {
    // Dependencia inyectada (no oculta)
    constructor(private database: Database) {}
    
    registerUser(user: User): void {
        // Lógica de negocio...
        this.database.saveUser(user);
    }
}
```

> "Ambos deben depender de abstracciones. Las abstracciones no deben depender de concretiones, y los detalles deben depender de las abstracciones."

---

## Ejemplo Práctico: Cambio de Persistencia

### Escenario

> "Imaginemos que nuestra aplicación utiliza un sistema de persistencia basado en archivos de texto/JSON. Por motivos de rendimiento, tenemos que cambiarlo a MongoDB o PostgreSQL."

### Sin DIP (Violación)

```typescript
// ❌ SIN DIP - Cambiar la persistencia es un dolor de cabeza

class JSONFileDatabase {
    saveUser(user: User): void {
        console.log("Saving user to JSON file...");
    }
}

class UserService {
    private database: JSONFileDatabase;
    
    constructor() {
        this.database = new JSONFileDatabase();  // ← Dependencia oculta
    }
    
    registerUser(user: User): void {
        this.database.saveUser(user);
    }
}

// Para cambiar a MongoDB, HAY QUE MODIFICAR UserService
class UserService {
    private database: MongoDBDatabase;  // ← Cambio aquí
    
    constructor() {
        this.database = new MongoDBDatabase();  // ← Cambio aquí
    }
}
```

### Con DIP (Solución)

```typescript
// ✅ CON DIP - Cambiar persistencia es trivial

interface Database {
    saveUser(user: User): void;
}

class JSONFileDatabase implements Database {
    saveUser(user: User): void {
        console.log("Saving user to JSON file...");
    }
}

class MongoDBDatabase implements Database {
    saveUser(user: User): void {
        console.log("Saving user to MongoDB...");
    }
}

class UserService {
    constructor(private database: Database) {}  // ← Depende de abstracción
    
    registerUser(user: User): void {
        this.database.saveUser(user);
    }
}

// Cambiar de JSON a MongoDB:
// Solo cambiamos la instancia que pasamos al constructor
const database = new MongoDBDatabase();  // ← Único cambio
const userService = new UserService(database);
// UserService no necesita ninguna modificación
```

> "Cambiar a MongoDB debería ser una tarea relativamente sencilla. No deberíamos modificar muchos lugares, tal vez una o dos clases."

---

## Dependencias Ocultas vs Inyección de Dependencias

### El Problema de las Dependencias Ocultas

```typescript
// ❌ DEPENDENCIA OCULTA - Difícil de probar y mantener
class UserUseCase {
    private externalService: ExternalService;
    
    constructor() {
        // La dependencia se crea dentro del constructor
        this.externalService = new ExternalService();
    }
    
    doSomething(): void {
        this.externalService.execute();
    }
}
```

### La Solución: Inyección de Dependencias

```typescript
// ✅ INYECCIÓN DE DEPENDENCIAS - Dependencia explícita
class UserUseCase {
    // La dependencia se recibe como parámetro
    constructor(private externalService: ExternalService) {}
    
    doSomething(): void {
        this.externalService.execute();
    }
}
```

> "Al solo leer el código, ya sabemos que tenemos una dependencia. Caso que no sucedería si no tuviéramos definida esa inyección en el constructor."

---

## Beneficios de DIP + Inyección de Dependencias

| Beneficio | Explicación |
|-----------|-------------|
| **Tolerancia al cambio** | Cambiar implementaciones no afecta a los módulos de alto nivel |
| **Testabilidad** | Podemos inyectar mocks fácilmente |
| **Código más claro** | Las dependencias son explícitas, no ocultas |
| **Bajo acoplamiento** | Los módulos dependen de abstracciones, no de concretiones |
| **SRP reforzado** | La creación de dependencias se separa de su uso |

---

## Facilitando las Pruebas con DIP

### Sin DIP (Difícil de probar)

```typescript
// ❌ Sin inyección - Difícil de testear
class UserUseCase {
    private externalService: ExternalService;
    
    constructor() {
        this.externalService = new ExternalService();  // ← Creado internamente
    }
    
    doSomething(): void {
        this.externalService.execute();
    }
}

// Test: No podemos mockear ExternalService fácilmente
```

### Con DIP (Fácil de probar)

```typescript
// ✅ Con inyección - Fácil de testear
class UserUseCase {
    constructor(private externalService: ExternalService) {}
    
    doSomething(): void {
        this.externalService.execute();
    }
}

// Test: Podemos inyectar un mock
class MockExternalService {
    execute(): void {
        console.log("Mock execution");
    }
}

const mockService = new MockExternalService();
const useCase = new UserUseCase(mockService);  // ← Mock inyectado
useCase.doSomething();  // Prueba controlada
```

> "Este aislamiento nos permite realizar un testing mucho más fácil, en lugar de ver cómo hacemos un montón de mocks o espías."

---

## Resumen del Principio de Inversión de Dependencias

### La Regla de Oro

```typescript
// ❌ MAL: Módulo de alto nivel depende de módulo de bajo nivel
class HighLevelModule {
    private lowLevel = new LowLevelModule();
}

// ✅ BIEN: Ambos dependen de una abstracción
interface Abstraction {
    doSomething(): void;
}

class HighLevelModule {
    constructor(private abstraction: Abstraction) {}
}

class LowLevelModule implements Abstraction {
    doSomething(): void { }
}
```

### Aplicabilidad en JavaScript/TypeScript

> "Inclusive en JavaScript, que es un lenguaje débilmente tipado, todavía aquí se puede aplicar perfectamente. Aunque es más recomendable usar TypeScript para este tipo de principio."

---

## Lo que Viene

> "Les parece si hacemos un ejercicio con código, aunque esto queda bastante claro."

**Próximo ejercicio:**
- Ejemplo práctico de violación de DIP
- Refactorización aplicando inyección de dependencias
- Demostración de testabilidad mejorada

---

## Frases Clave del Instructor

> "Los módulos de alto nivel no deben depender de los módulos de bajo nivel. Ambos deben depender de abstracciones."

> "Los componentes importantes no deben depender de los componentes menos importantes."

> "Si el frontend dicta las reglas de negocio, no tiene sentido absoluto."

> "Cambiar a MongoDB debería ser una tarea relativamente sencilla."

> "Al solo leer el código, ya sabemos que tenemos una dependencia."

> "Este aislamiento nos permite realizar testing mucho más fácil."

---

## Resumen Rápido de la Sesión

| Aspecto                  | Detalle                                                           |
| ------------------------ | ----------------------------------------------------------------- |
| **Principio**            | Dependency Inversion (DIP)                                        |
| **Módulos alto nivel**   | Reglas de negocio, capa de dominio                                |
| **Módulos bajo nivel**   | Infraestructura, persistencia, UI, APIs                           |
| **Regla DIP**            | Ambos deben depender de abstracciones                             |
| **Violación típica**     | Dependencias ocultas (`new Dependencia()` dentro del constructor) |
| **Solución**             | Inyección de dependencias por constructor                         |
| **Beneficio principal**  | Tolerancia al cambio                                              |
| **Beneficio secundario** | Testing más fácil                                                 |
| **Aplicabilidad**        | JavaScript (mejor con TypeScript)                                 |
| **Relación con otros**   | DIP facilita SRP y LSP                                            |