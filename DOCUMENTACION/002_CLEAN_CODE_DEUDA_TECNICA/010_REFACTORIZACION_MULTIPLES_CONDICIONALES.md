# Tarea Práctica: Refactorización de Funciones con Múltiples Condicionales

**Objetivos:**

- Aplicar técnicas de refactorización para eliminar `else` y reducir anidamiento
- Implementar retornos tempranos (early returns) en funciones de validación
- Usar estructuras de datos (arrays, objetos, Map) para reemplazar condicionales múltiples
- Eliminar indentación excesiva (buscar 0-1 niveles de anidamiento)
- Mantener el mismo comportamiento después de la refactorización
- Configurar el proyecto para verificar resultados en consola

---

## Configuración del Proyecto para la Tarea

### Creación del Archivo

```bash
# En la carpeta source/clean-code/
04-homework.ts
```

### Configuración para Visualizar Resultados

```typescript
// Archivo: main.ts (importar el homework)
import './clean-code/04-homework';

// Luego ejecutar:
// yarn dev
// Abrir navegador → Herramientas de desarrollo → Consola
```

> "Vamos a `main.ts` y vamos a importar todo lo que se va a encontrar dentro de `clean-code/04-homework`. Guardamos cambios y echamos a andar el proyecto con `yarn dev`."

### Verificación Inicial

```bash
yarn dev
# Abrir http://localhost:3000 (o el puerto que indique)
# Herramientas de desarrollo → Consola
```

**Resultado esperado antes de refactorizar:**

```
Es una fruta roja: true   (cereza)
Es una fruta roja: false  (piña)
Working steps: ...
```

---

## Contenido de la Tarea (04-homework.ts)

```typescript
// Archivo: 04-homework.ts

(() => {
    // ============================================
    // EJERCICIO 1: Validación de colores de frutas
    // ============================================
    
    type FruitColor = 'red' | 'yellow' | 'purple';
    
    function isRedFruit(fruit: string): boolean {
        // TODO: Refactorizar - evitar else y múltiples if
        if (fruit === 'manzana' || fruit === 'cereza' || fruit === 'fresa') {
            return true;
        } else {
            if (fruit === 'piña' || fruit === 'banana') {
                return false;
            } else {
                if (fruit === 'ciruela' || fruit === 'uva') {
                    return false;
                } else {
                    throw new Error('El color debe ser rojo, amarillo o morado');
                }
            }
        }
    }
    
    // ============================================
    // EJERCICIO 2: Obtener colores por tipo de fruta
    // ============================================
    
    function getFruitsByColor(color: FruitColor): string[] {
        // TODO: Refactorizar - evitar if-else repetitivos
        if (color === 'red') {
            return ['manzana', 'fresa', 'cereza'];
        } else if (color === 'yellow') {
            return ['piña', 'banana'];
        } else if (color === 'purple') {
            return ['ciruela', 'uva'];
        } else {
            throw new Error('El color debe ser: red, yellow, purple');
        }
    }
    
    // ============================================
    // EJERCICIO 3: Verificación de pasos de trabajo
    // ============================================
    
    let firstStep: boolean = true;
    let secondStep: boolean = true;
    let thirdStep: boolean = true;
    
    function workingSteps(): void {
        // TODO: Refactorizar - eliminar indentación excesiva
        if (firstStep === true) {
            if (secondStep === true) {
                if (thirdStep === true) {
                    console.log('✅ Todos los pasos funcionan correctamente');
                } else {
                    console.log('❌ Tercer paso roto');
                }
            } else {
                console.log('❌ Segundo paso roto');
            }
        } else {
            console.log('❌ Primer paso roto');
        }
    }
    
    // ============================================
    // PRUEBAS (NO MODIFICAR)
    // ============================================
    
    console.log('=== EJERCICIO 1: isRedFruit ===');
    console.log('cereza → roja?', isRedFruit('cereza'));   // true
    console.log('piña → roja?', isRedFruit('piña'));       // false
    
    console.log('\n=== EJERCICIO 2: getFruitsByColor ===');
    console.log('Frutas rojas:', getFruitsByColor('red'));
    console.log('Frutas amarillas:', getFruitsByColor('yellow'));
    console.log('Frutas moradas:', getFruitsByColor('purple'));
    
    console.log('\n=== EJERCICIO 3: workingSteps ===');
    workingSteps();
    
    // Prueba de error (descomentar para probar)
    // console.log(getFruitsByColor('blue')); // Debe lanzar error
    
    // Prueba de fruta inválida
    // console.log(isRedFruit('sandía')); // Debe lanzar error
})();
```

---

## Problemas Identificados en el Código Original

### Ejercicio 1: `isRedFruit`

| Problema | Líneas afectadas |
|----------|------------------|
| Múltiples `else` anidados | 3 niveles de profundidad |
| Lógica redundante (frutas amarillas y moradas → ambas retornan `false`) | 10-15 |
| El error solo se lanza al final | Confuso |

```typescript
// ❌ Problema: frutas amarillas y moradas tienen el mismo comportamiento
if (fruit === 'piña' || fruit === 'banana') {
    return false;
} else {
    if (fruit === 'ciruela' || fruit === 'uva') {
        return false;  // Mismo return que arriba
    }
}
```

### Ejercicio 2: `getFruitsByColor`

