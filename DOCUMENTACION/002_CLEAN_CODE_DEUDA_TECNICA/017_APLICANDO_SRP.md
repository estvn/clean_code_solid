# Priorizando Composición sobre Herencia — Aplicando SRP

**Objetivos:**

- Eliminar cadenas de herencia profundas que violan el Principio de Responsabilidad Única
- Aplicar composición como alternativa a la herencia
- Crear clases independientes con responsabilidades únicas y bien definidas
- Construir una clase contenedora que compose las clases independientes
- Mantener la misma funcionalidad con una estructura más mantenible
- Comprender por qué la composición es más fácil de leer y mantener que la herencia

---

## El Problema: Herencia Profunda y Violación de SRP

### Código Original (con Herencia)

```typescript
// ❌ Violación de SRP + Herencia profunda
class Person {
    constructor(public name: string, public gender: Gender, public birthday: Date) {}
}

class User extends Person {
    public lastAccess: Date;
    constructor(public email: string, public role: string, name: string, gender: Gender, birthday: Date) {
        super(name, gender, birthday);
        this.lastAccess = new Date();
    }
    checkCredentials(): boolean { return true; }
}

class UserSettings extends User {
    constructor(public workingDirectory: string, public lastOpenFolder: string, email: string, role: string, name: string, gender: Gender, birthday: Date) {
        super(email, role, name, gender, birthday);
    }
}
```

> "No estamos aplicando el Principio de Responsabilidad Única. La única clase que realmente lo aplica es `Person`."

---

## La Solución: Priorizar Composición sobre Herencia

### Regla Fundamental

> "Hay que priorizar la composición frente a la herencia. A menos de que sea estrictamente necesario, hay que tratar de evitar estas extensiones. Añaden una capa extra de complejidad."

### Analogía del Árbol Genealógico

> "Si quisiéramos leer un libro o alguien nos hablara sobre nuestro árbol genealógico, es bien complicado que alguien diga 'ese es el tatarabuelo de mi bisabuelo' o 'este es el hermano de mi tataranieto'. Hasta yo me confundí con términos sencillos."

---

## Refactorización Paso a Paso

### Paso 1: Eliminar Herencia de `User`

```typescript
// ✅ User ya NO extiende de Person
class User {
    public lastAccess: Date;
    
    constructor(
        public email: string,
        public role: string
    ) {
        this.lastAccess = new Date();
    }
    
    checkCredentials(): boolean {
        return true;
    }
}
```

> "Lo único que realmente es propio de `User` es el `email`, `role` y `lastAccess`. No necesita `birthday`, no necesita `gender`, no necesita `name`."

### Paso 2: Eliminar Herencia de `Settings` (antes `UserSettings`)

```typescript
// ✅ Settings ya NO extiende de User
class Settings {
    constructor(
        public lastOpenFolder: string,
        public workingDirectory: string
    ) {}
}
```

> "Lo único que realmente necesita `Settings` es `lastOpenFolder` y `workingDirectory`. Es mucho más fácil que antes."

### Paso 3: Crear Clase de Composición `UserSettings`

```typescript
// ✅ Clase que COMPONE las clases independientes
class UserSettings {
    constructor(
        public person: Person,
        public user: User,
        public settings: Settings
    ) {}
}
```

**Con objeto de configuración (como veníamos trabajando):**

```typescript
interface UserSettingsProps {
    birthday: Date;
    email: string;
    gender: Gender;
    lastOpenFolder: string;
    name: string;
    role: string;
    workingDirectory: string;
}

class UserSettings {
    public person: Person;
    public user: User;
    public settings: Settings;
    
    constructor({ name, gender, birthday, email, role, lastOpenFolder, workingDirectory }: UserSettingsProps) {
        this.person = new Person({ name, gender, birthday });
        this.user = new User(email, role);
        this.settings = new Settings(lastOpenFolder, workingDirectory);
    }
}
```

---

## Código Completo Refactorizado

