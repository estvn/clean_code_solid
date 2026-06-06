# Introducción a Code Smells y Antipatrones — La Sección de lo que NO Debes Hacer

**Objetivos:**

- Comprender el concepto de "Code Smell" (código que huele mal) como señal de problemas subyacentes
- Identificar que los antipatrones son prácticas que deberíamos evitar en el desarrollo
- Conocer el acrónimo STUPID como concatenación de antipatrones comunes
- Reconocer que la refactorización es la clave para eliminar code smells
- Entender que los principios SOLID serán la solución para estos problemas
- Aceptar que todos los desarrolladores, incluso expertos, cometen estos errores

---

## Bienvenida a la Sección 4: Lo que NO Deberías Hacer

> "Estamos entrando a la sección 4 del curso, la cual está enfocada en todo lo que nosotros no deberíamos hacer."

---

## Code Smell: Cuando el Código "Huele Mal"

### Definición

> "Usualmente todo lo que está en esta sección se conoce como Code Smell. Es como que huele feo, como que huele mal, como que algo no huele bien en nuestro código."

**Señales de un Code Smell:**

| Señal | Sensación del desarrollador |
|-------|---------------------------|
| "Esto no está muy bien aquí" | Incomodidad al leer el código |
| "Funciona, pero..." | Algo no termina de convencer |
| "Ni modo, esto es lo que tengo que hacer" | Aceptación resignada |
| "Así tengo que salir" | Prioridad de entrega sobre calidad |

> "Eso notaba una cierta impresión de 'como que huele mal'. Eso es lo que vamos a hablar en esta sección."

### Ejemplo de Code Smell

```typescript
// 👃 CODE SMELL - "Huele mal" pero no sabemos exactamente por qué

// Función que hace demasiado
function processOrder(order: any): void {
    // Validación
    if (!order.items || order.items.length === 0) return;
    if (!order.customer) return;
    
    // Cálculo de precios
    let total = 0;
    for (const item of order.items) {
        total += item.price * item.quantity;
    }
    
    // Aplicar descuento
    if (order.customer.type === 'premium') {
        total = total * 0.9;
    }
    
    // Guardar en BD (efecto secundario)
    database.save({ ...order, total });
    
    // Enviar email (otro efecto secundario)
    emailService.send(order.customer.email, 'Order processed');
}

// El código FUNCIONA, pero... ¡huele mal!
```

---

## El Acrónimo STUPID

> "Hay un acrónimo que se conoce como STUPID (estúpido). Es simplemente un acrónimo que viene del inglés, es una concatenación de un montón de antipatrones."

### ¿Qué significa STUPID?

| Letra | Significado | Antipatrón |
|-------|-------------|-------------|
| **S** | Singleton | Uso excesivo del patrón Singleton |
| **T** | Tight Coupling | Acoplamiento fuerte entre componentes |
| **U** | Untestability | Código difícil o imposible de probar |
| **P** | Premature Optimization | Optimización prematura |
| **I** | Indescriptive Naming | Nombres poco descriptivos |
| **D** | Duplication | Duplicación de código (violación DRY) |

> "STUPID es una concatenación de un montón de antipatrones. En esta sección también se adicionaron unos cuantos más que no están dentro del STUPID, pero ahí están."

### Antipatrones Adicionales (Honorarios)

| Antipatrón | Descripción |
|------------|-------------|
| **Comentarios excesivos** | Código que no se explica por sí mismo |
| **Métodos largos** | Funciones que superan 20-30 líneas |
| **Clases Dios** | Clases que saben y hacen demasiado |
| **Variables mágicas** | Números o strings sin nombre explicativo |

---

## La Relación entre Code Smells y SOLID

> "Para poder resolver estos code smells o todos estos antipatrones, los resolvemos con los principios SOLID, que es lo que viene en la siguiente sección."

```typescript
// Code Smell → SOLID → Código Limpio

// 👃 Code Smell: Clase con múltiples responsabilidades
class UserManager {
    validateUser() { }
    saveToDatabase() { }
    sendEmail() { }
    generateReport() { }
}

// ✨ Aplicando SOLID (SRP - Responsabilidad Única)
class UserValidator { }
class UserRepository { }
class EmailService { }
class ReportGenerator { }
```

