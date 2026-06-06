# Aplicando DRY con Reflection en TypeScript

**Objetivos:**

- Aplicar el principio DRY para eliminar validaciones duplicadas en una clase
- Usar `for...in` para iterar dinámicamente sobre las propiedades de un objeto
- Utilizar `typeof` y propiedad computada (`this[key]`) para determinar tipos en tiempo de ejecución
- Centralizar la lógica de validación en un método reutilizable
- Separar responsabilidades: validación vs formateo vs presentación
- Evaluar trade-offs entre simplicidad y flexibilidad

---

## Contexto del Ejercicio

### Código Original con Violación de DRY

```typescript
// Archivo: 05-dry.ts

type Size = 'S' | 'M' | 'L' | 'XL';

class Product {
    constructor(
        public name: string = '',
        public price: number = 0,
        public size: Size = '' as Size,
        public inStock: boolean = false
    ) {}
    
    toString(): string {
        // ❌ Validaciones duplicadas (violación de DRY)
        if (!this.name || this.name.length === 0) {
            throw new Error('Name is empty');
        }
        if (this.price <= 0) {
            throw new Error('Price is zero or negative');
        }
        if (!this.size || this.size.length === 0) {
            throw new Error('Size is empty');
        }
        
        return `${this.name}, ${this.price}, ${this.size}`;
    }
}
```

> "Lo que quiero que ustedes observen es que estamos duplicando `esto`, `esto` y `esto`. Si al día de mañana tenemos una nueva propiedad, tendríamos que agregar una nueva validación."

---

## Solución DRY: Validación Dinámica con Reflection

### Paso 1: Usar `for...in` para Iterar Propiedades

```typescript
// ✅ Iterar sobre todas las propiedades de la instancia
toString(): string {
    for (const key in this) {
        console.log(key);  // name, price, size, inStock
    }
    return `${this.name}, ${this.price}, ${this.size}`;
}
```

> "Si yo hago `for (const key in this)` e imprimo `key`, tengo `name`, `price`, `size`, y si tuviera una nueva propiedad, también aparecería."

### Paso 2: Obtener Tipos con `typeof`

```typescript
toString(): string {
    for (const key in this) {
        const value = this[key];
        const type = typeof value;
        console.log(`${key}: ${type}`);
    }
    return `${this.name}, ${this.price}, ${this.size}`;
}

// Salida:
// name: string
// price: number
// size: string
// inStock: boolean
```

> "Usando `typeof` puedo saber qué tipo de dato contiene cada propiedad. `this[key]` es una propiedad computada."

### Paso 3: Validar Según el Tipo de Dato

```typescript
toString(): string {
    for (const key in this) {
        const value = this[key];
        const type = typeof value;
        
        switch (type) {
            case 'string':
                // Validación para strings (incluye size)
                if ((value as string).length === 0) {
                    throw new Error(`${key} is empty`);
                }
                break;
                
            case 'number':
                // Validación para números
                if ((value as number) <= 0) {
                    throw new Error(`${key} is zero or negative`);
                }
                break;
                
            case 'boolean':
                // Los booleanos no requieren validación de "vacío"
                break;
                
            default:
                throw new Error(`Type ${type} is not supported for ${key}`);
        }
    }
    
    return `${this.name}, ${this.price}, ${this.size}`;
}
```

> "Si es un string, valido que no esté vacío. Si es un número, valido que sea mayor a 0. Si es un booleano, no necesito validar nada."

### Manejo de TypeScript: Casteo de Tipos

> "TypeScript no está seguro de que `value` sea un string, aunque estamos en el caso `string`. Podemos castearlo."

```typescript
// Opción 1: Casteo con 'as'
if ((value as string).length === 0) { }

// Opción 2: Convertir a string (no recomendado)
if (String(value).length === 0) { }

// Opción 3: Validación de tipo más estricta
if (typeof value === 'string' && value.length === 0) { }
```

---

## Paso 4: Extraer Validación a Método Separado

### Aplicando SRP

```typescript
class Product {
    constructor(
        public name: string = '',
        public price: number = 0,
        public size: Size = '' as Size,
        public inStock: boolean = false
    ) {}
    
    // Método centralizado de validación (DRY aplicado)
    private isProductReady(): boolean {
        for (const key in this) {
            const value = this[key];
            const type = typeof value;
            
            switch (type) {
                case 'string':
                    if ((value as string).length === 0) {
                        throw new Error(`${key} is empty`);
                    }
                    break;
                    
                case 'number':
                    if ((value as number) <= 0) {
                        throw new Error(`${key} is zero or negative`);
                    }
                    break;
                    
                case 'boolean':
                    // No se valida, puede ser true o false
                    break;
                    
                default:
                    throw new Error(`Type ${type} is not supported for ${key}`);
            }
        }
        return true;
    }
    
    toString(): string {
        // Una sola línea de validación
        if (!this.isProductReady()) {
            return ''; // Nunca llega aquí porque isProductReady lanza error
        }
        return `${this.name}, ${this.price}, ${this.size}`;
    }
}
```

> "El `toString()` queda mucho más fácil. Podemos llamar a este método cada vez que queramos asegurarnos de que el producto esté cargado."