```typescript
// Archivo: 06-classes-c.ts

(() => {
    type Gender = 'male' | 'female';
    
    // ============================================
    // INTERFACES
    // ============================================
    
    interface PersonProps {
        birthday: Date;
        gender: Gender;
        name: string;
    }
    
    interface UserSettingsProps {
        birthday: Date;
        email: string;
        gender: Gender;
        lastOpenFolder: string;
        name: string;
        role: string;
        workingDirectory: string;
    }
    
    // ============================================
    // CLASES INDEPENDIENTES (Responsabilidad Única)
    // ============================================
    
    // ✅ Person - Solo maneja información de persona
    class Person {
        constructor(
            public birthday: Date,
            public gender: Gender,
            public name: string
        ) {}
    }
    
    // ✅ User - Solo maneja información de usuario y autenticación
    class User {
        public lastAccess: Date;
        
        constructor(
            public email: string,
            public role: string
        ) {
            this.lastAccess = new Date();
        }
        
        checkCredentials(): boolean {
            return true;
        }
    }
    
    // ✅ Settings - Solo maneja configuración de directorios
    class Settings {
        constructor(
            public lastOpenFolder: string,
            public workingDirectory: string
        ) {}
    }
    
    // ============================================
    // CLASE DE COMPOSICIÓN
    // ============================================
    
    // ✅ UserSettings - Compone las tres clases independientes
    class UserSettings {
        public person: Person;
        public user: User;
        public settings: Settings;
        
        constructor({
            name,
            gender,
            birthday,
            email,
            role,
            lastOpenFolder,
            workingDirectory
        }: UserSettingsProps) {
            this.person = new Person(birthday, gender, name);
            this.user = new User(email, role);
            this.settings = new Settings(lastOpenFolder, workingDirectory);
        }
    }
    
    // ============================================
    // USO (EXACTAMENTE IGUAL QUE ANTES)
    // ============================================
    
    const userSettings = new UserSettings({
        name: 'Fernando',
        gender: 'male',
        birthday: new Date(1985, 10, 21),
        email: 'fernando@google.com',
        role: 'admin',
        lastOpenFolder: '/home/user/docs',
        workingDirectory: '/usr/home'
    });
    
    console.log(userSettings);
    console.log('Credentials valid:', userSettings.user.checkCredentials());
})();
```

---

## Estructura Antes vs Después

### Antes (Herencia)

```
┌─────────────────────────────────────────────────────────────┐
│                      UserSettings                           │
│  (workingDirectory, lastOpenFolder, email, role, name,      │
│   gender, birthday + lastAccess + checkCredentials)         │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                      User                            │   │
│  │  (email, role, lastAccess + checkCredentials)       │   │
│  │                                                     │   │
│  │  ┌─────────────────────────────────────────────┐   │   │
│  │  │                   Person                     │   │   │
│  │  │        (name, gender, birthday)              │   │   │
│  │  └─────────────────────────────────────────────┘   │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘

TODO EN UN SOLO OBJETO
```

### Después (Composición)

```
┌─────────────────────────────────────────────────────────────┐
│                      UserSettings                           │
│                                                             │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐ │
│  │   Person    │  │    User     │  │     Settings        │ │
│  │             │  │             │  │                     │ │
│  │ - name      │  │ - email     │  │ - workingDirectory  │ │
│  │ - gender    │  │ - role      │  │ - lastOpenFolder    │ │
│  │ - birthday  │  │ - lastAccess│  │                     │ │
│  │             │  │             │  │                     │ │
│  │             │  │ + checkCred │  │                     │ │
│  └─────────────┘  └─────────────┘  └─────────────────────┘ │
│                                                             │
└─────────────────────────────────────────────────────────────┘

TRES OBJETOS INDEPENDIENTES DENTRO DEL CONTENEDOR
```

---

## Comparativa de Resultados en Consola

### Antes (Herencia) - Un solo objeto plano

