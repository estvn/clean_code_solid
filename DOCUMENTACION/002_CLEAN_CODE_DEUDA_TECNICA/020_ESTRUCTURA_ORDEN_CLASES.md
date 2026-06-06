# Estructura y Orden en Clases — Organización para Equipos

**Objetivos:**

- Comprender la importancia de que todo el equipo cree clases con la misma estructura
- Identificar el orden recomendado para propiedades y métodos en una clase
- Diferenciar entre propiedades estáticas, públicas y privadas
- Conocer el orden de constructores (estático, normal, privado)
- Organizar métodos por importancia y tipo (estáticos, privados, públicos)
- Aplicar consistencia en la estructura de clases en proyectos colaborativos

---

## La Frase que Inspira

> "El buen código parece estar escrito por alguien a quien le importa."

---

## ¿Por qué es importante la estructura consistente?

> "Cuando estamos trabajando con clases, es importantísimo que todo el equipo de trabajo cree las clases de la misma manera. No tiene nada de ciencia, es sentido común."

**Beneficios de una estructura consistente:**

| Beneficio | Explicación |
|-----------|-------------|
| **Predictibilidad** | Sabes dónde encontrar cada cosa en cualquier clase |
| **Onboarding rápido** | Nuevos miembros entienden el código más rápido |
| **Code reviews eficientes** | Menos tiempo discutiendo estilo |
| **Mantenibilidad** | Modificar una propiedad requiere menos búsqueda |
| **Autodocumentación** | La estructura misma comunica intenciones |

> "Si yo creo una clase de una manera, sería interesante que mis compañeros de trabajo también creen las clases de la misma manera, con la misma estructura, para que sepas dónde encontrar cada uno de sus elementos."

---

## Estructura Recomendada para Clases

### Orden Jerárquico

```
1. Propiedades
   ├── 1.1 Propiedades estáticas
   ├── 1.2 Propiedades públicas
   └── 1.3 Propiedades privadas

2. Constructores
   ├── 2.1 Constructor estático (método de fábrica)
   ├── 2.2 Constructor normal
   └── 2.3 Constructor privado

3. Métodos
   ├── 3.1 Métodos estáticos
   ├── 3.2 Métodos privados
   ├── 3.3 Métodos públicos (ordenados por importancia)
   └── 3.4 Getters y Setters
```

---

## 1. Propiedades

### Orden recomendado

| Orden | Tipo | Ejemplo |
|-------|------|---------|
| 1º | **Estáticas** | `static MAX_SIZE = 100;` |
| 2º | **Públicas** | `public name: string;` |
| 3º | **Privadas** | `private lastAccess: Date;` |

### Consideraciones por Lenguaje

> "Depende mucho del lenguaje y las buenas prácticas de ese lenguaje. Por ejemplo, en Dart para hacer una propiedad privada colocas un guion bajo (`_`). Hay que seguir las buenas prácticas y recomendaciones del lenguaje."

```typescript
// TypeScript - Convenciones
class Example {
    // 1. Propiedades estáticas
    static readonly VERSION = '1.0.0';
    static DEFAULT_ID = 0;
    
    // 2. Propiedades públicas
    public id: string;
    public name: string;
    
    // 3. Propiedades privadas
    private secretKey: string;
    private lastModified: Date;
}
```

---

## 2. Constructores

### Orden recomendado

| Orden | Tipo | Descripción |
|-------|------|-------------|
| 1º | **Constructor estático** | Método de fábrica que retorna nueva instancia |
| 2º | **Constructor normal** | Constructor estándar de la clase |
| 3º | **Constructor privado** | Para patrones como Singleton |

### Código de ejemplo

```typescript
class User {
    private static instance: User;
    
    // 1. Constructor estático (método de fábrica)
    static createEmpty(): User {
        return new User('', '');
    }
    
    static createDefault(): User {
        return new User('default', 'default@example.com');
    }
    
    // 2. Constructor normal
    constructor(
        public name: string,
        public email: string
    ) {}
    
    // 3. Constructor privado (Singleton)
    private constructor(id: string) {
        this.id = id;
    }
    
    static getInstance(): User {
        if (!User.instance) {
            User.instance = new User('singleton-id');
        }
        return User.instance;
    }
}
```

