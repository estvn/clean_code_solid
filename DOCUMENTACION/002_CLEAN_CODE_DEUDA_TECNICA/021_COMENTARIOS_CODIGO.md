# Comentarios en Código — Cuándo Son Necesarios y Cuándo Son un Antipatrón

**Objetivos:**

- Comprender que los comentarios no deberían ser necesarios en código bien escrito
- Identificar comentarios inútiles que explican el "qué" en lugar del "por qué"
- Aprender que la necesidad de un comentario es una señal de código no autoexplicativo
- Diferenciar entre comentarios de "qué" (redundantes) y comentarios de "por qué" (útiles)
- Reconocer excepciones legítimas (librerías de terceros, APIs, workarounds)
- Aplicar la regla: refactorizar antes que comentar

---

## Memes y Reflexión Inicial

> "Vamos a ver comentarios totalmente inútiles, con un poco de comedia."

**Escenario del meme:** Un desarrollador revisando código ajeno.

| Frase del meme | Traducción/Reflexión |
|----------------|---------------------|
| "¿Por qué está esta estructura aquí?" | Código no explica su propósito |
| "¿A dónde irá este puente?" | Comentario que no ayuda |
| "Qué horrible forma de diseñar una calle sumamente ineficiente" | Frustración al leer mal código |
| "¿Qué diablos hace este artilugio aquí?" | Confusión total |

> "Si ustedes no les ha pasado, les va a pasar tarde o temprano. Es horrible leer código de otras personas."

---

## El Comentario Inútil por Excelencia

### Ejemplo del instructor

```typescript
// ❌ COMENTARIO COMPLETAMENTE INÚTIL
const name = 'John Doe';

// Si el nombre es igual a John Doe
if (name === 'John Doe') {
    // Entonces ejecuta esto
    console.log('Hello John');
}
```

> "Esto no tiene absolutamente nada de sentido. Si nosotros escribimos un código que se explique a sí mismo, eso no tendría que existir jamás. Con solo mirar el `if`, ya sabrías que la condición se va a ejecutar si el `name` es igual a `John Doe`."

---

## La Regla Fundamental

### Principio

> "Cuando necesitas añadir comentarios a tu código, es porque no es lo suficientemente autoexplicativo. Esto significa que no estamos siendo capaces de escoger buenos nombres."

```typescript
// ❌ MALO - Comentario necesario porque el código es malo
// Verifica si el usuario es admin
if (user.role === 1) {
    // ...
}

// ✅ BUENO - Código autoexplicativo, comentario redundante
if (user.isAdmin) {
    // ...
}
```

### La Acción Correcta Antes de Comentar

> "Cuando veas la necesidad de escribir un comentario, trata de refactorizar tu código y renombrar elementos."

| En lugar de escribir un comentario... | Refactoriza así |
|---------------------------------------|-----------------|
| `// Valida que el email sea válido` | Renombra la función a `validateEmail()` |
| `// Si el usuario está activo` | Crea variable `const isActive = user.status === 'active'` |
| `// Filtra productos con precio > 0` | Extrae a función `getValidProducts()` |

---

## La Frase que lo Resume Todo

> "No comentes el código mal escrito, hay que reescribirlo."

```typescript
// ❌ Comentar mal código no lo mejora
// Esta función suma dos números
// Recibe a y b como parámetros
// Retorna la suma
function add(a: number, b: number): number {
    return a + b;
}

// ✅ Reescribir no es necesario porque el código ya es claro
function add(a: number, b: number): number {
    return a + b;
}
// El nombre de la función y los parámetros ya explican todo
```

---

## Excepciones Legítimas para Comentarios

### ¿Cuándo es aceptable escribir comentarios?

> "Cuando usamos librerías de terceros, APIs, frameworks, etcétera, a veces es imposible no caer en circunstancias donde ocupemos escribir un comentario. Pero ese comentario tiene que dejar una explicación de lo que estamos queriendo hacer."

**Situaciones donde los comentarios son aceptables:**

| Situación | Ejemplo de comentario útil |
|-----------|---------------------------|
| **Workaround de bug en librería** | `// Workaround: librería X tiene bug con UTF-8, usamos decodeURIComponent` |
| **API con diseño pobre** | `// La API devuelve '1' para true, '0' para false (documentación incorrecta)` |
| **Algoritmo complejo no trivial** | `// Implementación de búsqueda A* porque BFS era demasiado lento` |
| **Decisión de negocio** | `// El cliente pidió que los precios incluyan IVA en este endpoint` |
| **Optimización no obvia** | `// Cacheamos este valor porque se consulta 1000 veces por segundo` |

