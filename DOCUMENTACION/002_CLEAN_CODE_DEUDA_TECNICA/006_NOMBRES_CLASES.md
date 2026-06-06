# Nombres de Clases — Sustantivos, Especificidad y Responsabilidad Única

**Objetivos:**

- Utilizar sustantivos o frases sustantivas para nombrar clases
- Evitar nombres genéricos (Manager, Data, Info, Processor)
- Comprender la relación entre nombres genéricos y exceso de responsabilidades
- Aplicar PascalCase (Upper Camel Case) para clases
- Evaluar nombres de clases con tres preguntas clave
- Evitar nombres excesivamente largos que oculten múltiples responsabilidades

---

## Reglas Fundamentales para Nombres de Clases

### 1. Sustantivos o Frases Sustantivas

> "Las clases deben tener nombres formados por un sustantivo o frases de sustantivo."

| Correcto (sustantivo) | Incorrecto (verbo o acción) |
|----------------------|------------------------------|
| `User` | `ProcessUser` |
| `ShoppingCart` | `AddToCart` |
| `EmailSender` | `SendEmail` |
| `Rectangle` | `CalculateArea` |

### 2. Evitar Nombres Genéricos

> "Debemos evitar nombres genéricos porque esto puede llevarnos a que las clases realicen demasiado trabajo."

**Nombres genéricos a evitar:**

| Nombre genérico | Problema |
|----------------|----------|
| `Manager` | ¿Qué gestiona? ¿Usuarios? ¿Conexiones? ¿Archivos? |
| `Data` | ¿Qué datos? ¿Dónde? ¿Para qué? |
| `Info` | ¿Qué información? ¿Configuración? ¿Usuario? ¿Sistema? |
| `Processor` | ¿Qué procesa? ¿Pagos? ¿Imágenes? ¿Texto? |
| `Helper` | ¿Qué ayuda? ¿Todo? (el peor de todos) |
| `Utils` | Similar a Helper, cajón de sastre |
| `Handler` | ¿Qué maneja? ¿Eventos? ¿Errores? ¿Peticiones? |

> "Estos nombres son demasiado genéricos. Cuando tienen un nombre muy genérico en la clase, van a terminar asignándole mucha responsabilidad. Va a ser difícil de mantener, difícil de actualizar."

### 3. PascalCase (Upper Camel Case)

> "Los nombres de las clases se utilizan con Upper Camel Case (PascalCase)."

```typescript
// ✅ Correcto
class UserAccount {}
class ShoppingCartService {}
class EmailValidator {}

// ❌ Incorrecto
class userAccount {}      // camelCase (es para variables)
class shopping_cart {}    // snake_case (no es convención TS)
```

---

## El Problema de los Nombres Genéricos

### Ejemplo: Clase `Manager`

```typescript
// ❌ MALO - Demasiado genérico
class Manager {
    createUser() {}
    deleteUser() {}
    connectToDatabase() {}
    sendEmail() {}
    generateReport() {}
    // ... 50 métodos más
}
```

**Problemas identificados:**

| Problema | Consecuencia |
|----------|--------------|
| Nombre genérico | No hay límite semántico para lo que "debería" hacer |
| Múltiples responsabilidades | Violación del Principio de Responsabilidad Única (SRP) |
| Difícil de mantener | Un cambio afecta a todo |
| Difícil de probar | Múltiples dependencias y responsabilidades |

```typescript
// ✅ MEJOR - Clases con responsabilidades específicas
class UserRepository {
    createUser() {}
    deleteUser() {}
}

class DatabaseConnection {
    connect() {}
}

class EmailService {
    sendEmail() {}
}

class ReportGenerator {
    generateReport() {}
}
```

> "Un nombre muy genérico hace que termines asignándole mucha responsabilidad a esa clase. Va a ser difícil de mantener, difícil de actualizar."

---

## Las Tres Preguntas para Evaluar un Nombre de Clase

