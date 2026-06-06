# Refactorización con Objetos de Parámetros — Aplicando Patrón de Objeto de Configuración

**Objetivos:**

- Refactorizar constructores con múltiples parámetros posicionales usando objetos de configuración
- Crear interfaces para tipar los objetos de parámetros
- Aplicar desestructuración en los constructores para extraer propiedades
- Mantener el mismo comportamiento después de la refactorización
- Ordenar propiedades alfabéticamente para mejorar legibilidad
- Preparar el terreno para aplicar el Principio de Responsabilidad Única

---

## Contexto: El Problema de los Parámetros Posicionales

### Código Original (Problemático)

```typescript
// ❌ Múltiples parámetros posicionales
class Person {
    constructor(
        public name: string,
        public gender: Gender,
        public birthday: Date
    ) {}
}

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
}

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

> "Quiero evitar tener que mandar cada una de las propiedades de mi clase que recibe el constructor de forma posicional. Me gustaría mandar un objeto desestructurado y tomar lo que me interesa de ahí."

---

## Refactorización Paso a Paso

### Paso 1: Crear Interfaz `PersonProps`

```typescript
interface PersonProps {
    birthday: Date;
    gender: Gender;
    name: string;
}
```

> "Usualmente no se acostumbra usar abreviaturas, pero `Props` es bastante usado. Pueden ponerle `PersonProperties` perfectamente."

### Paso 2: Refactorizar Clase `Person`

```typescript
// ✅ Después de refactorización
class Person {
    public name: string;
    public gender: Gender;
    public birthday: Date;
    
    constructor({ name, gender, birthday }: PersonProps) {
        this.name = name;
        this.gender = gender;
        this.birthday = birthday;
    }
}
```

**Versión más concisa (con orden alfabético):**

```typescript
class Person {
    constructor(
        public birthday: Date,
        public gender: Gender,
        public name: string
    ) {}
    
    // Esta versión no necesita interface separada
    constructor({ birthday, gender, name }: PersonProps) {
        this.birthday = birthday;
        this.gender = gender;
        this.name = name;
    }
}
```

> "Se acostumbra que esto esté ordenado alfabéticamente para que sea más fácil de encontrar sus propiedades, al igual que las interfaces."

### Paso 3: Crear Interfaz `UserProps`

```typescript
interface UserProps {
    birthday: Date;
    email: string;
    gender: Gender;
    name: string;
    role: string;
}
```

### Paso 4: Refactorizar Clase `User`

```typescript
class User extends Person {
    public email: string;
    public lastAccess: Date;
    public role: string;
    
    constructor({ email, role, name, gender, birthday }: UserProps) {
        super({ name, gender, birthday });
        this.email = email;
        this.role = role;
        this.lastAccess = new Date();
    }
    
    checkCredentials(): boolean {
        return true;
    }
}
```

### Paso 5: Crear Interfaz `UserSettingsProps`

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
```

### Paso 6: Refactorizar Clase `UserSettings`

```typescript
class UserSettings extends User {
    public lastOpenFolder: string;
    public workingDirectory: string;
    
    constructor({
        workingDirectory,
        lastOpenFolder,
        email,
        role,
        name,
        gender,
        birthday
    }: UserSettingsProps) {
        super({ email, role, name, gender, birthday });
        this.workingDirectory = workingDirectory;
        this.lastOpenFolder = lastOpenFolder;
    }
}
```

---

## Creación de Instancias (Antes vs Después)

### Antes (Parámetros Posicionales)

```typescript
// ❌ Difícil de leer, fácil de equivocar el orden
const userSettings = new UserSettings(
    '/usr/home',           // workingDirectory
    '/home/user/docs',     // lastOpenFolder
    'fernando@google.com', // email
    'admin',               // role
    'Fernando',            // name
    'male',                // gender
    new Date(1985, 10, 21) // birthday
);
```

### Después (Objeto de Configuración)

```typescript
// ✅ Fácil de leer, orden no importa
const userSettings = new UserSettings({
    workingDirectory: '/usr/home',
    lastOpenFolder: '/home/user/docs',
    email: 'fernando@google.com',
    role: 'admin',
    name: 'Fernando',
    gender: 'male',
    birthday: new Date(1985, 10, 21)
});
```

> "No importa la posición de sus propiedades, siempre va a funcionar de la misma manera."

---

## Código Completo Refactorizado

