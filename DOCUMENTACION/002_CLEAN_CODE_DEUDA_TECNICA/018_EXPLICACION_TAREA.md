# Tarea Práctica: Composición sobre Herencia en Elementos de Formulario

**Objetivos:**

- Aplicar el Principio de Responsabilidad Única (SRP) refactorizando una jerarquía de herencia
- Reemplazar herencia múltiple con composición
- Crear una clase contenedora que compose clases independientes
- Mantener la misma interfaz pública y comportamiento después de la refactorización
- Practicar la identificación de cadenas de herencia problemáticas
- Implementar una solución más mantenible y fácil de leer

---

## Contexto del Ejercicio

### El Problema: Herencia Profunda en Elementos HTML

El código proporcionado simula una jerarquía de clases para manejar elementos de formulario HTML (específicamente inputs). La cadena de herencia actual es:

```
HtmlElement
    └── InputAttributes (extends HtmlElement)
         └── InputEvents (extends InputAttributes)
```

> "Este es un ejercicio que no debería ser tan complicado, pero se hace un verdadero dolor de cabeza tratar de seguir el hilo de creación de todo esto."

---

## Configuración del Archivo

### Creación del Archivo

```bash
# En la carpeta source/clean-code/
07-tarea.ts
```

### Contenido Inicial (desde GIST)

```typescript
// Archivo: 07-tarea.ts

(() => {
    type HtmlType = 'input' | 'select' | 'textarea' | 'radio';
    
    // ============================================
    // CLASE BASE
    // ============================================
    
    class HtmlElement {
        constructor(
            public id: string,
            public type: HtmlType
        ) {}
    }
    
    // ============================================
    // HERENCIA NIVEL 1
    // ============================================
    
    class InputAttributes extends HtmlElement {
        constructor(
            id: string,
            type: HtmlType,
            public value: string,
            public placeholder: string
        ) {
            super(id, type);
        }
    }
    
    // ============================================
    // HERENCIA NIVEL 2 (EL PROBLEMA)
    // ============================================
    
    class InputEvents extends InputAttributes {
        constructor(
            id: string,
            type: HtmlType,
            value: string,
            placeholder: string
        ) {
            super(id, type, value, placeholder);
        }
        
        setFocus(): void {
            console.log(`Setting focus to element ${this.id}`);
        }
        
        getValue(): string {
            return this.value;
        }
        
        setValue(value: string): void {
            this.value = value;
        }
        
        setPlaceholder(placeholder: string): void {
            this.placeholder = placeholder;
        }
    }
    
    // ============================================
    // USO ACTUAL
    // ============================================
    
    const inputElement = new InputEvents(
        'text-input',
        'input',
        'Current value',
        'Enter first name'
    );
    
    console.log({
        id: inputElement.id,
        type: inputElement.type,
        value: inputElement.getValue(),
        placeholder: inputElement.placeholder
    });
    
    inputElement.setFocus();
    inputElement.setValue('New value');
    console.log('After setValue:', inputElement.getValue());
})();
```

**Resultado esperado en consola:**

```javascript
{
    id: 'text-input',
    type: 'input',
    value: 'Current value',
    placeholder: 'Enter first name'
}
Setting focus to element text-input
After setValue: New value
```

---

## Análisis del Problema

### Jerarquía de Herencia Actual

```
┌─────────────────────────────────────────────────────────────┐
│                      InputEvents                            │
│  (hereda todo + setFocus, getValue, setValue, setPlaceholder)│
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                  InputAttributes                     │   │
│  │  (hereda todo + value, placeholder)                  │   │
│  │                                                     │   │
│  │  ┌─────────────────────────────────────────────┐   │   │
│  │  │                 HtmlElement                  │   │   │
│  │  │            (id, type)                        │   │   │
│  │  └─────────────────────────────────────────────┘   │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘

TODAS LAS PROPIEDADES Y MÉTODOS EN UN SOLO OBJETO
```

### ¿Por qué es problemático?

| Problema | Explicación |
|----------|-------------|
| **Violación de SRP** | `InputEvents` maneja atributos, eventos, y referencia al DOM |
| **Difícil de mantener** | Un cambio en `HtmlElement` afecta a todas las subclases |
| **Difícil de probar** | Crear un `InputEvents` requiere todos los parámetros de la cadena |
| **Acoplamiento fuerte** | Las clases no pueden reutilizarse independientemente |
| **Extensibilidad limitada** | Para añadir un nuevo tipo de evento, hay que modificar la jerarquía |