> "Esto de constructores estáticos tal vez no es un concepto del cual muchos estén familiarizados en JavaScript, pero es totalmente válido. Se considera un método estático que retorna una nueva instancia de nuestra clase."

---

## 3. Métodos

### Orden recomendado

| Orden | Tipo | Ejemplo |
|-------|------|---------|
| 1º | **Métodos estáticos** | `static validateEmail(email: string)` |
| 2º | **Métodos privados** | `private calculateHash()` |
| 3º | **Métodos públicos** | `save()`, `update()`, `delete()` |
| 4º | **Getters y Setters** | `get fullName()`, `set fullName(value)` |

### Orden dentro de métodos públicos

> "Los métodos públicos se ordenan de mayor a menor importancia. Esto queda bastante abierto a las costumbres, prácticas y discusiones que tengan en su equipo."

**Opciones comunes:**

| Opción | Descripción |
|--------|-------------|
| **Por importancia** | Métodos principales primero (ej: `save`, `find`) |
| **Alfabético** | Fácil de buscar, sin discusiones |
| **Por responsabilidad** | Agrupar por funcionalidad (CRUD, validación, etc.) |

### Ejemplo completo

```typescript
class UserService {
    // ============================================
    // PROPIEDADES
    // ============================================
    static readonly MAX_USERS = 1000;
    
    public apiUrl: string;
    public timeout: number;
    
    private cache: Map<string, User>;
    private logger: Logger;
    
    // ============================================
    // CONSTRUCTORES
    // ============================================
    static createDefault(): UserService {
        return new UserService('https://api.example.com', 5000);
    }
    
    constructor(apiUrl: string, timeout: number) {
        this.apiUrl = apiUrl;
        this.timeout = timeout;
        this.cache = new Map();
    }
    
    // ============================================
    // MÉTODOS ESTÁTICOS
    // ============================================
    static validateEmail(email: string): boolean {
        return email.includes('@');
    }
    
    // ============================================
    // MÉTODOS PRIVADOS
    // ============================================
    private log(message: string): void {
        this.logger.log(message);
    }
    
    private getFromCache(id: string): User | undefined {
        return this.cache.get(id);
    }
    
    // ============================================
    // MÉTODOS PÚBLICOS (ordenados por importancia)
    // ============================================
    async getUser(id: string): Promise<User> {
        const cached = this.getFromCache(id);
        if (cached) return cached;
        // ... fetch from API
    }
    
    async saveUser(user: User): Promise<void> {
        this.log(`Saving user ${user.id}`);
        // ... save logic
    }
    
    async deleteUser(id: string): Promise<void> {
        // ... delete logic
    }
    
    // ============================================
    // GETTERS Y SETTERS
    // ============================================
    get isConnected(): boolean {
        return this.cache.size > 0;
    }
    
    set maxUsers(limit: number) {
        if (limit > UserService.MAX_USERS) {
            throw new Error('Limit exceeds maximum');
        }
    }
}
```

---

## Plantilla de Clase (TypeScript)

