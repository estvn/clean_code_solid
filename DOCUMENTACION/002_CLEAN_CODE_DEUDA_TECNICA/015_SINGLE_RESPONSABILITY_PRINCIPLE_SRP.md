# Violación del Principio de Responsabilidad Única (SRP) con Herencia

**Objetivos:**

- Comprender cómo la herencia puede violar el Principio de Responsabilidad Única
- Identificar los problemas de mantener cadenas de herencia profundas
- Reconocer que una clase con múltiples responsabilidades es difícil de mantener y probar
- Observar cómo el crecimiento de una aplicación lleva a violaciones SRP
- Entender por qué la herencia dificulta la aplicación de SRP

---

## Configuración del Ejercicio

### Creación del Archivo

```bash
# En la carpeta source/clean-code/
06-classes-b.ts
```

### Estructura Base

```typescript
// Archivo: 06-classes-b.ts

(() => {
    type Gender = 'male' | 'female';
    
    // Clase base Person
    class Person {
        constructor(
            public name: string,
            public gender: Gender,
            public birthday: Date
        ) {}
    }
    
    // Las siguientes clases se irán añadiendo...
})();
```

---

## Paso 1: Clase Base `Person` (Cumple SRP)

```typescript
type Gender = 'male' | 'female';

class Person {
    constructor(
        public name: string,
        public gender: Gender,
        public birthday: Date
    ) {}
}
```

> "Esta clase aplica el Principio de Responsabilidad Única porque la clase `Person` no extiende de ningún lugar y hace exactamente lo que esperaríamos: manejar información de una persona. Eso es todo."

---

## Paso 2: Clase `User` que Extiende de `Person` (Primera Violación Potencial)

```typescript
class User extends Person {
    public lastAccess: Date;
    
    constructor(
        public email: string,
        public role: string,
        name: string,
        gender: Gender,
        birthday: Date
    ) {
        super(name, gender, birthday);
        this.lastAccess = new Date();
    }
    
    checkCredentials(): boolean {
        // Verificación de credenciales
        return true;
    }
}
```

> "Tendría sentido que cree una clase llamada `User` que extienda de `Persona`. Los usuarios son personas, tienen todas las propiedades de `Person` más características adicionales como `email`, `role`, `lastAccess`."

**Primer síntoma de problema:**

```typescript
// Crear un usuario requiere MUCHOS parámetros posicionales
const newUser = new User(
    'fernando@google.com',  // email
    'admin',                // role
    'Fernando',             // name
    'male',                 // gender
    new Date(1985, 10, 21)  // birthday
);
```

> "Ya ven que hay muchas propiedades. Al igual que venimos hablando, cuando tenemos más de tres argumentos, se recomendaría mandarlos como un objeto."

---

## Paso 3: Clase `UserSettings` que Extiende de `User` (Violación Agravada)

```typescript
class UserSettings extends User {
    constructor(
        public workingDirectory: string,
        public lastOpenFolder: string,
        email: string,
        role: string,
        name: string,
        gender: Gender,
        birthday: Date
    ) {
        super(email, role, name, gender, birthday);
    }
}
```

**El problema se multiplica:**

```typescript
// Crear UserSettings requiere TODOS los parámetros de toda la cadena
const userSettings = new UserSettings(
    '/usr/home',           // workingDirectory
    '/home/user/docs',     // lastOpenFolder
    'fernando@google.com', // email
    'admin',               // role
    'Fernando',            // name
    'male',                // gender
    new Date(1985, 10, 21) // birthday
);

console.log(userSettings);

// También hereda métodos de User
console.log(userSettings.checkCredentials()); // true
```

---

## La Cadena de Herencia Resultante

```
Person
  └── User (extends Person)
       └── UserSettings (extends User)
```

### Lo que cada clase aporta a la cadena

| Clase | Propiedades añadidas | Métodos añadidos |
|-------|---------------------|------------------|
| **Person** | `name`, `gender`, `birthday` | - |
| **User** | `email`, `role`, `lastAccess` | `checkCredentials()` |
| **UserSettings** | `workingDirectory`, `lastOpenFolder` | - |

### Constructor de `UserSettings` (Lo que hay que pasar)

```typescript
// El constructor de UserSettings necesita:
workingDirectory: string
lastOpenFolder: string
email: string
role: string
name: string
gender: Gender
birthday: Date

// ¡TOTAL: 7 PARÁMETROS POSICIONALES!
```

> "Esto empieza a ser un poco dolor de cabeza. Posicionalmente es muy complicado de manejar."

---

## ¿Por qué esto Viola el Principio de Responsabilidad Única?

### Responsabilidades de `UserSettings` (DEMASIADAS)

| Responsabilidad | ¿Debería estar aquí? |
|-----------------|---------------------|
| Manejar información de persona (nombre, género, fecha) | ❌ No (es de Person) |
| Manejar credenciales de usuario (email, role) | ❌ No (es de User) |
| Manejar configuración de directorios | ✅ Sí (es su propósito) |