| Problema | Explicación |
|----------|-------------|
| `else if` en cadena | 3 condiciones, tolerable pero mejorable |
| Estructura repetitiva | Cada color tiene su propio `if` |
| Validación de color | Podría hacerse más elegante |

### Ejercicio 3: `workingSteps`

| Problema | Explicación |
|----------|-------------|
| **3 niveles de indentación** | Muy difícil de leer |
| Comparación `=== true` | Redundante (ya es booleano) |
| Múltiples `else` anidados | Violación de early return |

```typescript
// ❌ El problema más grave
if (firstStep === true) {        // Nivel 1
    if (secondStep === true) {   // Nivel 2
        if (thirdStep === true) { // Nivel 3
            // ...
        }
    }
}
```

> "En `workingSteps` es un poco más feo de leer. La idea es que no tengamos ni un solo nivel de indentación aquí."

---

## Pistas para la Refactorización

### Pista 1: Usar un Set o Array para validación

```typescript
// En lugar de múltiples ORs
const redFruits = new Set(['manzana', 'cereza', 'fresa']);
const yellowFruits = new Set(['piña', 'banana']);
const purpleFruits = new Set(['ciruela', 'uva']);
```

### Pista 2: Early returns para eliminar `else`

```typescript
// En lugar de:
if (condition) {
    return true;
} else {
    return false;
}

// Hacer:
if (condition) {
    return true;
}
return false;
```

### Pista 3: Usar un Map/objeto para `getFruitsByColor`

```typescript
const fruitsByColor = {
    red: ['manzana', 'fresa', 'cereza'],
    yellow: ['piña', 'banana'],
    purple: ['ciruela', 'uva']
};
```

### Pista 4: Early returns en `workingSteps`

```typescript
// En lugar de anidar ifs, hacer retornos tempranos
if (!firstStep) {
    console.log('❌ Primer paso roto');
    return;
}
if (!secondStep) {
    console.log('❌ Segundo paso roto');
    return;
}
// ...
```

### Pista 5: Simplificar comparaciones booleanas

```typescript
// ❌ Redundante
if (firstStep === true)

// ✅ Correcto
if (firstStep)
// o
if (!firstStep)  // para negación
```

---

## Requisitos de la Tarea

| Requisito | Estado |
|-----------|--------|
| El código debe funcionar EXACTAMENTE igual después de la refactorización | ☐ |
| Eliminar todo uso de `else` | ☐ |
| Reducir indentación a máximo 1 nivel | ☐ |
| En `workingSteps`, idealmente 0 niveles de anidamiento | ☐ |
| Mantener el lanzamiento de errores para casos inválidos | ☐ |
| Priorizar legibilidad sobre "eficiencia" prematura | ☐ |
| No modificar las pruebas (console.logs al final) | ☐ |

> "Recuerden que la refactorización no es más que el código resuelva lo mismo, pero de una forma más fácil de leer y más eficiente hasta donde sea posible."

---

## Verificación de Resultados

### Resultados Esperados (sin cambios)

```
=== EJERCICIO 1: isRedFruit ===
cereza → roja? true
piña → roja? false

=== EJERCICIO 2: getFruitsByColor ===
Frutas rojas: ['manzana', 'fresa', 'cereza']
Frutas amarillas: ['piña', 'banana']
Frutas moradas: ['ciruela', 'uva']

=== EJERCICIO 3: workingSteps ===
✅ Todos los pasos funcionan correctamente
```

### Pruebas de Error (descomentar para validar)

```typescript
// Debe lanzar: Error('El color debe ser rojo, amarillo o morado')
console.log(isRedFruit('sandía'));

// Debe lanzar: Error('El color debe ser: red, yellow, purple')
console.log(getFruitsByColor('blue'));
```

### Prueba de Pasos Rotos

```typescript
// Cambiar valores para probar
let firstStep: boolean = true;
let secondStep: boolean = false;
let thirdStep: boolean = true;

// Debe mostrar: ❌ Segundo paso roto
```

---

## Criterios de Éxito

| Ejercicio | Señal de éxito |
|-----------|----------------|
| **isRedFruit** | Sin `else`, sin anidamiento, máxima 8-10 líneas |
| **getFruitsByColor** | Usar objeto/Map, no `if-else`, validación de color clara |
| **workingSteps** | 0 niveles de anidamiento, usar early returns, sin `=== true` |

> "La prioridad debe ser que su código sea fácil de leer. Tiene que ser suficiente, pero traten de aplicar lo que hemos venido hablando de los últimos videos."

---

## Resumen Rápido de la Sesión

| Aspecto                   | Detalle                                                    |
| ------------------------- | ---------------------------------------------------------- |
| **Archivos involucrados** | `04-homework.ts` (crear), `main.ts` (importar)             |
| **Comando de ejecución**  | `yarn dev`                                                 |
| **Verificación**          | Consola del navegador (F12 → Console)                      |
| **Ejercicio 1**           | `isRedFruit` - eliminar else, early returns                |
| **Ejercicio 2**           | `getFruitsByColor` - usar Map/objeto                       |
| **Ejercicio 3**           | `workingSteps` - eliminar indentación, early returns       |
| **Regla principal**       | Código refactorizado debe comportarse IDÉNTICO al original |
| **Entrega**               | No especificada, práctica personal                         |
| **Siguiente paso**        | El instructor mostrará su solución en el próximo video     |