---

## Objetivo de la Tarea

> "Necesito que al final ustedes se creen una nueva clase. Pueden ponerle de nombre `InputElement` (tiene mucho sentido). Va a tener sus propiedades que van a ser una composición."

### Requisitos

1. **Aplicar composición** en lugar de herencia
2. **Crear una nueva clase** `InputElement` (o el nombre que prefieran)
3. **La nueva clase debe** tener propiedades que sean instancias de las clases independientes
4. **Mantener la misma interfaz pública** (los mismos métodos y propiedades que tenía `InputEvents`)
5. **La creación debe funcionar** con exactamente los mismos argumentos en la misma posición

### Estructura Esperada

```typescript
// Lo que deberías poder hacer DESPUÉS de refactorizar
const inputElement = new InputElement(
    'text-input',
    'input',
    'Current value',
    'Enter first name'
);

// Todo debe funcionar igual que antes
console.log(inputElement.value);
console.log(inputElement.placeholder);
inputElement.setFocus();
inputElement.setValue('New value');
```

---

## Pistas para la Refactorización

### Pista 1: Separar en Clases Independientes

Cada clase debe tener UNA responsabilidad:

```typescript
// ✅ Responsabilidad: Manejar el elemento HTML base (id, type)
class HtmlElement {
    constructor(public id: string, public type: HtmlType) {}
}

// ✅ Responsabilidad: Manejar atributos del input
class InputAttributes {
    constructor(public value: string, public placeholder: string) {}
}

// ✅ Responsabilidad: Manejar eventos/métodos del input
class InputEvents {
    setFocus(elementId: string): void {
        console.log(`Setting focus to element ${elementId}`);
    }
    
    getValue(attributes: InputAttributes): string {
        return attributes.value;
    }
    
    setValue(attributes: InputAttributes, value: string): void {
        attributes.value = value;
    }
}
```

### Pista 2: Crear Clase de Composición

```typescript
class InputElement {
    public htmlElement: HtmlElement;
    public attributes: InputAttributes;
    public events: InputEvents;
    
    constructor(id: string, type: HtmlType, value: string, placeholder: string) {
        this.htmlElement = new HtmlElement(id, type);
        this.attributes = new InputAttributes(value, placeholder);
        this.events = new InputEvents();
    }
    
    // Métodos que exponen la misma interfaz pública
    get id(): string { return this.htmlElement.id; }
    get type(): HtmlType { return this.htmlElement.type; }
    get value(): string { return this.attributes.value; }
    get placeholder(): string { return this.attributes.placeholder; }
    
    setFocus(): void {
        this.events.setFocus(this.htmlElement.id);
    }
    
    getValue(): string {
        return this.events.getValue(this.attributes);
    }
    
    setValue(value: string): void {
        this.events.setValue(this.attributes, value);
    }
}
```

### Pista 3: Métodos Delegados (Wrapper)

Para mantener la misma interfaz, necesitas "delegar" los métodos a las clases correspondientes:

```typescript
// En lugar de this directamente
inputElement.setFocus()  // Antes llamaba al método de InputEvents

// Después, debe llamar al método correspondiente en la clase compuesta
inputElement.events.setFocus(inputElement.htmlElement.id)
```

### Pista 4: Usar Getters para Propiedades

Para mantener el acceso directo a propiedades como `inputElement.value`:

```typescript
class InputElement {
    // ... propiedades internas
    
    get value(): string {
        return this.attributes.value;
    }
    
    set value(newValue: string) {
        this.attributes.value = newValue;
    }
}
```

---

## Solución Esperada (Estructura)