> "Esta clase violenta el principio de responsabilidad única porque hace muchas cosas. `UserSettings` se encarga de manejar el directorio del usuario, el último directorio abierto, información del usuario, información de la persona... ya hacen muchas cosas."

### Consecuencias

| Problema | Explicación |
|----------|-------------|
| **Difícil de mantener** | Un cambio en `Person` afecta a `User` y `UserSettings` |
| **Difícil de entender** | Hay que navegar por toda la cadena de herencia |
| **Difícil de probar** | Crear un `UserSettings` requiere mockear 7 parámetros |
| **Acoplamiento extremo** | Todas las clases están atadas entre sí |

---

## El Problema de Depuración Mental

> "Si yo presiono Ctrl o Cmd + click para navegar a `UserSettings`, veo que extiende de `User`. Voy a `User` y veo que extiende de `Person`. Esto ya es complicado porque en este punto puede ser que ya se me olvidara de dónde vengo."

```typescript
// Flujo mental para entender UserSettings:
// 1. UserSettings tiene workingDirectory y lastOpenFolder
// 2. UserSettings también tiene email, role, lastAccess (de User)
// 3. UserSettings también tiene name, gender, birthday (de Person)
// 4. UserSettings también tiene checkCredentials() (de User)
```

> "Es muy difícil mantener este concepto en memoria con herencia. Manejarlo de manera abstracta con herencias es algo que ayuda a violar el principio de responsabilidad única. En herencia es casi imposible aplicar SRP porque cada descendiente arrastra todo lo que sus ancestros necesitan."

---

## Visualización del Problema

### Árbol de Dependencias (Herencia)

```
                    ┌─────────────────┐
                    │     Person      │
                    │ - name          │
                    │ - gender        │
                    │ - birthday      │
                    └────────┬────────┘
                             │ extends
                    ┌────────▼────────┐
                    │      User       │
                    │ - email         │
                    │ - role          │
                    │ - lastAccess    │
                    │ + checkCredentials()
                    └────────┬────────┘
                             │ extends
                    ┌────────▼────────┐
                    │  UserSettings   │
                    │ - workingDirectory │
                    │ - lastOpenFolder   │
                    └─────────────────┘
```

### Lo que realmente instancias al crear `UserSettings`

```
UserSettings {
    // De Person
    name: "Fernando",
    gender: "male", 
    birthday: Date,
    
    // De User
    email: "fernando@google.com",
    role: "admin",
    lastAccess: Date,
    
    // De UserSettings
    workingDirectory: "/usr/home",
    lastOpenFolder: "/home/user/docs"
}
```

> "Todas estas propiedades están dentro de un mismo objeto. Son muchas responsabilidades juntas."

---

## Solución Anticipada (Próximo Video)

> "Lo que podemos proponer para solucionar esto es que podamos mandar un objeto en el cual podamos especificar si algo es obligatorio, si algo es opcional, etcétera. Pero eso es en el próximo video."

**Dirección de la solución:**

```typescript
// En lugar de herencia, usar composición
type Gender = 'male' | 'female';

class Person {
    constructor(
        public name: string,
        public gender: Gender,
        public birthday: Date
    ) {}
}

class User {
    constructor(
        public person: Person,    // Composición, no herencia
        public email: string,
        public role: string
    ) {}
}

class UserSettings {
    constructor(
        public user: User,        // Composición
        public workingDirectory: string,
        public lastOpenFolder: string
    ) {}
}
```

---

## Frases Clave del Instructor

> "El principio de responsabilidad única se aplica a que esa función solo haga lo que nosotros esperamos que haga con el nombre. Lo mismo es con la clase."

> "Esta clase aplica SRP porque no extiende de ningún lugar y hace exactamente lo que esperaríamos."

> "Vamos a empezar a violentar este principio poco a poco."

> "Los usuarios son personas. Tiene sentido que `User` extienda de `Person`."

> "Esto empieza a ser un poco dolor de cabeza."

> "Esta clase violenta el principio de responsabilidad única porque hace muchas cosas."

> "Es muy difícil mantener este concepto en memoria con herencia."

> "En herencia es casi imposible aplicar SRP."

---

## Resumen Rápido de la Sesión

| Aspecto | Detalle |
|---------|---------|
| **Archivo creado** | `06-classes-b.ts` |
| **Clase base** | `Person` (name, gender, birthday) - ✅ Cumple SRP |
| **Segunda clase** | `User` extends Person (email, role, lastAccess) |
| **Tercera clase** | `UserSettings` extends User (workingDirectory, lastOpenFolder) |
| **Profundidad herencia** | Person → User → UserSettings (3 niveles) |
| **Parámetros en UserSettings** | 7 parámetros posicionales |
| **Responsabilidades en UserSettings** | Persona + Usuario + Configuración |
| **Problema principal** | Múltiples responsabilidades mezcladas |
| **Dificultad** | Mantenimiento, pruebas, comprensión |
| **Próxima solución** | Composición sobre herencia + objetos de parámetros |