```typescript
/**
 * [Nombre de la Clase]
 * [Breve descripción de su propósito]
 */
class ClassName {
    // ============================================
    // PROPIEDADES ESTÁTICAS
    // ============================================
    static readonly CONFIG: Config = {};
    static DEFAULT_VALUE = 0;
    
    // ============================================
    // PROPIEDADES PÚBLICAS
    // ============================================
    public id: string;
    public name: string;
    
    // ============================================
    // PROPIEDADES PRIVADAS
    // ============================================
    private internalState: State;
    private dependencies: Dependencies[];
    
    // ============================================
    // CONSTRUCTORES
    // ============================================
    static createDefault(): ClassName {
        return new ClassName('default', 0);
    }
    
    constructor(id: string, value: number) {
        this.id = id;
        this.internalState = new State(value);
    }
    
    // ============================================
    // MÉTODOS ESTÁTICOS
    // ============================================
    static validateInput(input: any): boolean {
        // ...
    }
    
    // ============================================
    // MÉTODOS PRIVADOS
    // ============================================
    private updateInternalState(): void {
        // ...
    }
    
    // ============================================
    // MÉTODOS PÚBLICOS
    // ============================================
    public process(): Result {
        // ...
    }
    
    public reset(): void {
        // ...
    }
    
    // ============================================
    // GETTERS / SETTERS
    // ============================================
    get currentValue(): number {
        return this.internalState.value;
    }
    
    set currentValue(value: number) {
        this.internalState.value = value;
    }
}
```

---

## La Excepción de JavaScript

> "JavaScript es una rara excepción en la cual se prioriza trabajar más con funciones que con clases. Pero las clases también existen y son bastante utilizadas."

**Contexto importante:**

| Lenguaje | Paradigma predominante | Uso de clases |
|----------|----------------------|---------------|
| Java/C# | POO puro | Esencial |
| Python | Multiparadigma | Común |
| JavaScript | Funcional + POO | Opcional, pero común en frameworks |
| TypeScript | POO + Tipado | Muy común |

> "Estamos tratando de hacer énfasis en un ámbito estandarizado de varios lenguajes de programación. JavaScript es una de las pocas excepciones donde se prioriza trabajar más con funciones, pero bueno, eso es otro tema."

---

## Buenas Prácticas por Lenguaje

### TypeScript / JavaScript

```typescript
// Privadas con #
class Example {
    #privateField = 'secret';
    
    getPrivateField(): string {
        return this.#privateField;
    }
}

// Privadas con private (TypeScript, solo en tiempo de compilación)
class ExampleTs {
    private privateField = 'secret';
}
```

### Java

```java
public class Example {
    // Constantes primero
    public static final int MAX_SIZE = 100;
    
    // Propiedades privadas
    private String name;
    private int value;
    
    // Constructor
    public Example(String name, int value) {
        this.name = name;
        this.value = value;
    }
    
    // Métodos públicos
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
}
```

### Python

```python
class Example:
    # Constantes de clase (por convención mayúsculas)
    MAX_SIZE = 100
    
    def __init__(self, name: str, value: int):
        # Propiedades públicas (por convención)
        self.name = name
        # Propiedades privadas (con _)
        self._value = value
    
    def get_value(self) -> int:
        return self._value
```

---

## Frases Clave del Instructor

> "El buen código parece estar escrito por alguien a quien le importa."

> "Es importantísimo que todo el equipo de trabajo cree las clases de la misma manera. No tiene nada de ciencia, es sentido común."

> "Si yo creo una clase de una manera, mis compañeros también deben crearla de la misma manera, con la misma estructura."

> "El orden de métodos públicos puede ser por importancia o alfabético. Eso queda abierto a las costumbres y discusiones de tu equipo."

---

## Resumen Rápido de la Sesión

| Aspecto                | Detalle                                    |
| ---------------------- | ------------------------------------------ |
| **Propiedades - 1º**   | Estáticas                                  |
| **Propiedades - 2º**   | Públicas                                   |
| **Propiedades - 3º**   | Privadas                                   |
| **Constructores - 1º** | Constructor estático (método de fábrica)   |
| **Constructores - 2º** | Constructor normal                         |
| **Constructores - 3º** | Constructor privado                        |
| **Métodos - 1º**       | Estáticos                                  |
| **Métodos - 2º**       | Privados                                   |
| **Métodos - 3º**       | Públicos (por importancia o alfabético)    |
| **Métodos - 4º**       | Getters y Setters                          |
| **Caso especial**      | JavaScript prioriza funciones sobre clases |
| **Objetivo principal** | Consistencia en el equipo de desarrollo    |