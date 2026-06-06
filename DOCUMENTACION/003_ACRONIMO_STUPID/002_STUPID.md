# STUPID — El Acrónimo de Antipatrones que Debes Evitar

**Objetivos:**

- Comprender el significado del acrónimo STUPID y cada uno de sus componentes
- Identificar el Singleton como un code smell a pesar de su uso extendido
- Reconocer los problemas del patrón Singleton (contexto global, difícil testeo, falta de trazabilidad)
- Analizar una implementación concreta de Singleton en JavaScript
- Entender que incluso patrones populares pueden ser antipatrones en ciertos contextos
- Preparar el terreno para aprender alternativas mejores con SOLID

---

## ¿Qué es STUPID?

> "No significa que nosotros lo seamos. Simplemente son seis code smells que nosotros tenemos que evitar."

### El Acrónimo

| Letra | Término | Traducción |
|-------|---------|------------|
| **S** | Singleton | Patrón Singleton |
| **T** | Tight Coupling | Acoplamiento fuerte |
| **U** | Untestability | Código no testeable |
| **P** | Premature Optimization | Optimización prematura |
| **I** | Indescriptive Naming | Nombres no descriptivos |
| **D** | Duplication | Duplicación (violación DRY) |

> "Casualmente ahí está el acrónimo para que ustedes lo puedan observar de la mejor manera, para que tenga sentido."

---

## Code Smell: Definición

> "Code smell no se traduce literalmente porque el término está bien así. El concepto se ha relacionado directamente con la deuda técnica. Los code smells hacen referencia a posibles indicios de que algo no está del todo bien en nuestro código y es probable que necesitemos aplicar algún tipo de refactorización."

**Características de un Code Smell:**

| Característica | Explicación |
|----------------|-------------|
| **No es un error** | El código funciona |
| **Es una señal** | Indica un problema subyacente |
| **Requiere investigación** | Puede o no necesitar refactorización |
| **Acumula deuda técnica** | Si se ignora, empeora con el tiempo |

---

## S — Singleton (El Code Smell)

### ¿Qué es el Singleton?

> "El único punto fuerte o punto a favor que tiene el Singleton es que garantiza que a lo largo de toda nuestra aplicación vamos a tener una única instancia, lo cual puede ser conveniente."

```typescript
// Ejemplo de Singleton en JavaScript/TypeScript
const Singleton = (function() {
    let instance: any = null;
    
    function createInstance() {
        return { message: "Yo soy la instancia" };
    }
    
    return {
        getInstance: function() {
            if (!instance) {
                instance = createInstance();
            }
            return instance;
        }
    };
})();

// Uso
const instancia1 = Singleton.getInstance();
const instancia2 = Singleton.getInstance();
console.log(instancia1 === instancia2); // true - misma instancia
```

### ¿Por qué es considerado un Code Smell?

> "Normalmente esto es considerado un code smell. Analicemos los puntos negativos del Singleton."

| Problema | Explicación |
|----------|-------------|
| **Contexto global** | Vive en el ámbito global, accesible desde cualquier lugar |
| **Modificable por cualquiera** | Cualquier parte de la app puede cambiarlo |
| **No es rastreable** | Difícil saber quién modificó qué y cuándo |
| **Difícil de testear** | Por su ubicación global y estado compartido |
| **Acoplamiento implícito** | Los componentes se acoplan sin declararlo explícitamente |

> "Vive en el contexto global. Eso es algo que va a llevar a diferentes problemas como no saber exactamente dónde está. Puede ser modificado por cualquiera y en cualquier punto de nuestra aplicación, lo cual hace que no sea rastreable."

---

## Análisis del Código Singleton

### Implementación Tradicional

```javascript
// Archivo: 01-singleton.js

const Singleton = (function() {
    // Variable privada (por closure)
    let instance = null;
    
    // Función que crea la instancia
    function createInstance() {
        return {
            message: "Yo soy la instancia",
            createdAt: new Date()
        };
    }
    
    // API pública
    return {
        getInstance: function() {
            if (!instance) {
                instance = createInstance();
            }
            return instance;
        },
        
        // Método para resetear (para testing, pero rara vez se usa)
        resetInstance: function() {
            instance = null;
        }
    };
})();

// Uso
const instancia1 = Singleton.getInstance();
const instancia2 = Singleton.getInstance();

console.log('¿Misma instancia?', instancia1 === instancia2); // true
```

### Ejecución con Node

```bash
# Desde la terminal
node src/code-smells/01-singleton.js

# Salida:
# ¿Misma instancia? true
```

> "Si esto no fuera igual, si no estuviera apuntando al mismo espacio de memoria, sería `false`."

---

## Problemas Detallados del Singleton

### 1. Contexto Global

```javascript
// El Singleton está en el ámbito global
// Cualquier archivo puede accederlo y modificarlo

// archivo-a.js
Singleton.getInstance().message = "Modificado en A";

// archivo-b.js
console.log(Singleton.getInstance().message); // "Modificado en A"
// ¡No sabemos quién lo cambió ni cuándo!
```

### 2. Dificultad para Testear