> "Me interesa bastante que nosotros conozcamos cosas que no deberíamos hacer en nuestras aplicaciones. Para poder resolverlos, usamos los principios SOLID."

---

## ¿Todos Cometen Estos Errores?

### El Reconocimiento del Instructor

> "Yo sé que más de uno de ustedes ha estado viendo o sufriendo. Pero yo he visto código tuyo en otros cursos. Y sí, todo el mundo peca de eso."

**Mensaje importante:**

| Grupo | Realidad |
|-------|----------|
| **Desarrolladores novatos** | Cometen estos errores sin saberlo |
| **Desarrolladores experimentados** | También los cometen, pero los identifican |
| **Expertos** | Saben refactorizarlos y evitarlos proactivamente |

> "Ya no estoy haciendo el objetivo de programar de manera limpia para que sea fácil de mantener, fácil de leer, y sobre todo que nosotros hagamos un código mejor para el futuro, para nosotros mismos, para nuestra organización, para nuestro futuro yo."

---

## El Camino a Seguir

### Flujo de Aprendizaje

```
Sección 4: Code Smells y Antipatrones
         ↓
    "Esto es lo que NO debes hacer"
         ↓
Sección 5: Principios SOLID
         ↓
    "Esto es lo que DEBES hacer"
         ↓
Resultado: Código Limpio y Mantenible
```

### La Clave: Refactorización

> "Si estamos escribiendo código de esta manera (con code smells), tenemos que refactorizarlo. Tratar de hacer que ese código luzca mejor, que sea autoexplicativo, que funcione bien."

| Situación | Acción |
|-----------|--------|
| Identificas un code smell | ✅ Reconocerlo |
| El código funciona | ✅ Pero puede mejorarse |
| Estás bajo presión de tiempo | ⚠️ Entender la deuda técnica que generas |
| Encuentras código legacy | ✅ Refactorizar gradualmente |

---

## Lo que Viene en la Sección

> "Muchas de las cosas que van a ver aquí todavía no vamos a tener una manera directa de cómo resolverlas. Vamos a explicarlas y vamos a hacer todo lo posible para que esto quede bien claro."

**Estructura de la sección:**

| Tipo de contenido | Propósito |
|------------------|-----------|
| **Antipatrones** | Patrones que parecen solución pero crean problemas |
| **Code Smells** | Señales que indican problemas subyacentes |
| **Ejemplos prácticos** | Código que muestra LO QUE NO HAY QUE HACER |
| **Refactorizaciones** | Cómo empezar a mejorar el código |

---

## Frases Clave del Instructor

> "Estamos entrando a la sección 4 del curso, enfocada en todo lo que nosotros no deberíamos hacer."

> "Code Smell es como que huele feo, como que huele mal, como que algo no huele bien en nuestro código."

> "STUPID es un acrónimo que viene del inglés, es una concatenación de un montón de antipatrones."

> "Para poder resolver estos code smells, los resolvemos con los principios SOLID."

> "Yo sé que más de uno de ustedes ha estado sufriendo. Todo el mundo peca de eso."

> "La clave va a ser la refactorización."

---

## Resumen Rápido de la Sesión

| Aspecto                      | Detalle                                                                                                                        |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| **Sección**                  | 4 — Code Smells y Antipatrones                                                                                                 |
| **Code Smell**               | Señal de que algo no está bien en el código                                                                                    |
| **STUPID**                   | Acrónimo de antipatrones (Singleton, Tight coupling, Untestability, Premature optimization, Indescriptive naming, Duplication) |
| **Antipatrones adicionales** | Comentarios excesivos, métodos largos, clases Dios                                                                             |
| **Solución**                 | Principios SOLID (Sección 5)                                                                                                   |
| **Herramienta clave**        | Refactorización                                                                                                                |
| **Público**                  | Todos los desarrolladores cometen estos errores                                                                                |
| **Objetivo**                 | Identificarlos para poder corregirlos                                                                                          |