> "Para saber si un nombre de clase es correcto, podemos hacernos estas tres preguntas."

| # | Pregunta | Propósito |
|---|----------|-----------|
| 1 | ¿Qué exactamente hace la clase? | Define su propósito principal |
| 2 | ¿Cómo exactamente esta clase realiza cierta tarea? | Evalúa si el nombre revela implementación (malo) |
| 3 | ¿Hay algo específico en la ubicación o cómo estoy usando esta clase? | Contextualiza si el nombre es apropiado |

### Aplicación Práctica

```typescript
// Clase a evaluar
class UserDataManager {}

// Pregunta 1: ¿Qué hace?
// Respuesta vaga: "Maneja datos de usuario" → Demasiado amplio

// Pregunta 2: ¿Cómo lo hace?
// Respuesta: No se sabe por el nombre

// Conclusión: Nombre genérico, necesita refactorización
```

```typescript
// Versión mejorada
class UserRepository {}

// Pregunta 1: ¿Qué hace?
// Respuesta: "Accede a la persistencia de usuarios" → Claro

// Pregunta 2: ¿Cómo lo hace?
// Respuesta: "Usa patrones de repositorio" → No está en el nombre (bien)
```

### Regla de Refactorización

> "Una regla que se aplica no solo para los nombres de las clases, sino general para todo: si algo no tiene sentido, lo podemos remover o refactorizar en la mayoría de los casos."

---

## Evitar Nombres Excesivamente Largos

### El Anti-patrón: Nombre Descriptivo en Exceso

> "Nombres muy específicos no significa que tengamos un mejor nombre."

```typescript
// ❌ MALO - Excesivamente largo
class SpecialViewingCaseMonsterManagerAndHandleActivitySingleton {
    // ¿Qué NO hace esta clase?
    // El nombre intenta describir todo, señal de que hace demasiado
}
```

> "Con solo mirar un nombre así, podemos sacar varias extractos de lo que hace la clase. Pero entre más palabras, no significa que sea mejor el nombre."

### Ejemplo del Mundo Real: Objective-C

> "Esto me dio mucha risa cuando trabajé hace muchos años en Xcode. Objective-C tiene unos nombres bastante extensos para sus funciones y clases."

```objectivec
// Objective-C (ejemplo realista de nombres largos)
- (void)insertObject:(id)anObject atIndex:(NSUInteger)index;
// Método: insertObject:atIndex:

// Versus un nombre potencialmente monstruoso (exageración del instructor)
// specialViewingCaseMonsterManagerAndHandleActivitySingleton
```

### Problemas de Nombres Demasiado Largos

| Problema | Consecuencia |
|----------|--------------|
| Difícil de leer | Cansa visualmente |
| Difícil de mantener | Escribir el nombre repetidamente es tedioso |
| Indica múltiples responsabilidades | "Si el nombre tiene 'y' o 'and', probablemente hace muchas cosas" |
| Violación de SRP | Un nombre largo suele describir múltiples acciones |

```typescript
// Señal de alerta: palabras como "and", "or" en el nombre
class UserAuthenticatorAndValidatorAndLogger {}  // ❌ Múltiples responsabilidades

// Mejor: dividir
class UserAuthenticator {}
class UserValidator {}
class UserLogger {}
```

---

## Ejemplos de Refactorización

### Malos Nombres → Buenos Nombres

| ❌ Mal nombre | Problema | ✅ Buen nombre |
|--------------|----------|----------------|
| `UserManager` | Genérico, ¿qué gestiona? | `UserService` o `UserRepository` |
| `DataProcessor` | Demasiado amplio | `PaymentProcessor` o `ImageProcessor` |
| `InfoHelper` | Genérico + Helper | `UserInfoFormatter` |
| `SpecialCaseHandler` | Vago, ¿qué caso especial? | `DiscountedOrderHandler` |
| `Utils` | El peor, cajón de sastre | `StringUtils`, `DateUtils` (si es muy necesario) |
| `MonsterManager` | Aceptable, pero podría ser más específico | `BossMonsterController` |

