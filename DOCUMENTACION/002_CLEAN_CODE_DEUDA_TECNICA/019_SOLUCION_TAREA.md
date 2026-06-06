# Solución a la Tarea — Composición Aplicada a Elementos de Formulario

**Objetivos:**

- Presentar una solución viable para refactorizar la jerarquía de herencia
- Eliminar todas las extensiones (`extends`) entre clases
- Separar responsabilidades en clases independientes
- Crear una clase contenedora que aplique composición
- Mantener la misma interfaz pública y el mismo comportamiento
- Comprender diferentes enfoques posibles para la misma solución

---

## Solución Propuesta

### Paso 1: Simplificar `InputAttributes` (Eliminar Herencia)

```typescript
// ❌ ANTES - Extendía de HtmlElement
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

// ✅ DESPUÉS - Clase independiente, solo atributos
class InputAttributes {
    constructor(
        public value: string,
        public placeholder: string
    ) {}
}
```

> "Como ahora solo quiero que `InputAttributes` se encargue de los atributos, no voy a ocupar el `id`. El `id` simplemente se pedía en el constructor para poder llamar al `super`, el cual ya no es necesario."

### Paso 2: Simplificar `InputEvents` (Eliminar Herencia)

```typescript
// ❌ ANTES - Extendía de InputAttributes
class InputEvents extends InputAttributes {
    constructor(
        id: string,
        type: HtmlType,
        value: string,
        placeholder: string
    ) {
        super(id, type, value, placeholder);
    }
    
    setFocus(): void { /* ... */ }
    getValue(): string { /* ... */ }
    setValue(value: string): void { /* ... */ }
}

// ✅ DESPUÉS - Clase independiente, solo eventos
class InputEvents {
    // No necesita constructor ni propiedades propias
    constructor() {}
    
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
```

> "Realmente no necesito ninguna de estas propiedades. Son únicamente enviadas como argumentos para el `super`. Voy a borrar todos los argumentos."

### Paso 3: Crear Clase de Composición `InputElement`

```typescript
class InputElement {
    public htmlElement: HtmlElement;
    public attributes: InputAttributes;
    public events: InputEvents;
    
    constructor(
        public id: string,
        public type: HtmlType,
        public value: string,
        public placeholder: string
    ) {
        this.htmlElement = new HtmlElement(id, type);
        this.attributes = new InputAttributes(value, placeholder);
        this.events = new InputEvents();
    }
    
    // Métodos que mantienen la interfaz pública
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
```

---

## Código Completo de la Solución

```typescript
// Archivo: 07-tarea.ts (SOLUCIÓN)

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
        constructor() {}
        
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
        
        constructor(
            public id: string,
            public type: HtmlType,
            public value: string,
            public placeholder: string
        ) {
            this.htmlElement = new HtmlElement(id, type);
            this.attributes = new InputAttributes(value, placeholder);
            this.events = new InputEvents();
        }
        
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

## Estructura Resultante en Consola

### Antes (Herencia) - Objeto plano

```javascript
InputEvents {
    id: 'text-input',
    type: 'input',
    value: 'Current value',
    placeholder: 'Enter first name',
    // métodos en el prototipo
}
```

### Después (Composición) - Objeto estructurado

```javascript
InputElement {
    id: 'text-input',
    type: 'input',
    value: 'Current value',
    placeholder: 'Enter first name',
    htmlElement: HtmlElement { id: 'text-input', type: 'input' },
    attributes: InputAttributes { value: 'Current value', placeholder: 'Enter first name' },
    events: InputEvents {}
}
```

> "Es mucho más ordenado. Esto es el mismo patrón que vemos en muchas librerías."

---

## Enfoque Alternativo (Composición por Referencia)

### Código Alternativo

```typescript
// Enfoque alternativo (pasando instancias ya creadas)
class InputElementAlt {
    constructor(
        public htmlElement: HtmlElement,
        public attributes: InputAttributes,
        public events: InputEvents
    ) {}
}

// Uso
const html = new HtmlElement('text-input', 'input');
const attrs = new InputAttributes('Current value', 'Enter first name');
const events = new InputEvents();

const input = new InputElementAlt(html, attrs, events);
```

### Advertencia sobre este enfoque

> "Si ustedes hacen modificaciones a las instancias de la clase que están mandando aquí, cambiaría los valores propiamente de la clase porque pasan por referencia."

```typescript
// ⚠️ CUIDADO: Paso por referencia
const html = new HtmlElement('text-input', 'input');
const attrs = new InputAttributes('Current value', 'Enter first name');
const events = new InputEvents();

const input1 = new InputElementAlt(html, attrs, events);
const input2 = new InputElementAlt(html, attrs, events);

// Si modificamos attrs desde input1...
input1.attributes.value = 'Modified';

// input2 también se ve afectado (misma referencia)
console.log(input2.attributes.value); // 'Modified'
```

**Solución para evitar esto:** Clonar los objetos en el constructor.

```typescript
class InputElementSafe {
    constructor(
        htmlElement: HtmlElement,
        attributes: InputAttributes,
        events: InputEvents
    ) {
        // Clonar para evitar modificaciones externas
        this.htmlElement = new HtmlElement(htmlElement.id, htmlElement.type);
        this.attributes = new InputAttributes(attributes.value, attributes.placeholder);
        this.events = events; // Los eventos no tienen estado, es seguro
    }
}
```

---

## Comparativa de Enfoques

| Aspecto | Herencia (Original) | Composición (Mi solución) | Composición (Alternativa) |
|---------|--------------------|--------------------------|--------------------------|
| **extends** | Sí ❌ | No ✅ | No ✅ |
| **SRP aplicado** | No | Sí | Sí |
| **Constructor igual** | Sí | Sí (con delegación) | No (recibe instancias) |
| **Paso por referencia** | N/A | No (crea nuevas instancias) | Sí (peligro potencial) |
| **Legibilidad** | Baja | Alta | Media |
| **Mantenibilidad** | Baja | Alta | Alta |

---

## Reflexión Final

> "La solución que planteo no es la única. Puede que más de uno de ustedes tenga soluciones diferentes, inclusive mejores que la mía."

### Lo importante de aprender

| Concepto | Aplicación en el ejercicio |
|----------|---------------------------|
| **Composición sobre herencia** | Reemplazar `extends` por propiedades que contienen instancias |
| **Responsabilidad Única** | Cada clase maneja un aspecto específico |
| **Delegación** | Los métodos de `InputElement` delegan a las clases internas |
| **Aislamiento** | Las clases internas no se conocen entre sí |

> "Este es el mismo patrón que nosotros vemos en muchas librerías. Los elementos tienen una composición de propiedades que a su vez son objetos con sus propias responsabilidades."

---

## Resumen Rápido de la Solución

| Aspecto                        | Detalle                                                      |
| ------------------------------ | ------------------------------------------------------------ |
| **Clases independientes**      | `HtmlElement`, `InputAttributes`, `InputEvents`              |
| **Herencia eliminada**         | Ninguna clase usa `extends`                                  |
| **Clase de composición**       | `InputElement`                                               |
| **Propiedades internas**       | `htmlElement`, `attributes`, `events`                        |
| **Parámetros del constructor** | `(id, type, value, placeholder)` - sin cambios               |
| **Métodos públicos**           | `setFocus()`, `getValue()`, `setValue()`, `setPlaceholder()` |
| **Delegación**                 | Los métodos llaman a `events` correspondiente                |
| **Comportamiento**             | 100% idéntico al original                                    |
| **Legibilidad**                | ✅ Mucho mejor                                                |
| **Mantenibilidad**             | ✅ Mucho mejor                                                |