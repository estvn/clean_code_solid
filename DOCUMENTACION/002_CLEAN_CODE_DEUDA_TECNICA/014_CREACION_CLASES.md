# Creación de Clases en TypeScript — Forma Larga vs Forma Corta

**Objetivos:**

- Comprender las dos formas de crear clases en TypeScript (forma larga y forma corta)
- Identificar los componentes de una clase: propiedades, constructor y métodos
- Aplicar la forma corta con modificadores de acceso en el constructor
- Inicializar correctamente las propiedades de una clase
- Verificar la creación de instancias en la consola del navegador

---

## Configuración del Archivo

### Creación del Archivo

```bash
# En la carpeta source/clean-code/
06-classes.ts
```

### Estructura Base con IIFE

```typescript
// Archivo: 06-classes.ts

(() => {
    // Código de la clase aquí
})();
```

> "Creemos nuestra función anónima autoinvocada para que nuestro código quede aislado."

---

## Forma Larga de Crear Clases (Estilo Tradicional)

### Definición de Propiedades

```typescript
// Tipo personalizado para género
type Gender = 'male' | 'female';

class Person {
    public name: string;
    public gender: Gender;
    public birthday: Date;
    
    constructor(name: string, gender: Gender, birthday: Date) {
        this.name = name;
        this.gender = gender;
        this.birthday = birthday;
    }
}
```

> "Esta es la forma tradicional si ustedes vienen de lenguajes como Java. Es muy similar a como estamos acostumbrados a trabajar ahí."

### Características de la Forma Larga

| Elemento | Explicación |
|----------|-------------|
| **Propiedades declaradas** | Arriba, fuera del constructor |
| **Constructor explícito** | Recibe parámetros y asigna a `this` |
| **Asignación manual** | `this.propiedad = parametro` |

### Creación de Instancia

```typescript
const newPerson = new Person('Fernando', 'male', new Date(1985, 4, 21));
console.log(newPerson);
```

---

## Forma Corta de Crear Clases (TypeScript)

### Sintaxis Compacta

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

> "Esta es la forma corta. Puedo ahorrarme un par de líneas de código. Este código es literalmente igual al anterior."

### ¿Qué hace la forma corta?

El modificador de acceso (`public`, `private`, `protected`) en el constructor le dice a TypeScript que:

1. Declare automáticamente la propiedad en la clase
2. Asigne automáticamente el valor del parámetro a la propiedad

```typescript
// Esta línea en el constructor:
constructor(public name: string) { }

// Es equivalente a:
private name: string;
constructor(name: string) {
    this.name = name;
}
```

### Tabla de Modificadores de Acceso

| Modificador | Significado | Uso en forma corta |
|-------------|-------------|-------------------|
| `public` | Accesible desde cualquier lugar | `constructor(public name: string)` |
| `private` | Accesible solo dentro de la clase | `constructor(private name: string)` |
| `protected` | Accesible en clase y subclases | `constructor(protected name: string)` |
| `readonly` | No se puede modificar después de asignar | `constructor(readonly name: string)` |

---

## Comparativa de Ambas Formas

### Código Completo

```typescript
// ============================================
// FORMA LARGA (tradicional)
// ============================================
type Gender = 'male' | 'female';

class PersonLong {
    public name: string;
    public gender: Gender;
    public birthday: Date;
    
    constructor(name: string, gender: Gender, birthday: Date) {
        this.name = name;
        this.gender = gender;
        this.birthday = birthday;
    }
}

// ============================================
// FORMA CORTA (TypeScript)
// ============================================
class PersonShort {
    constructor(
        public name: string,
        public gender: Gender,
        public birthday: Date
    ) {}
}

// ============================================
// USO (idéntico para ambas)
// ============================================
const person1 = new PersonLong('Fernando', 'male', new Date(1985, 4, 21));
const person2 = new PersonShort('Fernando', 'male', new Date(1985, 4, 21));

console.log(person1);
console.log(person2);
// Ambos producen el mismo resultado
```

