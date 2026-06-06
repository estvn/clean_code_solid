# Nombres y Parámetros de Funciones — Una Sola Acción y Límite de Argumentos

**Objetivos:**

- Asegurar que cada función haga exactamente lo que su nombre indica
- Identificar violaciones donde una función realiza acciones no declaradas
- Distinguir entre parámetros (definición) y argumentos (invocación)
- Limitar el número de parámetros a máximo 3 (idealmente 1 o 2)
- Usar objetos con desestructuración para parámetros múltiples
- Ordenar propiedades alfabéticamente en objetos de parámetros

---

## Regla Fundamental: El Nombre debe Decir lo que Hace

> "Estamos desarrollando código limpio cuando cada función hace exactamente lo que su nombre indica."

### Ejemplo Correcto

```typescript
// ✅ BUENO - La función hace exactamente lo que dice
function sendEmail(to: string, subject: string, body: string): boolean {
    validateEmail(to);
    buildEmailBody(body);
    // Envía el correo
    return true;  // true = éxito, false = error
}
```

> "La función claramente indica que quiero mandar un correo electrónico a ese destinatario. Regresa un booleano, entonces asumiría que `true` significa que lo hizo bien y `false` si no lo hizo bien."

### Ejemplo Incorrecto

```typescript
// ❌ MALO - La función NO hace lo que su nombre indica
function sendEmail(): boolean {
    // ¿Qué hace todo esto aquí?
    if (!userExists()) {
        return false;
    }
    validatePassword(password, repeatPassword);
    createUserInDatabase();
    // ¿Dónde está el envío de email?
    return true;
}
```

> "La función se llama `sendEmail` pero no está enviando ningún correo electrónico. Está trabajando como un login o algo así. Esto es a lo que nos referimos: los nombres de las funciones tienen que hacer exactamente lo que dice el nombre de la función."

### Tabla de Violaciones Comunes

| Nombre de función | Lo que debería hacer | Lo que NO debería hacer |
|-------------------|---------------------|------------------------|
| `sendEmail` | Enviar email | Validar usuario, crear cuenta, verificar contraseña |
| `calculateTotal` | Calcular total | Guardar en BD, enviar notificación |
| `getUser` | Obtener usuario | Crear usuario si no existe |
| `validateForm` | Validar formulario | Enviar datos al servidor |

---

## Parámetros vs Argumentos

### Definición Clara

> "Cuando tenemos los parámetros ordenados en la definición de la función, esto se le conoce como **parámetros**. Cuando usamos la función y mandamos valores, estos se llaman **argumentos**."

```typescript
// PARÁMETROS (definición)
function sendEmail(to: string, subject: string, body: string) {
    // ...
}

// ARGUMENTOS (invocación)
sendEmail("user@example.com", "Hola", "Cuerpo del mensaje");
//         ↑ argumento 1      ↑ arg 2    ↑ arg 3
```

| Término | Momento | Ejemplo |
|---------|---------|---------|
| **Parámetros** | Definición de la función | `(to: string, subject: string)` |
| **Argumentos** | Invocación de la función | `"user@example.com", "Hola"` |

---

## El Problema de los Múltiples Parámetros

### ¿Cuántos Parámetros son Aceptables?

> "Se recomienda que el límite sea máximo tres parámetros. Lo ideal es uno o dos."

| Número de parámetros | Evaluación | Recomendación |
|---------------------|------------|----------------|
| 0 | Aceptable | Si no necesita datos externos |
| 1 | Ideal | Simple y fácil de probar |
| 2 | Bueno | Común y manejable |
| 3 | Límite aceptable | Considerar refactorización |
| 4+ | Problemático | Refactorizar obligatorio |

### El Problema Visual

```typescript
// ❌ DIFÍCIL DE LEER - Demasiados parámetros
function sendEmail(to: string, from: string, body: string, subject: string, apiKey: string): boolean {
    // ...
}

// La invocación es igualmente confusa
sendEmail("user@example.com", "admin@example.com", "Cuerpo largo...", "Asunto", "abc123xyz");
```

> "Cuando son más de tres parámetros, las funciones se ven bastante aglomeradas. Tengo que leer tantos argumentos para poder saber cómo funciona esta función."

### Problema de Orden (Argumentos Posicionales)

```typescript
// ❌ PROBLEMÁTICO - Si solo quiero enviar subject y apiKey
sendEmail(to, from, body, subject, apiKey);
// Tengo que enviar to, from, body aunque no los necesite/modifique

// No puedo hacer esto:
sendEmail(undefined, undefined, undefined, "Nuevo asunto", "nueva-key");
// Es confuso y propenso a errores
```

---

## Solución: Objeto con Desestructuración

### Código Original (Problemático)

```typescript
// ❌ Múltiples parámetros posicionales
function sendEmail(to: string, from: string, body: string, subject: string, apiKey: string): boolean {
    // ...
}

// Llamada confusa
sendEmail("user@example.com", "admin@example.com", "Hola", "Saludo", "key123");
```

### Código Refactorizado (Con interfaz)

```typescript
// ✅ BUENO - Interfaz para parámetros
interface SendEmailOptions {
    to: string;
    from: string;
    body: string;
    subject: string;
    apiKey: string;
}

function sendEmail(options: SendEmailOptions): boolean {
    // Destructuración para facilidad de uso interno
    const { to, from, body, subject, apiKey } = options;
    // ...
}

// Llamada clara y autoexplicativa
sendEmail({
    to: "user@example.com",
    from: "admin@example.com",
    body: "Hola",
    subject: "Saludo",
    apiKey: "key123"
});
```