### Clase de Videojuego (ejemplo del instructor)

```typescript
// Nombres mejorables en contexto de juego
class MonsterManager {}      // ⚠️ Mejorable, pero no terrible

// Mejor según contexto específico
class EnemySpawnController {}   // Controla cómo aparecen
class MonsterBattleAI {}        // Controla comportamiento en combate
class BestiaryCatalog {}        // Catálogo de monstruos
```

> "`SpecialViewingCaseMonsterManager` podríamos resumirlo a `SpecialMonsterManager` o algo así. Entre más palabras no significa que sea mejor el nombre."

---

## Relación con Principios SOLID

### Principio de Responsabilidad Única (SRP)

> "Tener un nombre tan largo significa que esta clase va a recibir demasiadas funciones, demasiados métodos, demasiadas propiedades. Vamos a terminar con un solo saco de un montón de responsabilidades que podríamos dividir en varios lugares."

```typescript
// ❌ Violación de SRP (nombres largos suelen ser síntoma)
class OrderCreateUpdateDeleteValidateProcessAndNotifyManager {}

// ✅ Cumple SRP (responsabilidades divididas)
class OrderCreator {}
class OrderUpdater {}
class OrderDeleter {}
class OrderValidator {}
class OrderProcessor {}
class OrderNotifier {}
```

---

## Lista de Verificación para Nombres de Clases

| Criterio | Pregunta | Estado |
|----------|----------|--------|
| **Sustantivo** | ¿El nombre es un sustantivo o frase sustantiva? | ☐ |
| **Específico** | ¿Evita palabras genéricas como Manager, Data, Info? | ☐ |
| **PascalCase** | ¿Comienza con mayúscula y cada palabra interna también? | ☐ |
| **Una responsabilidad** | ¿El nombre sugiere una sola razón para cambiar? | ☐ |
| **Sin "y" o "and"** | ¿El nombre no contiene conjunciones? | ☐ |
| **Legible** | ¿Se puede leer y pronunciar sin dificultad? | ☐ |
| **Tres preguntas** | ¿Responde claramente qué hace, sin revelar cómo? | ☐ |

---

## Frases Clave del Instructor

> "El nombre de la clase es lo más importante de la misma. Ayuda a darle un sentido lógico a su vida."

> "Cuando tienes un nombre muy genérico en la clase, vas a terminar asignándole mucha responsabilidad. Va a ser difícil de mantener, difícil de actualizar."

> "Entre más palabras no significa que sea mejor el nombre."

> "Tener un nombre tan largo significa que esta clase va a recibir demasiadas funciones, demasiados métodos, demasiadas propiedades."

> "Esto es algo que puede que no sea nada nuevo para muchos de ustedes, pero es importante recordarlo."

---

## Resumen Rápido de la Sesión

| Aspecto                      | Detalle                                                      |
| ---------------------------- | ------------------------------------------------------------ |
| **Convención**               | PascalCase (Upper Camel Case)                                |
| **Tipo gramatical**          | Sustantivo o frase sustantiva                                |
| **Palabras a evitar**        | Manager, Data, Info, Processor, Helper, Utils, Handler       |
| **Nombres genéricos causan** | Exceso de responsabilidades, difícil mantenimiento           |
| **Nombres demasiado largos** | Indican múltiples responsabilidades (violación SRP)          |
| **Pregunta clave 1**         | ¿Qué exactamente hace la clase?                              |
| **Pregunta clave 2**         | ¿Cómo realiza esa tarea? (no debe estar en el nombre)        |
| **Pregunta clave 3**         | ¿Hay algo específico en su contexto/ubicación?               |
| **Regla de oro**             | Si el nombre tiene "y" o "and", probablemente hace demasiado |