### Comparativa

| Aspecto | Forma Larga | Forma Corta |
|---------|-------------|-------------|
| **Líneas de código** | Más | Menos |
| **Legibilidad** | Clara, explícita | Clara, concisa |
| **Boilerplate** | Mucho | Poco |
| **Recomendación** | Útil para aprender | ✅ Preferida en TypeScript |

> "Cualquiera de las dos opciones son totalmente válidas en TypeScript. La forma corta es la que yo prefiero."

---

## Configuración para Visualizar en Consola

### Actualizar `main.ts`

```typescript
// Archivo: main.ts
import './clean-code/06-classes';
```

### Ejecutar el Proyecto

```bash
# Si el proyecto no está corriendo
yarn dev

# O si ya está corriendo, recargar el navegador
```

### Verificar en Consola

```typescript
// Dentro de 06-classes.ts
(() => {
    type Gender = 'male' | 'female';
    
    class Person {
        constructor(
            public name: string,
            public gender: Gender,
            public birthday: Date
        ) {}
    }
    
    const newPerson = new Person('Fernando', 'male', new Date(1985, 4, 21));
    console.log(newPerson);
})();
```

**Resultado esperado en consola:**

```
Person {name: 'Fernando', gender: 'male', birthday: Date ...}
```

---

## Ejemplo Extendido: Clase con Métodos

```typescript
type Gender = 'male' | 'female';

class Person {
    constructor(
        public name: string,
        public gender: Gender,
        public birthday: Date
    ) {}
    
    // Método para calcular edad
    getAge(): number {
        const today = new Date();
        const age = today.getFullYear() - this.birthday.getFullYear();
        const monthDiff = today.getMonth() - this.birthday.getMonth();
        
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < this.birthday.getDate())) {
            return age - 1;
        }
        return age;
    }
    
    // Método para obtener descripción
    getDescription(): string {
        return `${this.name} (${this.gender}) - ${this.getAge()} years old`;
    }
}

const person = new Person('Fernando', 'male', new Date(1985, 4, 21));
console.log(person.getDescription());
// Salida: Fernando (male) - 38 years old (o la edad correspondiente)
```

---

## Validaciones Básicas en el Constructor

```typescript
type Gender = 'male' | 'female';

class Person {
    constructor(
        public name: string,
        public gender: Gender,
        public birthday: Date
    ) {
        // Validaciones básicas
        if (!name || name.trim().length === 0) {
            throw new Error('Name is required');
        }
        
        if (gender !== 'male' && gender !== 'female') {
            throw new Error('Gender must be "male" or "female"');
        }
        
        if (birthday > new Date()) {
            throw new Error('Birthday cannot be in the future');
        }
    }
}
```

---

## Notas para el Estudiante

> "Para las personas que están familiarizadas con TypeScript y la creación de clases, les voy a pedir que de igual manera creen este archivo y creen la clase que voy a hacer. Me va a servir para los siguientes videos de esta sección. Por favor, no se lo salten."

> "Aunque sé que el título del video pueda ser algo básico para muchas personas, por favor creen este archivo."

> "Necesito que se creen la clase Person para poder trabajar con esto en la siguiente clase, donde hablaremos sobre el Principio de Responsabilidad Única."

---

## Resumen Rápido de la Sesión

| Aspecto | Detalle |
|---------|---------|
| **Archivo creado** | `06-classes.ts` |
| **Forma larga** | Propiedades declaradas arriba + asignación en constructor |
| **Forma corta** | Modificadores de acceso en parámetros del constructor |
| **Modificadores** | `public`, `private`, `protected`, `readonly` |
| **Tipo personalizado** | `type Gender = 'male' \| 'female'` |
| **Instancia** | `new Person('Fernando', 'male', new Date(1985, 4, 21))` |
| **Verificación** | `console.log()` en consola del navegador |
| **Próximo tema** | Principio de Responsabilidad Única (SRP) aplicado a clases |