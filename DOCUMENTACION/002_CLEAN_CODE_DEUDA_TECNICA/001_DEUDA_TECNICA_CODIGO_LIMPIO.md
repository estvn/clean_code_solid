# Deuda Técnica y Código Limpio — Conceptos Fundamentales

**Objetivos:**

- Definir la deuda técnica y comprender su origen en el desarrollo de software
- Distinguir entre deuda técnica intencional y no intencional
- Identificar las diferentes manifestaciones de la deuda técnica (código, documentación, pruebas)
- Comprender que la refactorización es el "pago" de la deuda técnica
- Reconocer que incluso el mejor desarrollador genera deuda técnica inevitablemente

---

## Definición de Deuda Técnica

### Concepto Fundamental

> "La deuda técnica no es más que la falta de calidad de cierto aspecto de nuestro código, ya sea intencionalmente o de manera no intencional."

| Aspecto | Descripción |
|---------|-------------|
| **Naturaleza** | Falta de calidad en el código o procesos |
| **Origen** | Decisiones de desarrollo (conscientes o no) |
| **Consecuencia** | Dificultad para mantener, extender o entender el software |
| **Pago** | Refactorización, documentación, pruebas |

### Analogía con Deuda Financiera

> "El concepto de deuda es el mismo que ustedes conocen. Si alguien les debe, ustedes saben que esa persona tiene que hacer algo: les tiene que pagar, les tiene que regresar dinero, les tiene que regresar el carro que le prestaron."

| Deuda Financiera | Deuda Técnica |
|------------------|---------------|
| Prestas dinero | Escribes código rápido y sucio |
| El deudor debe pagar | El desarrollador debe refactorizar |
| Intereses acumulados | Dificultad creciente para añadir features |
| Mora = peores condiciones | Deuda no pagada = código insostenible |

---

## Tipos de Deuda Técnica

### Por Intencionalidad

| Tipo | Descripción | Ejemplo |
|------|-------------|---------|
| **Intencional (Consciente)** | Sabemos que estamos generando deuda, planeamos pagarla después | "Vamos a dejar esto así, luego lo resolvemos, ahorita tenemos que salir" |
| **No intencional (Inconsciente)** | No sabemos que estamos generando deuda, falta de experiencia o conocimiento | Código que parece correcto pero tiene problemas estructurales |

> "Puede ser que ustedes, por cuestiones de tiempo, hayan dicho: 'Vamos a dejar esto así, luego lo resolvemos, luego lo refactorizamos, ahorita tenemos que salir'. Esa es una deuda de la cual nosotros estamos conscientes que vamos a pagar después."

### Por Manifestación

| Manifestación | Descripción |
|---------------|-------------|
| **Código** | Mala estructura, nombres incorrectos, métodos largos |
| **Documentación** | Falta de explicación, comentarios ausentes u obsoletos |
| **Pruebas** | Cobertura insuficiente, casos no contemplados |
| **Arquitectura** | Acoplamiento excesivo, mala separación de responsabilidades |

> "No necesariamente es puro código. Puede ser que faltó documentación, puede ser que faltaron pruebas, puede ser que faltó una refactorización principal en nuestro código."

---

## El Carácter Universal de la Deuda Técnica

### ¿Quién genera deuda técnica?

> "Por mejor programador que usted sea, por la mayor calidad que usted ponga en su código, siempre vamos a generar deuda técnica."

| Nivel de desarrollador | ¿Genera deuda técnica? |
|------------------------|------------------------|
| **Junior** | Sí, frecuentemente sin saberlo |
| **Semi-senior** | Sí, a veces consciente, a veces no |
| **Senior** | Sí, pero usualmente consciente y planificada |
| **Arquitecto** | Sí, a nivel estructural |

### La Deuda más Peligrosa

> "Lo más peligroso de este tipo de deuda es cuando no se paga."

**Consecuencias de no pagar la deuda técnica:**

| Plazo | Consecuencia |
|-------|---------------|
| **Corto** | Desarrollo más lento, bugs frecuentes |
| **Mediano** | Dificultad para añadir nuevas características |
| **Largo** | Sistema insostenible, necesidad de reescribir |

---

## El Pago de la Deuda Técnica

### ¿Cómo se paga?

> "La deuda técnica se paga con una refactorización."

```typescript
// Ejemplo: Pago de deuda técnica mediante refactorización

// ANTES (con deuda técnica) - Código que "funciona pero es feo"
function processUser(data: any): void {
  // Validaciones esparcidas
  if (!data.name) throw new Error('Name required');
  if (data.age < 0) throw new Error('Invalid age');
  
  // Lógica de negocio mezclada con formateo
  const userName = data.name.toUpperCase();
  const userAge = data.age + 1; // ¿Por qué +1?
  
  // Efectos secundarios ocultos
  console.log(`User: ${userName}, Age: ${userAge}`);
  database.save({ name: userName, age: userAge });
}

// DESPUÉS (deuda pagada) - Código refactorizado
interface UserData {
  name: string;
  age: number;
}

function validateUser(data: UserData): void {
  if (!data.name) throw new Error('Name required');
  if (data.age < 0) throw new Error('Invalid age');
}

function formatUser(user: UserData): UserData {
  return {
    name: user.name.toUpperCase(),
    age: user.age // La razón del +1 ahora es explícita o removida
  };
}

function processUser(data: UserData): void {
  validateUser(data);
  const formattedUser = formatUser(data);
  database.save(formattedUser);
}
```

---

## Relación con Código Limpio

### El Objetivo del Curso

> "Vamos a ver el concepto de deuda técnica y empezar a poner buenos nombres a nuestras variables, objetos y funciones."

| Práctica de Clean Code | Impacto en deuda técnica |
|------------------------|--------------------------|
| Nombres descriptivos | Reduce deuda por falta de claridad |
| Funciones pequeñas | Reduce deuda por complejidad |
| Comentarios útiles | Reduce deuda por falta de documentación |
| Pruebas automatizadas | Reduce deuda por falta de verificación |

---

## Frases Clave del Instructor

> "Para mí, uno de los conceptos más interesantes es hablar sobre la deuda técnica. ¿Por qué? Porque la deuda técnica es algo que todo el mundo llega a tener."

> "La deuda técnica, en pocas palabras, se resume a eso: una falta de calidad de nuestro código, o falta de calidad en algún tipo de proceso de nuestro desarrollo de software."

> "Nuevamente, la deuda técnica se paga con una refactorización."

---

## Resumen Rápido de la Sesión

| Aspecto                | Detalle                                                                        |
| ---------------------- | ------------------------------------------------------------------------------ |
| **Instructor**         | [Nombre no mencionado en esta sesión]                                          |
| **Definición**         | Falta de calidad en código o procesos de desarrollo                            |
| **Origen**             | Decisiones intencionales (por tiempo) o no intencionales (por desconocimiento) |
| **Manifestaciones**    | Código, documentación, pruebas, arquitectura                                   |
| **Forma de pago**      | Refactorización                                                                |
| **Carácter universal** | Todos los desarrolladores, sin excepción, generan deuda técnica                |
| **Mayor peligro**      | La deuda que no se paga (se acumula y se vuelve insostenible)                  |
| **Próximos temas**     | Buenos nombres para variables, objetos y funciones                             |