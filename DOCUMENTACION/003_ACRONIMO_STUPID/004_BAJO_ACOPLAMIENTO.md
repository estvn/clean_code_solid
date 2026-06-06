# Ejercicio Práctico: Alto Acoplamiento vs Bajo Acoplamiento

**Objetivos:**

- Demostrar con código concreto las consecuencias del alto acoplamiento
- Comparar lado a lado el mismo cambio en un sistema acoplado vs uno desacoplado
- Mostrar cómo un cambio en una clase base (Person) afecta a toda la cadena de herencia
- Demostrar cómo la composición reduce drásticamente el impacto de los cambios
- Entender por qué los argumentos posicionales son más frágiles que los objetos con desestructuración
- Valorar la importancia de las pruebas unitarias para detectar errores en refactorizaciones

---

## Configuración del Ejercicio

### Archivos a Crear

```bash
# En la carpeta source/code-smells/
02-high-coupling.ts    # Versión con alto acoplamiento (herencia)
02-low-coupling.ts     # Versión con bajo acoplamiento (composición)
```

### Contenido Inicial (desde GIST)

Ambos archivos contienen el mismo código que trabajamos en la sección de clases:

- Clase `Person` con `name`, `gender`, `birthday`
- Clase `User` que extiende de `Person`
- Clase `UserSettings` que extiende de `User`

> "Imagino que ustedes se van a acordar de este ejercicio porque es literalmente el mismo que hicimos cuando trabajamos en la parte de las clases."

---

## Escenario: Nuevo Requerimiento

> "Supongamos que nos piden: 'Vamos a separar el `name` de la persona y lo vamos a manejar como `firstName` y `lastName`.'"

**Cambio requerido:**

```typescript
// ANTES
name: string;

// DESPUÉS
firstName: string;
lastName: string;
```

---

## Parte 1: Alto Acoplamiento (High Coupling)

### Código Original con Herencia

```typescript
// 02-high-coupling.ts

type Gender = 'male' | 'female';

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
    
    checkCredentials(): boolean {
        return true;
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

### Realizando el Cambio en High Coupling

**Paso 1: Modificar `Person`**

```typescript
class Person {
    constructor(
        public firstName: string,  // ← cambio
        public lastName: string,   // ← cambio
        public gender: Gender,
        public birthday: Date
    ) {}
}
```

**Paso 2: Modificar `User` (obligado por la herencia)**

```typescript
class User extends Person {
    public lastAccess: Date;
    
    constructor(
        public email: string,
        public role: string,
        firstName: string,    // ← cambio
        lastName: string,     // ← cambio
        gender: Gender,
        birthday: Date
    ) {
        super(firstName, lastName, gender, birthday);  // ← cambio
        this.lastAccess = new Date();
    }
}
```

**Paso 3: Modificar `UserSettings` (obligado por la herencia)**

```typescript
class UserSettings extends User {
    constructor(
        public workingDirectory: string,
        public lastOpenFolder: string,
        email: string,
        role: string,
        firstName: string,    // ← cambio
        lastName: string,     // ← cambio
        gender: Gender,
        birthday: Date
    ) {
        super(email, role, firstName, lastName, gender, birthday);  // ← cambio
    }
}
```

**Paso 4: Modificar la creación de instancias**

```typescript
// ❌ Frágil: el orden de los argumentos importa
const userSettings = new UserSettings(
    '/usr/home',
    '/home/user/docs',
    'fernando@google.com',
    'admin',
    'Fernando',   // firstName
    'Herrera',    // lastName (si nos equivocamos de orden, ¡error silencioso!)
    'male',
    new Date(1985, 10, 21)
);
```

> "Si yo me equivoco y pongo el `lastName` primero y el `firstName` después, esto puede no llevar a los resultados esperados."

### Conteo de Cambios en High Coupling

| Clase/Componente | Cambios requeridos |
|------------------|-------------------|
| `Person` | ✅ (cambió la definición) |
| `User` (constructor) | ✅ (parámetros + super) |
| `UserSettings` (constructor) | ✅ (parámetros + super) |
| Creación de instancias | ✅ (argumentos) |
| **Total** | **4 lugares afectados** |

> "Uf, mucho trabajo para algo tan sencillo. Y nuevamente no estamos resolviendo el problema; las clases siguen siendo altamente acopladas."

---

## Parte 2: Bajo Acoplamiento (Low Coupling)

### Código Original con Composición

```typescript
// 02-low-coupling.ts

type Gender = 'male' | 'female';

// Interfaces para objetos de configuración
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

// Clases independientes
class Person {
    constructor(
        public birthday: Date,
        public gender: Gender,
        public name: string
    ) {}
}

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

class Settings {
    constructor(
        public lastOpenFolder: string,
        public workingDirectory: string
    ) {}
}