### Código Refactorizado (Con desestructuración directa)

```typescript
// ✅ AÚN MEJOR - Desestructuración en el parámetro
interface SendEmailOptions {
    to: string;
    from: string;
    body: string;
    subject: string;
    apiKey: string;
}

function sendEmail({ to, from, body, subject, apiKey }: SendEmailOptions): boolean {
    // Uso directo de to, from, body, subject, apiKey
    // ...
}

// Llamada idénticamente clara
sendEmail({
    to: "user@example.com",
    from: "admin@example.com",
    body: "Hola",
    subject: "Saludo",
    apiKey: "key123"
});
```

### Comparativa Visual

```typescript
// Línea original (difícil de leer)
sendEmail("user@example.com", "admin@example.com", "Hola", "Saludo", "key123");

// Con objeto (más fácil de leer)
sendEmail({
    apiKey: "key123",
    body: "Hola",
    from: "admin@example.com",
    subject: "Saludo",
    to: "user@example.com"
});
```

> "Esta línea de aquí es literalmente la misma que la de arriba, pero se ve mucho más corta, mucho más fácil de leer. La desestructuración ayuda muchísimo a que sea más fácil de leer, más fácil de mantener."

---

## Recomendación: Orden Alfabético de Propiedades

> "Se recomienda que se ordenen las propiedades de manera alfabética."

```typescript
// ✅ Con orden alfabético
sendEmail({
    apiKey: "key123",      // A
    body: "Hola",          // B
    from: "admin@example.com", // F
    subject: "Saludo",     // S
    to: "user@example.com" // T
});
```

**Beneficios del orden alfabético:**

| Beneficio | Explicación |
|-----------|-------------|
| Consistencia | Todos los objetos siguen la misma convención |
| Búsqueda rápida | Es más fácil encontrar una propiedad |
| Diferencias claras | En control de versiones, es fácil ver qué cambió |
| Sin conflictos | Dos desarrolladores no pelean por el orden "preferido" |

---

## Ejemplo Completo: Antes y Después

### Antes (Código no limpio)

```typescript
// ❌ Mala práctica: múltiples parámetros + acciones adicionales
function sendEmail(to: string, from: string, body: string, subject: string, apiKey: string): boolean {
    // Violación: validar usuario no pertenece aquí
    if (!userExists(to)) {
        return false;
    }
    
    // Violación: crear usuario no pertenece aquí
    if (!userExists(from)) {
        createUser(from);
    }
    
    // Esto sí pertenece
    const emailClient = new EmailClient(apiKey);
    return emailClient.send({ to, from, subject, body });
}
```

### Después (Código limpio)

```typescript
// ✅ Buena práctica: objeto + desestructuración + responsabilidad única
interface SendEmailOptions {
    apiKey: string;
    body: string;
    from: string;
    subject: string;
    to: string;
}

function sendEmail({ apiKey, body, from, subject, to }: SendEmailOptions): boolean {
    // La validación de usuarios debe estar en OTRA función
    // La creación de usuarios debe estar en OTRA función
    // Esta función SOLO envía emails
    
    const emailClient = new EmailClient(apiKey);
    return emailClient.send({ to, from, subject, body });
}

// Uso
const result = sendEmail({
    apiKey: "abc123",
    body: "¡Bienvenido al curso!",
    from: "admin@curso.com",
    subject: "Bienvenida",
    to: "estudiante@example.com"
});
```

---

## Resumen de Recomendaciones para Funciones

| Recomendación | Detalle |
|---------------|---------|
| **Una sola acción** | La función debe hacer EXACTAMENTE lo que su nombre indica |
| **Máximo 3 parámetros** | Ideal: 1 o 2. Límite: 3 |
| **Usar objetos para 3+** | Crear interfaz/type y usar desestructuración |
| **Orden alfabético** | Ordenar propiedades del objeto alfabéticamente |
| **Evitar acciones ocultas** | No validar/crear cosas no relacionadas con el nombre |
| **Tipado fuerte** | Usar TypeScript para definir interfaces de parámetros |

---

## Frases Clave del Instructor

> "Estamos desarrollando código limpio cuando cada función hace exactamente lo que su nombre indica."

> "La función se llama `sendEmail` pero no está enviando ningún correo electrónico. Está trabajando como un login o algo así."

> "Cuando son más de tres parámetros, las funciones se ven bastante aglomeradas. Se recomienda limitarlo a tres o uno."

> "La desestructuración ayuda muchísimo a que sea más fácil de leer, más fácil de mantener."

> "Se recomienda que se ordenen las propiedades de manera alfabética."

---

## Resumen Rápido de la Sesión

| Aspecto | Detalle |
|---------|---------|
| **Regla de oro** | La función debe hacer exactamente lo que su nombre indica |
| **Parámetros** | Variables en la definición de la función |
| **Argumentos** | Valores al invocar la función |
| **Límite de parámetros** | Máximo 3 (ideal: 1 o 2) |
| **Solución para 3+** | Usar objeto con desestructuración |
| **Orden de propiedades** | Alfabético (recomendado) |
| **Ejemplo de violación** | `sendEmail` que valida usuarios y crea cuentas |
| **Beneficio clave** | Legibilidad y mantenibilidad |