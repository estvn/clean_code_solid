# Simplificación de Funciones — Eliminación de `else` y Uso de Condiciones Ternarias

**Objetivos:**

- Priorizar la simplicidad como atributo primordial de una función
- Mantener funciones de tamaño reducido (menos de 20 líneas como referencia)
- Evitar el uso de `else` cuando no sea estrictamente necesario
- Usar retornos tempranos (early returns) para reducir anidamiento
- Aplicar el operador ternario como alternativa compacta a if-else
- Reducir la profundidad de indentación para mejorar legibilidad

---

## Recomendaciones para Funciones Limpias

### 1. Simplicidad ante todo

> "Se prioriza que la simplicidad de la función sea lo primordial. Entre más simple sea la función, mucho mejor. Queremos funciones que sean fáciles de leer."

### 2. Tamaño reducido

> "Nuestras funciones no deben crecer. Cuando las funciones tienen muchas líneas de código, significa que esa función hace más de lo que debería hacer."

| Referencia | Límite sugerido |
|------------|-----------------|
| Libro "Clean Code" (Robert Martin) | Menos de 20 líneas |
| Práctica común | Si supera 20-30 líneas, refactorizar |

> "Aunque ese número es difícil de atinar, no es que vamos a estar contando las líneas. Pero cuando ustedes miren funciones muy grandes, tratemos de delegar responsabilidades a otras funciones."

### 3. Funciones de una sola línea (con balance)

> "Hay programadores que pueden resolver un problema con una sola línea de código. Pero tenemos que tener un balance. Si hacemos una función muy difícil de leer para ganarnos unas cuantas milésimas de segundo, nos vamos a complicar la existencia al día de mañana."

| Enfoque | Riesgo | Recomendación |
|---------|--------|---------------|
| Una línea críptica | Difícil de mantener | Evitar |
| Una línea clara | Excelente | Buscar este equilibrio |

### 4. Evitar el uso de `else`

> "Evitar el uso del `else` a menos de que sea estrictamente necesario."

### 5. Priorizar condiciones ternarias

> "Tratemos de priorizar el uso de la condición ternaria hasta donde sea posible."

---

## Ejercicio Práctico: Refactorización de `getPaymentAmount`

### Código Original (Problemático)

```typescript
// ❌ CÓDIGO ORIGINAL - Múltiples problemas
function getPaymentAmount(employee: any): number {
    let result: number;
    
    if (employee.isDead) {
        result = 1500;
    } else {
        if (employee.isSeparated) {
            result = 2500;
        } else {
            if (employee.isRetired) {
                result = 3000;
            } else {
                result = 4000;
            }
        }
    }
    
    return result;
}
```

**Problemas identificados:**

| Problema | Explicación |
|----------|-------------|
| `let result` | Variable mutable innecesaria |
| Múltiples `else` anidados | Profundidad de indentación excesiva |
| Difícil de leer | La lógica simple se vuelve confusa |
| Violación de early return | No usa retornos tempranos |

---

## Paso 1: Eliminar `else` con Retornos Tempranos

```typescript
// ✅ PASO 1 - Early returns
function getPaymentAmount(employee: any): number {
    if (employee.isDead) {
        return 1500;
    }
    
    if (employee.isSeparated) {
        return 2500;
    }
    
    if (employee.isRetired) {
        return 3000;
    }
    
    return 4000;
}
```

> "Si la persona está muerta, no tiene sentido que haga el `else`. No necesito la variable `result`. Directamente puedo poner `return` y hasta ahí llega el asunto. El `return` va a hacer que inmediatamente se salga de la función, ya no hay nada más que hacer."

**Ventajas de este enfoque:**

| Antes | Después |
|-------|---------|
| Anidamiento profundo | Lineal, plano |
| Variable `result` mutable | Retornos directos |
| El `else` final es implícito | Estructura clara |

---

## Paso 2: Usar Operador Ternario para Condiciones Finales

```typescript
// ✅ PASO 2 - Ternario para la última condición
function getPaymentAmount(employee: any): number {
    if (employee.isDead) {
        return 1500;
    }
    
    if (employee.isSeparated) {
        return 2500;
    }
    
    // Ternario: si está retirado → 3000, si no → 4000
    return employee.isRetired ? 3000 : 4000;
}
```

> "¿Cómo hago para resumir esta línea? Hago un `return` y pregunto: si está retirado, entonces 3000, caso contrario 4000. Esto es un condicional ternario. Tiene como objetivo verse como un `if` corto."

**Sintaxis del operador ternario:**

```typescript
// condición ? valor_si_true : valor_si_false
const resultado = condition ? valueIfTrue : valueIfFalse;
```

---

## Paso 3: Reducir al Máximo (Versión Final)

```typescript
// ✅ VERSIÓN FINAL - Máxima claridad
function getPaymentAmount(employee: any): number {
    if (employee.isDead) return 1500;
    if (employee.isSeparated) return 2500;
    return employee.isRetired ? 3000 : 4000;
}
```

> "Si en la instrucción `if` únicamente tiene una línea, las llaves son opcionales. Podemos colocarlo de esta manera y aún así el código queda bastante claro."

**Comparativa visual:**