// Clase de composición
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
```

### Realizando el Cambio en Low Coupling

**Paso 1: Modificar `PersonProps` (interfaz)**

```typescript
interface PersonProps {
    birthday: Date;
    firstName: string;  // ← cambio (antes 'name')
    gender: Gender;
    lastName: string;   // ← cambio (nuevo)
}
```

**Paso 2: Modificar `Person`**

```typescript
class Person {
    constructor(
        public birthday: Date,
        public firstName: string,  // ← cambio
        public gender: Gender,
        public lastName: string    // ← cambio
    ) {}
}
```

**Paso 3: Modificar `UserSettingsProps` (opcional, si es necesario)**

```typescript
interface UserSettingsProps {
    birthday: Date;
    email: string;
    firstName: string;   // ← cambio (antes 'name')
    gender: Gender;
    lastName: string;    // ← cambio (nuevo)
    lastOpenFolder: string;
    role: string;
    workingDirectory: string;
}
```

**Paso 4: Modificar la creación de la instancia**

```typescript
// ✅ Robusto: el orden NO importa
const userSettings = new UserSettings({
    workingDirectory: '/usr/home',
    lastOpenFolder: '/home/user/docs',
    email: 'fernando@google.com',
    role: 'admin',
    firstName: 'Fernando',   // ← cambio
    lastName: 'Herrera',     // ← cambio (puede ir en cualquier orden)
    gender: 'male',
    birthday: new Date(1985, 10, 21)
});
```

> "Si ustedes quieren pueden empezar con `lastName` y luego `firstName`. Esto da igual porque estamos desestructurando un objeto."

### Conteo de Cambios en Low Coupling

| Clase/Componente | Cambios requeridos |
|------------------|-------------------|
| `PersonProps` (interfaz) | ✅ |
| `Person` | ✅ |
| `UserSettingsProps` (interfaz) | ✅ |
| Creación de instancias | ✅ |
| **Total** | **4 lugares** (igual número, pero note la diferencia) |

### Diferencia Clave

| Aspecto | High Coupling | Low Coupling |
|---------|---------------|--------------|
| **Clases afectadas** | `Person` + `User` + `UserSettings` | Solo `Person` |
| **Cambios en cadena** | Obligatorios por herencia | Opcionales (solo donde se usa) |
| **Riesgo de error** | Alto (orden posicional) | Bajo (objeto con nombres) |
| **`User` modificada** | ✅ Sí (aunque no cambió su responsabilidad) | ❌ No (sin cambios) |
| **`Settings` modificada** | N/A | ❌ No (sin cambios) |

> "Siento que fue menos trabajo en low coupling. Sí, pero en high coupling si accidentalmente pusimos primero `lastName` y luego `firstName`, es muy difícil que esto sea atrapado por pruebas unitarias."

---

## Comparativa Visual del Impacto

### Alto Acoplamiento (Herencia) - Efecto Dominó

```
Cambio en Person
       ↓
    User (obligado a cambiar)
       ↓
UserSettings (obligado a cambiar)
       ↓
  Todas las instancias (obligadas a cambiar)
```

### Bajo Acoplamiento (Composición) - Cambio Aislado

```
Cambio en Person
       ↓
Solo donde se usa Person directamente
       ↓
UserSettings (solo si usa Person, cambios localizados)
       ↓
  User (NO cambia) → Settings (NO cambia)
```

---

## Ejecución y Verificación

### Configurar `main.ts`

```typescript
// Para probar high coupling
import './code-smells/02-high-coupling';

// Para probar low coupling
// import './code-smells/02-low-coupling';
```

### Comandos

```bash
yarn dev
# Abrir http://localhost:3000
# Herramientas de desarrollo → Consola
```

### Resultado Esperado (ambas versiones)

```
UserSettings {
    person: Person { firstName: 'Fernando', lastName: 'Herrera', ... },
    user: User { email: 'fernando@google.com', ... },
    settings: Settings { ... }
}
```

---

## Reflexión Final

> "Un cambio tan sencillo como poder posicionar argumentos es un mundo de diferencia a la hora de trabajar en el constructor, a diferencia del código de high coupling donde estamos desestructurando un objeto. Da igual en qué punto tengamos `lastName` o `firstName`."

**Lección aprendida:**

| Enfoque | Lección |
|---------|---------|
| **Herencia + parámetros posicionales** | Frágil, propenso a errores, efecto dominó |
| **Composición + objetos con desestructuración** | Robusto, orden no importa, cambios aislados |

---

## Frases Clave del Instructor

> "Si yo hago una modificación en `Person`, voy a tener una avalancha de problemas."

> "Un cambio aquí fue sencillo porque `Person` tiene bajo acoplamiento (no depende de otras clases)."

> "Si yo me equivoco y pongo `lastName` primero y `firstName` después, puede no llevar a los resultados esperados."

> "Uf, mucho trabajo para algo tan sencillo. Las clases siguen siendo altamente acopladas."

> "Siento que fue menos trabajo en low coupling. Da igual en qué punto tengamos `lastName` o `firstName` porque estamos desestructurando un objeto."

> "Este tan sencillo cambio como poder posicionar argumentos es un mundo de diferencia."

---

## Resumen Rápido de la Sesión

| Aspecto | Detalle |
|---------|---------|
| **Archivos creados** | `02-high-coupling.ts`, `02-low-coupling.ts` |
| **Cambio requerido** | `name` → `firstName` + `lastName` |
| **High coupling impacto** | 4 clases afectadas, cambios en cadena |
| **Low coupling impacto** | 2 clases afectadas, cambios localizados |
| **Riesgo high coupling** | Alto (orden posicional, error silencioso) |
| **Riesgo low coupling** | Bajo (objeto con nombres, orden no importa) |
| **Herencia** | Propaga cambios obligatoriamente |
| **Composición** | Aísla cambios a las clases relevantes |
| **Lección principal** | Bajo acoplamiento = menos sufrimiento en refactorizaciones |