---

## Beneficios de esta Refactorización

### Antes vs Después

| Aspecto | Antes | Después |
|---------|-------|---------|
| **Nuevas propiedades** | Agregar validación manual | Automático (for...in) |
| **Mantenimiento** | Cambiar N lugares | Cambiar 1 lugar |
| **`toString()` responsabilidad** | Validación + formateo | Solo formateo |
| **Reusabilidad** | No | `isProductReady()` reusable |

### Escalabilidad

```typescript
// Si añadimos 10 nuevas propiedades...
class Product {
    constructor(
        public name: string,
        public price: number,
        public size: Size,
        public color: string,      // ← Nueva
        public brand: string,      // ← Nueva
        public weight: number,     // ← Nueva
        public height: number,     // ← Nueva
        public width: number,      // ← Nueva
        public sku: string,        // ← Nueva
        public barcode: string,    // ← Nueva
        public category: string,   // ← Nueva
        public isFeatured: boolean // ← Nueva
    ) {}
    
    // ✅ El mismo código funciona para todas
    // ❌ Sin DRY: 13 validaciones manuales (¡13!)
}
```

---

## Trade-offs y Consideraciones

### ¿Cuándo NO usar esta aproximación?

| Situación | Recomendación |
|-----------|---------------|
| Clase con 3-4 propiedades | Los `if` manuales pueden ser más legibles |
| Validaciones personalizadas por propiedad | Necesitas lógica específica, no genérica |
| Equipo con menos experiencia | Reflection puede ser confuso |
| Rendimiento crítico | Reflection tiene overhead mínimo, pero existe |

> "Más de uno va a decir: 'este código está bastante mal, no debería estar aquí'. Y sí efectivamente, si solo lo tuviéramos aquí posiblemente no está tan mal. Pero esta implementación se va a aplicar para todos los tipos de datos. Si tengo 50 strings, 60 números en mi clase, el código no sería más grande."

### El Equilibrio

```typescript
// Para clases pequeñas: simplicidad > DRY extremo
class SmallProduct {
    constructor(public name: string, public price: number) {}
    
    isValid(): boolean {
        // Simple, claro, suficiente
        return this.name.length > 0 && this.price > 0;
    }
}

// Para clases grandes o que cambian frecuentemente: DRY > simplicidad
class LargeProduct {
    // ... muchas propiedades
    private validateWithReflection(): void { /* ... */ }
}
```

---

## Mejora Adicional: Validaciones por Tipo Personalizadas

```typescript
type ValidationRule = {
    minLength?: number;
    maxLength?: number;
    minValue?: number;
    maxValue?: number;
    required?: boolean;
};

class Product {
    private validationRules: Record<string, ValidationRule> = {
        name: { minLength: 1, maxLength: 100, required: true },
        price: { minValue: 0.01, required: true },
        size: { required: true },
        sku: { minLength: 8, maxLength: 8 }
    };
    
    private isProductReady(): boolean {
        for (const key in this) {
            const value = this[key];
            const rule = this.validationRules[key];
            if (!rule) continue;
            
            if (rule.required && !value) {
                throw new Error(`${key} is required`);
            }
            
            if (typeof value === 'string') {
                if (rule.minLength && value.length < rule.minLength) {
                    throw new Error(`${key} must be at least ${rule.minLength} chars`);
                }
            }
            
            if (typeof value === 'number') {
                if (rule.minValue && value < rule.minValue) {
                    throw new Error(`${key} must be at least ${rule.minValue}`);
                }
            }
        }
        return true;
    }
}
```

---

## Frases Clave del Instructor

> "Lo que quiero que ustedes observen es que estamos duplicando `esto`, `esto` y `esto`."

> "La idea es que sea fácil de leer, pero también importante tener un código que sea aplicable a la mayor cantidad de ejercicios."

> "Si al día de mañana tenemos una nueva propiedad, tendríamos que agregar una nueva validación."

> "El `toString()` no debería hacer las evaluaciones de si el objeto está cargado, no es su objetivo."

> "Este código no debería existir dentro del `toString()`, pero esta validación puede ser necesaria en otros métodos."

> "Esto es una simple idea. No quiere decir que así tienen que hacerlo siempre, pero lo que buscamos es no tener duplicidad en nuestro código."

---

## Resumen Rápido de la Sesión

| Aspecto                       | Detalle                                      |
| ----------------------------- | -------------------------------------------- |
| **Técnica principal**         | Reflection con `for...in` y `typeof`         |
| **Propiedad computada**       | `this[key]` para acceder dinámicamente       |
| **Tipos validados**           | `string`, `number`, `boolean`                |
| **Strings**                   | Validar `length === 0`                       |
| **Números**                   | Validar `<= 0`                               |
| **Booleanos**                 | Sin validación necesaria                     |
| **Nuevo método**              | `isProductReady()` centraliza validación     |
| **`toString()` simplificado** | Solo formatea, no valida                     |
| **Escalabilidad**             | Soporta N propiedades sin cambios            |
| **Trade-off**                 | Reflection vs simplicidad en clases pequeñas |