```javascript
// Testear código que usa Singleton es problemático

describe('Componente que usa Singleton', () => {
    it('debería funcionar con estado limpio', () => {
        // Problema: El Singleton mantiene estado entre tests
        const instance1 = Singleton.getInstance();
        instance1.data = 'test';
        
        // Este test puede afectar a otros tests
        const instance2 = Singleton.getInstance();
        expect(instance2.data).toBe('test'); // Estado contaminado
    });
});
```

### 3. Acoplamiento Oculto

```typescript
// El acoplamiento no es evidente
class UserService {
    getCurrentUser() {
        // Dependencia oculta del Singleton
        return AuthSingleton.getInstance().getUser();
    }
}

// Versus inyección explícita (mejor)
class UserService {
    constructor(private authService: AuthService) {}
    
    getCurrentUser() {
        return this.authService.getUser();
    }
}
```

---

## ¿Cuándo la gente usa Singleton?

> "Yo de una vez les digo que más de uno de ustedes habrá visto que he implementado este patrón en más de unos de mis cursos. En algunos lugares esta es la solución más rápida que se le viene a uno a la cabeza."

**Razones por las que se usa (aunque sea un code smell):**

| Razón | Realidad |
|-------|----------|
| "Es más rápido" | ✅ A corto plazo, ❌ a largo plazo |
| "Solo necesito una instancia" | ✅ Cierto, pero hay mejores formas |
| "Todo el mundo lo usa" | ⚠️ No es una justificación válida |
| "No necesito tests" | ❌ Problema aparte |

> "La verdad es que tenemos que tratar de evitar utilizar este patrón Singleton en nuestras aplicaciones. Por las mismas razones: son difíciles de probar, no se puede rastrear de dónde vienen los cambios."

---

## La Excepción (¿Existe?)

> "Si alguien me dice 'bueno, yo no pruebo mi código y nunca lo voy a probar' — bueno, eso es diferente, es otro tipo de mala práctica."

| Situación | ¿Singleton aceptable? |
|-----------|----------------------|
| Proyecto personal sin tests | ⚠️ Cuestionable, pero tú decides |
| Aplicación sin tests automatizados | ⚠️ El problema es más grande que Singleton |
| Framework lo requiere | ❌ Muy raro, casi nunca |
| Logging/Configuración | 🤔 Hay alternativas mejores |

---

## Alternativas al Singleton

### 1. Inyección de Dependencias

```typescript
// En lugar de Singleton, inyectar la dependencia
class AppConfig {
    constructor(public apiUrl: string, public timeout: number) {}
}

// Una sola instancia creada al inicio, pero inyectada donde se necesita
const config = new AppConfig('https://api.example.com', 5000);
const userService = new UserService(config);
const productService = new ProductService(config);
```

### 2. Módulo (ya es Singleton por naturaleza en JavaScript)

```typescript
// En JavaScript/TypeScript, los módulos ya son singleton
// export const config = { apiUrl: '...' };

// No necesitas patrón Singleton adicional
export const appConfig = {
    apiUrl: 'https://api.example.com',
    timeout: 5000
};

// Importas donde lo necesitas
import { appConfig } from './config';
```

### 3. Fábrica con control de instancias

```typescript
class DatabaseConnection {
    private static connection: DatabaseConnection | null = null;
    
    static getConnection(): DatabaseConnection {
        if (!DatabaseConnection.connection) {
            DatabaseConnection.connection = new DatabaseConnection();
        }
        return DatabaseConnection.connection;
    }
    
    private constructor() {
        // Privado para controlar instanciación
    }
}
// Aunque esto sigue siendo Singleton, es más controlado
```

---

## Lo que Viene

> "Por ahora dejemos así y sigamos con otros code smells."

**Próximos temas en STUPID:**

| Letra | Code Smell | Próximo video |
|-------|------------|---------------|
| T | Tight Coupling | Acoplamiento fuerte |
| U | Untestability | Código no testeable |
| P | Premature Optimization | Optimización prematura |
| I | Indescriptive Naming | Nombres no descriptivos |
| D | Duplication | Duplicación de código |

---

## Frases Clave del Instructor

> "STUPID no significa que nosotros lo seamos. Simplemente son seis code smells que tenemos que evitar."

> "Code smell hace referencia a posibles indicios de que algo no está del todo bien en nuestro código."

> "El único punto fuerte del Singleton es que garantiza una única instancia."

> "Vive en el contexto global. Puede ser modificado por cualquiera y en cualquier punto, lo cual hace que no sea rastreable."

> "Es difícil de testear debido a su ubicación."

> "En algunos lugares el Singleton es la solución más rápida que se le viene a uno a la cabeza, pero tenemos que tratar de evitarlo."

> "Si alguien dice 'yo no pruebo mi código', ese es otro tipo de mala práctica."

---

## Resumen Rápido de la Sesión

| Aspecto                   | Detalle                                        |
| ------------------------- | ---------------------------------------------- |
| **STUPID**                | Acrónimo de 6 code smells a evitar             |
| **S = Singleton**         | Garantiza única instancia, pero con problemas  |
| **Problemas Singleton**   | Contexto global, difícil testeo, no rastreable |
| **Ejecución del ejemplo** | `node src/code-smells/01-singleton.js`         |
| **Resultado**             | `true` (misma instancia)                       |
| **Alternativas**          | Inyección de dependencias, módulos nativos     |
| **Próximo smell**         | Tight Coupling (acoplamiento fuerte)           |
| **Contexto**              | Código funciona, pero "huele mal"              |