```typescript
// Versión original (anidada)
function getPaymentAmount(employee: any): number {
    let result: number;
    if (employee.isDead) {
        result = 1500;
    } else {
        if (employee.isSeparated) {
            result = 2500;
        } else {
            if (employee.isRetired) {
                result = 3000;
            } else {
                result = 4000;
            }
        }
    }
    return result;
}

// Versión refactorizada (limpia)
function getPaymentAmount(employee: any): number {
    if (employee.isDead) return 1500;
    if (employee.isSeparated) return 2500;
    return employee.isRetired ? 3000 : 4000;
}
```

---

## Paso 4: Mejora con TypeScript (Tipado)

```typescript
// ✅ CON TIPADO COMPLETO
interface Employee {
    isDead: boolean;
    isRetired: boolean;
    isSeparated: boolean;
}

function getPaymentAmount(employee: Employee): number {
    if (employee.isDead) return 1500;
    if (employee.isSeparated) return 2500;
    return employee.isRetired ? 3000 : 4000;
}
```

> "Si estamos trabajando en TypeScript, usemos los tipos. Especificar el tipo de retorno nos ayuda a evitar errores."

---

## Análisis de Profundidad de Indentación

### Comparativa

| Versión | Nivel máximo de indentación | Líneas de código | Legibilidad |
|---------|----------------------------|------------------|-------------|
| Original | 4 niveles | 15 | ❌ Mala |
| Paso 1 | 2 niveles | 11 | ✅ Buena |
| Paso 2 | 2 niveles | 9 | ✅ Muy buena |
| Paso 3 | 1 nivel | 4 | ✅ Excelente |

> "Si hay muchas indentaciones, significa que hay código que nosotros podríamos refactorizar como lo que estamos haciendo."

---

## El Operador Ternario en Profundidad

### Cuándo Usarlo

```typescript
// ✅ BUENO - Ternario simple y claro
const discount = user.isPremium ? 0.2 : 0.1;

// ✅ BUENO - Ternario en return
return isRetired ? 3000 : 4000;
```

### Cuándo NO Usarlo

```typescript
// ❌ MALO - Ternario anidado (difícil de leer)
const result = a ? b : c ? d : e;

// ❌ MALO - Ternario con efectos secundarios
isValid ? saveData() : showError();  // Preferir if-else para acciones

// ✅ MEJOR - Usar if-else para acciones
if (isValid) {
    saveData();
} else {
    showError();
}
```

### Preferencias Personales (con paréntesis)

> "Hay personas, me incluyo, que a veces se sienten más cómodos poniéndole paréntesis al ternario. Aunque estoy añadiendo un poquito más de código, la mente lo ve claramente como una condicional."

```typescript
// Con paréntesis (más explícito)
return (employee.isRetired ? 3000 : 4000);

// Sin paréntesis (más conciso)
return employee.isRetired ? 3000 : 4000;
```

---

## Ejemplo Alternativo (sin ternario)

> "Si ustedes no quieren usar el ternario para estas últimas condiciones, también podrían hacer `if (employee.isRetired) return 3000` y si llega al final sabemos que es 4000."

```typescript
// ✅ Alternativa válida (sin ternario)
function getPaymentAmount(employee: Employee): number {
    if (employee.isDead) return 1500;
    if (employee.isSeparated) return 2500;
    if (employee.isRetired) return 3000;
    return 4000;
}
```

> "Honestamente me gusta más con el ternario, pero una aplicación tal vez la dejaría de esta manera para que sea bien fácil de leer."

---

## Resumen de Técnicas Aplicadas

| Técnica | Aplicación | Beneficio |
|---------|------------|-----------|
| **Early return** | Salir inmediatamente cuando se cumple condición | Reduce anidamiento |
| **Eliminar `else`** | Reemplazar con retornos tempranos | Código más plano |
| **Operador ternario** | Condiciones simples de dos vías | Concisión sin pérdida de claridad |
| **Eliminar llaves** | En `if` de una sola línea | Reduce ruido visual |
| **Tipado fuerte** | Interface `Employee` + tipo de retorno | Seguridad y documentación |

---

## Frases Clave del Instructor

> "Se prioriza que la simplicidad de la función sea lo primordial. Entre más simple sea la función, mucho mejor."

> "Cuando las funciones tienen muchas líneas de código, significa que esa función hace más de lo que debería hacer."

> "Si la persona está muerta, no tiene sentido que haga el `else`."

> "Si hay muchas indentaciones, significa que hay código que podríamos refactorizar."

> "Si estamos trabajando en TypeScript, usemos los tipos."

> "Líganme ustedes: ¿qué es más fácil de leer, todo este código o este código?"

---

## Resumen Rápido de la Sesión

| Aspecto                        | Detalle                                                  |
| ------------------------------ | -------------------------------------------------------- |
| **Simplicidad**                | Característica primordial de una función limpia          |
| **Tamaño recomendado**         | Menos de 20 líneas (Clean Code)                          |
| **`else`**                     | Evitar cuando sea posible, usar early returns            |
| **Early return**               | Salir de la función tan pronto como se sepa el resultado |
| **Operador ternario**          | `condición ? valor_true : valor_false`                   |
| **Profundidad de indentación** | Máximo 2 niveles ideal, 1 nivel excelente                |
| **Función original**           | 15 líneas, 4 niveles de anidamiento                      |
| **Función refactorizada**      | 4 líneas, 1 nivel de anidamiento                         |
| **Técnica clave**              | Retornos tempranos + ternario                            |
| **Tipo de retorno**            | Siempre especificar en TypeScript                        |