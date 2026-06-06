# Principio DRY (Don't Repeat Yourself) — Evitar Duplicación de Código

**Objetivos:**

- Comprender el principio DRY y su importancia en el código limpio
- Identificar duplicación de código incluso cuando no es obvia (copia y pega)
- Reconocer que múltiples validaciones similares violan DRY
- Centralizar lógica repetida en métodos reutilizables
- Entender que DRY facilita el mantenimiento y las pruebas
- Diferenciar entre duplicación accidental y duplicación intencional

---

## Definición del Principio DRY

### Significado

> "DRY viene de las siglas en inglés Don't Repeat Yourself. El principio DRY no es más que evitar tener duplicidad de nuestro código."

| Sigla | Significado |
|-------|-------------|
| **D** | Don't |
| **R** | Repeat |
| **Y** | Yourself |

### ¿Por qué es importante?

> "La duplicidad de nuestro código lleva a muchos problemas. Si tenemos dos lugares para mantener nuestro código, podemos tener 3, 4, 5 veces el mismo código en lugares diferentes. Eso es un problema."

**Consecuencias de violar DRY:**

| Problema | Explicación |
|----------|-------------|
| Mantenimiento múltiple | Un cambio debe hacerse en N lugares |
| Inconsistencias | Fácil olvidar actualizar todas las copias |
| Pruebas duplicadas | Mismo código probado múltiples veces |
| Mayor superficie de bugs | Más líneas = más posibilidad de errores |
| Dificultad de refactorización | Cambios estructurales afectan muchas áreas |

---

## Beneficios de Aplicar DRY

> "Si perfeccionas las pruebas, es más fácil probar una única función, un único código, que va a probar todas las piezas de código que son literalmente iguales."

| Beneficio | Explicación |
|-----------|-------------|
| **Centralización** | Un solo lugar para mantener la lógica |
| **Mantenibilidad** | Cambiar una vez, afecta todo |
| **Testabilidad** | Probar una función vs probar N copias |
| **Consistencia** | Comportamiento idéntico en toda la aplicación |
| **Legibilidad** | Menos código redundante = más fácil de leer |

> "Ayuda a centralizar los procesos, haciéndolos más fáciles de mantener. Aplicar el principio DRY usualmente lleva a hacer una refactorización en nuestro código."

---

## Cuándo Aplicar DRY

### Señal de Alerta: Copiar y Pegar

> "En el momento en que ustedes copian y pegan código de otro lugar, significa que esto podría refactorizarse para evitar tener que repetirlo nuevamente."

```typescript
// ❌ SEÑAL DE ALERTA - Código copiado y pegado
function validateProduct(product: Product): boolean {
    if (!product.name) throw new Error('Name is required');
    if (product.price <= 0) throw new Error('Price must be positive');
    if (!product.size) throw new Error('Size is required');
    return true;
}

function validateOrder(order: Order): boolean {
    // Mismas validaciones, copiadas y pegadas
    if (!order.productName) throw new Error('Name is required');
    if (order.totalPrice <= 0) throw new Error('Price must be positive');
    if (!order.productSize) throw new Error('Size is required');
    return true;
}
```

### DRY no es A Priori

> "Muchas veces saber cuándo aplicar el principio DRY no está en aparente de entrada. Cuando estamos escribiendo alguna función, puede que lo hagamos y funcione todo bien, pero de repente llegamos a un punto donde copiamos y pegamos código."

| Momento | Acción recomendada |
|---------|-------------------|
| **Primera vez** | Escribir la lógica donde se necesita |
| **Segunda vez** | Considerar extraer a función |
| **Tercera vez** | **Definitivamente** extraer a función |

---

## Ejercicio Práctico: Violación de DRY en una Clase

### Configuración Inicial

```typescript
// Archivo: 05-dry.ts

(() => {
    type Size = 'S' | 'M' | 'L' | 'XL';
    
    class Product {
        constructor(
            public name: string,
            public price: number = 0,
            public size: Size = '' as Size
        ) {}
        
        toString(): string {
            return `${this.name}, ${this.price}, ${this.size}`;
        }
    }
    
    const bluePants = new Product('Blue Large Pants');
    console.log(bluePants.toString());
})();
```

### Evolución del Problema

**Paso 1: Añadir validación de `name`**

```typescript
// ❌ PRIMERA VALIDACIÓN
toString(): string {
    if (!this.name || this.name.length === 0) {
        throw new Error('Name is empty');
    }
    return `${this.name}, ${this.price}, ${this.size}`;
}
```

**Paso 2: Añadir validación de `price`**

```typescript
// ❌ SEGUNDA VALIDACIÓN (comienza la duplicación de patrón)
toString(): string {
    if (!this.name || this.name.length === 0) {
        throw new Error('Name is empty');
    }
    if (this.price <= 0) {
        throw new Error('Price is empty or zero');
    }
    return `${this.name}, ${this.price}, ${this.size}`;
}
```

**Paso 3: Añadir validación de `size`**

```typescript
// ❌ TERCERA VALIDACIÓN (DRY violado claramente)
toString(): string {
    if (!this.name || this.name.length === 0) {
        throw new Error('Name is empty');
    }
    if (this.price <= 0) {
        throw new Error('Price is empty or zero');
    }
    if (!this.size || this.size.length === 0) {
        throw new Error('Size is empty');
    }
    return `${this.name}, ${this.price}, ${this.size}`;
}
```