---

## Tipos de Comentarios: "Qué" vs "Cómo" vs "Por Qué"

### La Jerarquía de Comentarios

| Tipo | ¿Es necesario? | Ejemplo |
|------|---------------|---------|
| **QUÉ** (lo que hace) | ❌ No — el código debería explicarlo | `// Suma dos números` en función `add` |
| **CÓMO** (cómo lo hace) | ❌ No — los detalles de implementación son código | `// Usa un bucle for` |
| **POR QUÉ** (por qué esta solución) | ✅ Sí — contexto que el código no puede expresar | `// Usamos algoritmo X porque Y era demasiado lento con datos grandes` |

> "Lo que deberíamos comentar es el **por qué** en lugar del **qué** o el **cómo**. El **cómo** lo vemos en el código y el **qué** no debería ser necesario, ya que estamos escribiendo código autoexplicativo."

### Ejemplo de comentario útil (POR QUÉ)

```typescript
// ✅ COMENTARIO ÚTIL - Explica el POR QUÉ
// No usamos la librería 'validator' porque tiene vulnerabilidades conocidas
// Implementamos validación manual mientras se actualiza
function validateEmail(email: string): boolean {
    // Validación simple (mientras se resuelve el issue #1234)
    return email.includes('@') && email.includes('.');
}
```

---

## El Problema de los Comentarios que Mienten

> Los comentarios se vuelven obsoletos. El código cambia, los comentarios no.

```typescript
// ❌ Comentario que miente (código cambió, comentario no)
// Calcula el total incluyendo impuestos
function calculateTotal(price: number): number {
    return price * 0.9; // ¡Ya no incluye impuestos, es descuento!
}

// ✅ Mejor: que el código sea claro
function calculateDiscountedPrice(price: number): number {
    return price * 0.9;
}
```

---

## Código Autoexplicativo vs Comentarios

### Mal código con comentarios

```typescript
// Inicializa el contador
let c = 0;

// Itera sobre el arreglo
for (let i = 0; i < items.length; i++) {
    // Suma el precio al total
    c += items[i].price;
}

// Retorna el total calculado
return c;
```

### Buen código sin comentarios

```typescript
let totalPrice = 0;

for (const item of items) {
    totalPrice += item.price;
}

return totalPrice;

// O mejor aún:
const totalPrice = items.reduce((sum, item) => sum + item.price, 0);
return totalPrice;
```

---

## Resumen de Buenas Prácticas

| Regla | Aplicación |
|-------|------------|
| **El código es el mejor comentario** | Nombres claros, estructura limpia |
| **Refactoriza antes de comentar** | Si necesitas un comentario, mejora el código |
| **Comenta el POR QUÉ, no el QUÉ** | Decisiones, contextos, workarounds |
| **Los comentarios son excepciones** | No la regla |
| **Mantén los comentarios actualizados** | Un comentario obsoleto es peor que ninguno |

---

## Frases Clave del Instructor

> "Cuando necesitas añadir comentarios a tu código, es porque no es lo suficientemente autoexplicativo."

> "No comentes el código mal escrito, hay que reescribirlo."

> "Nuestro código debe ser lo suficientemente autoexplicativo, por lo cual los comentarios no deberían ser la norma."

> "Lo que deberíamos comentar es el **por qué** en lugar del **qué** o el **cómo**."

> "Los comentarios deberían ser la excepción, pero no la regla."

> "Es bien elegante y bonito que las personas reconozcan que uno está haciendo un código bien hecho."

---

## Resumen Rápido de la Sesión

| Aspecto                  | Detalle                                                        |
| ------------------------ | -------------------------------------------------------------- |
| **Comentarios inútiles** | Explican el "qué" (ej: `// Si el nombre es John Doe`)          |
| **Señal de alerta**      | Necesitas un comentario → código no es claro                   |
| **Acción recomendada**   | Refactorizar y renombrar, no comentar                          |
| **Frase clave**          | "No comentes el código mal escrito, reescríbelo"               |
| **Qué NO comentar**      | Lo que el código ya expresa claramente                         |
| **Qué SÍ comentar**      | El **por qué** de decisiones, workarounds, contexto de negocio |
| **Excepciones**          | Librerías de terceros, APIs, bugs conocidos                    |
| **Prioridad**            | Código legible para humanos > código que funciona para máquina |