```typescript
(() => {
    type HtmlType = 'input' | 'select' | 'textarea' | 'radio';
    
    // ============================================
    // CLASES INDEPENDIENTES (Responsabilidad Única)
    // ============================================
    
    class HtmlElement {
        constructor(
            public id: string,
            public type: HtmlType
        ) {}
    }
    
    class InputAttributes {
        constructor(
            public value: string,
            public placeholder: string
        ) {}
    }
    
    class InputEvents {
        setFocus(id: string): void {
            console.log(`Setting focus to element ${id}`);
        }
        
        getValue(attributes: InputAttributes): string {
            return attributes.value;
        }
        
        setValue(attributes: InputAttributes, value: string): void {
            attributes.value = value;
        }
        
        setPlaceholder(attributes: InputAttributes, placeholder: string): void {
            attributes.placeholder = placeholder;
        }
    }
    
    // ============================================
    // CLASE DE COMPOSICIÓN
    // ============================================
    
    class InputElement {
        private htmlElement: HtmlElement;
        private attributes: InputAttributes;
        private events: InputEvents;
        
        constructor(id: string, type: HtmlType, value: string, placeholder: string) {
            this.htmlElement = new HtmlElement(id, type);
            this.attributes = new InputAttributes(value, placeholder);
            this.events = new InputEvents();
        }
        
        // Getters para propiedades (mantienen la interfaz pública)
        get id(): string { return this.htmlElement.id; }
        get type(): HtmlType { return this.htmlElement.type; }
        get value(): string { return this.attributes.value; }
        get placeholder(): string { return this.attributes.placeholder; }
        
        // Métodos públicos (delegados)
        setFocus(): void {
            this.events.setFocus(this.htmlElement.id);
        }
        
        getValue(): string {
            return this.events.getValue(this.attributes);
        }
        
        setValue(value: string): void {
            this.events.setValue(this.attributes, value);
        }
        
        setPlaceholder(placeholder: string): void {
            this.events.setPlaceholder(this.attributes, placeholder);
        }
    }
    
    // ============================================
    // USO (EXACTAMENTE IGUAL QUE ANTES)
    // ============================================
    
    const inputElement = new InputElement(
        'text-input',
        'input',
        'Current value',
        'Enter first name'
    );
    
    console.log({
        id: inputElement.id,
        type: inputElement.type,
        value: inputElement.getValue(),
        placeholder: inputElement.placeholder
    });
    
    inputElement.setFocus();
    inputElement.setValue('New value');
    console.log('After setValue:', inputElement.getValue());
})();
```

---

## Verificación de Resultados

### Antes y Después deben mostrar lo mismo

| Método/Propiedad | Salida esperada |
|------------------|-----------------|
| `inputElement.id` | `'text-input'` |
| `inputElement.type` | `'input'` |
| `inputElement.getValue()` | `'Current value'` |
| `inputElement.placeholder` | `'Enter first name'` |
| `inputElement.setFocus()` | `'Setting focus to element text-input'` |
| `inputElement.setValue('New value')` | (cambia el valor internamente) |
| `inputElement.getValue()` (después) | `'New value'` |

---

## Criterios de Evaluación

| Criterio | Puntos |
|----------|--------|
| Eliminar toda herencia (`extends`) | ⭐⭐⭐ |
| Crear clases con responsabilidad única | ⭐⭐⭐ |
| Implementar clase de composición | ⭐⭐⭐ |
| Mantener misma interfaz pública | ⭐⭐ |
| El código funciona exactamente igual | ⭐⭐⭐ |
| Código legible y ordenado | ⭐⭐ |

---

## Frases Clave del Instructor

> "No necesariamente este principio es lo que vamos a tener que usar siempre, pero es una recomendación para que nuestros elementos y clases sean más fáciles de leer y mantener."

> "Hay que aplicar el Principio de Responsabilidad Única y priorizar la composición frente a la herencia."

> "Si hace un verdadero dolor de cabeza tratar de seguir el hilo de creación de todo esto."

> "Ustedes van a terminar creando una clase que use composición. Es otro patrón muy usado allá afuera."

> "Pongan pausa al video. En la próxima clase voy a tener mi solución, pero necesito que de verdad intenten hacer esto por su cuenta."

---

## Resumen Rápido de la Sesión

| Aspecto                        | Detalle                                           |
| ------------------------------ | ------------------------------------------------- |
| **Archivo creado**             | `07-tarea.ts`                                     |
| **Jerarquía original**         | `HtmlElement` → `InputAttributes` → `InputEvents` |
| **Profundidad**                | 3 niveles de herencia                             |
| **Nuevo nombre de clase**      | `InputElement` (o el que prefieras)               |
| **Técnica principal**          | Composición sobre herencia                        |
| **Clases independientes**      | `HtmlElement`, `InputAttributes`, `InputEvents`   |
| **Clase de composición**       | Contiene instancias de las tres                   |
| **Interfaz pública**           | Debe mantenerse exactamente igual                 |
| **Parámetros del constructor** | 4: `(id, type, value, placeholder)`               |
| **Próximo paso**               | El instructor mostrará su solución                |