```typescript
// Archivo: 06-classes-b.ts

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
    
    interface UserProps {
        birthday: Date;
        email: string;
        gender: Gender;
        name: string;
        role: string;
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
    // CLASES
    // ============================================
    
    class Person {
        public birthday: Date;
        public gender: Gender;
        public name: string;
        
        constructor({ birthday, gender, name }: PersonProps) {
            this.birthday = birthday;
            this.gender = gender;
            this.name = name;
        }
    }
    
    class User extends Person {
        public email: string;
        public lastAccess: Date;
        public role: string;
        
        constructor({ email, role, name, gender, birthday }: UserProps) {
            super({ name, gender, birthday });
            this.email = email;
            this.role = role;
            this.lastAccess = new Date();
        }
        
        checkCredentials(): boolean {
            return true;
        }
    }
    
    class UserSettings extends User {
        public lastOpenFolder: string;
        public workingDirectory: string;
        
        constructor({
            workingDirectory,
            lastOpenFolder,
            email,
            role,
            name,
            gender,
            birthday
        }: UserSettingsProps) {
            super({ email, role, name, gender, birthday });
            this.workingDirectory = workingDirectory;
            this.lastOpenFolder = lastOpenFolder;
        }
    }
    
    // ============================================
    // USO
    // ============================================
    
    const userSettings = new UserSettings({
        workingDirectory: '/usr/home',
        lastOpenFolder: '/home/user/docs',
        email: 'fernando@google.com',
        role: 'admin',
        name: 'Fernando',
        gender: 'male',
        birthday: new Date(1985, 10, 21)
    });
    
    console.log(userSettings);
    console.log('Credentials valid:', userSettings.checkCredentials());
})();
```

---

## Beneficios de esta Refactorización

| Beneficio | Explicación |
|-----------|-------------|
| **Orden no importa** | Las propiedades pueden ir en cualquier orden |
| **Valores opcionales fáciles** | Simplemente omitir la propiedad |
| **Legibilidad** | Cada propiedad tiene su etiqueta |
| **Mantenibilidad** | Añadir nueva propiedad no rompe llamadas existentes |
| **Auto-documentado** | Queda claro qué significa cada valor |
| **Refactorización segura** | Cambiar orden no afecta nada |

> "Todo lo que acabamos de hacer por lo menos nos ayudó a comprender un poco más cómo podemos mandar objetos para extraer las propiedades que me interesan y crear las propiedades de la instancia de mi clase."

---

## Buenas Prácticas Aplicadas

| Práctica | Aplicación |
|----------|------------|
| **Objetos de configuración** | En lugar de múltiples parámetros |
| **Interfaces tipadas** | `PersonProps`, `UserProps`, `UserSettingsProps` |
| **Desestructuración** | Extraer propiedades directamente |
| **Orden alfabético** | En propiedades de interfaces y clases |
| **Composición sobre herencia** | (Próximo paso) |

---

## Lo que Todavía No Hemos Resuelto

> "Todavía no estamos aplicando el Principio de Responsabilidad Única. La única clase que realmente lo aplica es `Person`."

**Problemas pendientes:**

| Problema | Estado |
|----------|--------|
| `User` extiende de `Person` | ❌ Violación SRP potencial |
| `UserSettings` extiende de `User` | ❌ Violación SRP agravada |
| Múltiples responsabilidades en `UserSettings` | ❌ Sin resolver |
| Cadena de herencia profunda | ❌ Sin resolver |

> "En la siguiente clase vamos a aplicar el principio y un par de detallitos adicionales que van a ser de mucho interés para ustedes."

---

## Frases Clave del Instructor

> "Refactorizar significa que mi código va a seguir funcionando exactamente igual, pero de una manera un poco más fácil de leer."

> "Quiero evitar tener que mandar cada una de las propiedades de mi clase de forma posicional."

> "Se acostumbra que esto esté ordenado alfabéticamente para que sea más fácil de encontrar sus propiedades."

> "No importa la posición de sus propiedades de ese objeto, siempre va a funcionar de la misma manera."

> "Todavía no estamos aplicando el Principio de Responsabilidad Única."

---

## Resumen Rápido de la Sesión

| Aspecto                    | Detalle                                         |
| -------------------------- | ----------------------------------------------- |
| **Archivo**                | `06-classes-b.ts`                               |
| **Técnica principal**      | Objetos de configuración + desestructuración    |
| **Interfaces creadas**     | `PersonProps`, `UserProps`, `UserSettingsProps` |
| **Orden de propiedades**   | Alfabético (recomendado)                        |
| **Uso de `super()`**       | Ahora recibe objetos también                    |
| **Creación de instancias** | Objeto con etiquetas vs parámetros posicionales |
| **Legibilidad**            | Mejorada significativamente                     |
| **SRP aplicado**           | ❌ Todavía no (solo `Person` lo cumple)          |
| **Próximo paso**           | Aplicar Principio de Responsabilidad Única      |