> "Si el día de mañana viene una nueva propiedad (sea string, número, booleano), voy a tener que empezar a crear un montón de decisiones y un montón de condiciones aquí."

---

## El Problema Identificado

### Patrón Duplicado

```typescript
// Este patrón se repite para cada propiedad:
if (!this.propiedad || this.propiedad.length === 0) {
    throw new Error('Propiedad is empty');
}
// O para números:
if (this.propiedad <= 0) {
    throw new Error('Propiedad is empty or zero');
}
```

### ¿Por qué es una violación de DRY?

| Aspecto | Problema |
|---------|----------|
| **Validación de strings** | Misma lógica para `name`, `size`, y futuras propiedades |
| **Validación de números** | Misma lógica para `price` y futuras propiedades numéricas |
| **Nuevas propiedades** | Cada nueva propiedad requiere copiar el patrón |
| **`toString()`** | Está haciendo más que su responsabilidad (validación) |

> "Todas estas validaciones, en primera instancia, deberían estar centralizadas en otro lugar. `toString()` debería simplemente llamar a un método que diga 'está listo para usarse'."

---

## La Trampa: Duplicación No Obvia

> "Hay veces que no es tan obvio. Muchas veces podríamos decir 'bueno, yo ahora tengo otro método'... cuando ustedes llegan y copian y pegan esto en otro método y ese otro método también tiene que hacer estas validaciones, ahí queda mucho más claro que estoy duplicando código."

```typescript
// Escenario que revela DRY violado
class Product {
    // ... propiedades
    
    toString(): string {
        // Validaciones A, B, C
        // Formateo
    }
    
    toJSON(): object {
        // ¡Mismas validaciones copiadas!
        // Validaciones A, B, C (duplicadas)
        return { name: this.name, price: this.price, size: this.size };
    }
    
    saveToDatabase(): void {
        // ¡Mismas validaciones otra vez!
        // Validaciones A, B, C (triplicadas)
        // Guardar en BD
    }
}
```

> "Cuando tienes que copiar y pegar muchas veces este mismo código, es una señal clara de que necesitas aplicar DRY."

---

## Solución Anticipada (Vista Previa)

### Enfoque Centralizado

```typescript
// ✅ Lo que buscaremos en la próxima clase
class Product {
    constructor(
        public name: string,
        public price: number = 0,
        public size: Size = '' as Size
    ) {}
    
    // Método centralizado de validación
    private validate(): void {
        this.validateString(this.name, 'Name');
        this.validateNumber(this.price, 'Price');
        this.validateString(this.size, 'Size');
    }
    
    private validateString(value: string, fieldName: string): void {
        if (!value || value.length === 0) {
            throw new Error(`${fieldName} is empty`);
        }
    }
    
    private validateNumber(value: number, fieldName: string): void {
        if (value <= 0) {
            throw new Error(`${fieldName} must be positive`);
        }
    }
    
    toString(): string {
        this.validate();  // Una sola llamada
        return `${this.name}, ${this.price}, ${this.size}`;
    }
}
```

---

## Técnicas para Aplicar DRY

| Técnica | Aplicación |
|---------|------------|
| **Extraer función** | Mover lógica repetida a una función auxiliar |
| **Clase base** | Validaciones comunes en clase padre |
| **Utilidades** | Funciones helpers reutilizables (ej: `validateString`) |
| **Composición** | Delegar validación a objetos especializados |
| **Decoradores** | (TypeScript) Anotaciones para validación automática |

---

## Frases Clave del Instructor

> "Si quieres ser un programador productivo, es forzoso poder escribir un código legible."

> "El principio DRY no tiene nada de ciencia, no es ningún secreto de estado."

> "La duplicidad de nuestro código lleva a muchos problemas. Esto del Clean Code es muy lógico."

> "En el momento en que ustedes copian y pegan código de otro lugar, significa que esto podría refactorizarse."

> "Cuando tienes que copiar y pegar muchas veces este mismo código, es una señal clara de que necesitas aplicar DRY."

> "El `toString()` debería simplemente llamar a un método que diga 'esto ya está listo para usarse'."

---

## Resumen Rápido de la Sesión

| Aspecto                   | Detalle                                               |     |                              |
| ------------------------- | ----------------------------------------------------- | --- | ---------------------------- |
| **Archivo creado**        | `05-dry.ts`                                           |     |                              |
| **DRY significa**         | Don't Repeat Yourself                                 |     |                              |
| **Problema que resuelve** | Duplicación de código                                 |     |                              |
| **Señal de alerta**       | Copiar y pegar código                                 |     |                              |
| **Ejemplo del ejercicio** | Validaciones repetidas en `toString()`                |     |                              |
| **Propiedades validadas** | `name` (string), `price` (number), `size` (string)    |     |                              |
| **Patrón duplicado**      | `if (!prop                                            |     | prop.length === 0)` repetido |
| **Consecuencia**          | Cada nueva propiedad requiere nueva validación manual |     |                              |
| **Solución propuesta**    | Centralizar validaciones en método `validate()`       |     |                              |
| **Próxima clase**         | Implementar la solución DRY                           |     |                              |