```javascript
UserSettings {
    workingDirectory: '/usr/home',
    lastOpenFolder: '/home/user/docs',
    email: 'fernando@google.com',
    role: 'admin',
    name: 'Fernando',
    gender: 'male',
    birthday: Date,
    lastAccess: Date
}
```

### Después (Composición) - Objetos anidados por responsabilidad

```javascript
UserSettings {
    person: Person {
        birthday: Date,
        gender: 'male',
        name: 'Fernando'
    },
    user: User {
        email: 'fernando@google.com',
        role: 'admin',
        lastAccess: Date
    },
    settings: Settings {
        lastOpenFolder: '/home/user/docs',
        workingDirectory: '/usr/home'
    }
}
```

> "Mi objeto de `UserSettings` tiene `person`, tiene `settings` y tiene `user`. Mucho más fácil de ver."

---

## Acceso a Propiedades y Métodos

### Antes (Herencia)

```typescript
// Todo estaba en el mismo nivel
userSettings.name;                    // ✅ Funciona
userSettings.checkCredentials();      // ✅ Funciona
userSettings.workingDirectory;        // ✅ Funciona
```

### Después (Composición)

```typescript
// Ahora es explícito qué viene de dónde
userSettings.person.name;                      // Nombre de la persona
userSettings.user.checkCredentials();          // Credenciales del usuario
userSettings.settings.workingDirectory;        // Directorio de trabajo
```

> "Si quiero ejecutar `checkCredentials` del usuario, puedo hacer `userSettings.user.checkCredentials()`."

---

## Beneficios de la Composición

| Beneficio | Explicación |
|-----------|-------------|
| **Responsabilidad Única** | Cada clase tiene una sola razón para cambiar |
| **Fácil de leer** | Estructura clara, propiedades agrupadas por dominio |
| **Fácil de mantener** | Cambios en `Person` no afectan `User` ni `Settings` |
| **Reusable** | `Person`, `User`, `Settings` pueden usarse independientemente |
| **Testable** | Cada clase se prueba por separado |
| **Sin acoplamiento** | No hay dependencias ocultas por herencia |

---

## Lo que Aprendimos

> "Cada una de estas clases que hemos creado son instancias propias. Estamos aplicando el Principio de Responsabilidad Única porque cada clase tiene una responsabilidad bien definida."

> "Esto es mucho más fácil de mantener y de comprender que el montón de herencias."

> "Si voy a `Person`, no tiene ninguna herencia. Sé que esas son sus propiedades, sus métodos, fácil de leer."

> "`User` no tiene nada de extensión. Es mucho más fácil de leer."

---

## Frases Clave del Instructor

> "Hay que priorizar la composición frente a la herencia. A menos de que sea estrictamente necesario, hay que tratar de evitar estas extensiones."

> "Añaden una capa extra de complejidad."

> "Mi objeto de `UserSettings` tiene `persona`, `settings` y `user`. Mucho más fácil de ver."

> "Estamos aplicando el Principio de Responsabilidad Única porque cada clase tiene una responsabilidad bien definida."

> "Esto es mucho más fácil de mantener y de comprender que el montón de herencias."

> "Ustedes tal vez dirán 'hay mucha línea de código', pero eventualmente cada clase estaría en un archivo independiente."

---

## Resumen Rápido de la Sesión

| Aspecto | Detalle |
|---------|---------|
| **Archivo** | `06-classes-c.ts` |
| **Principio aplicado** | Responsabilidad Única (SRP) + Composición sobre Herencia |
| **Clases independientes** | `Person`, `User`, `Settings` |
| **Clase de composición** | `UserSettings` (contiene instancias de las tres) |
| **Herencia eliminada** | `User extends Person` ❌ / `Settings extends User` ❌ |
| **Estructura resultante** | Objetos anidados por responsabilidad |
| **Acceso a propiedades** | `userSettings.person.name`, `userSettings.user.email` |
| **Mantenibilidad** | ✅ Mucho mejor que herencia |
| **Legibilidad** | ✅ Mucho mejor que herencia |
| **Próximo tema** | Continuar con más principios SOLID |