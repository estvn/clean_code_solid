# Cómo Detectar Violaciones del Principio de Responsabilidad Única (SRP)

**Objetivos:**

- Identificar señales comunes que indican violaciones del SRP en el código
- Reconocer que la intuición de "algo no anda bien" es una señal válida de deuda técnica
- Utilizar nombres genéricos como primera alerta de exceso de responsabilidades
- Detectar violaciones mediante cambios frecuentes y afectación a múltiples capas
- Evaluar el número de importaciones y métodos públicos como indicadores
- Comprender que las líneas de código excesivas son un síntoma, no una regla absoluta

---

## La Importancia de la Intuición

### Cuando "algo huele mal"

> "Espero que todo lo que les he estado diciendo tenga sentido y ustedes digan: 'la verdad es que la mayor parte de las cosas que está hablando Fernando, yo simplemente las aplico en mi código'. Eso sería lo ideal, porque significa que tenemos esa inconformidad de que cuando estamos viendo código de otra persona o el nuestro, sabemos que algo no anda bien."

| Sensación | Significado |
|-----------|-------------|
| "Esto no debería estar aquí" | Posible violación de SRP |
| "Este método no debería existir en esta clase" | Responsabilidad fuera de lugar |
| "Esta propiedad no tiene sentido aquí" | Cohesión baja |
| "Algo no anda bien pero no sé qué" | Code smell detectado intuitivamente |

> "Eso es importante. Significa que tenemos una deuda técnica en ese aspecto."

---

## Tips para Detectar Violaciones de SRP

### 1. Nombres de Clases o Módulos Demasiado Genéricos

> "Nombres muy genéricos terminan siendo que ese módulo o clase tenga demasiada responsabilidad. Es así de fácil."

```typescript
// ❌ SEÑAL DE ALERTA - Nombres demasiado genéricos
class Manager { }      // ¿Qué manager? ¿Usuarios? ¿Productos? ¿Conexiones?
class Handler { }      // ¿Qué maneja? ¿Eventos? ¿Errores? ¿Peticiones?
class Utils { }        // El peor de todos - cajón de sastre
class Helper { }       // Similar a Utils
class Processor { }    // ¿Qué procesa? ¿Datos? ¿Imágenes? ¿Pagos?
class Data { }         // ¿Qué datos? ¿Dónde? ¿Para qué?
class Info { }         // ¿Qué información?
```

```typescript
// ✅ BUENOS NOMBRES - Claros y específicos
class UserRepository { }
class EmailService { }
class ProductValidator { }
class InvoiceGenerator { }
class PaymentProcessor { }
class DatabaseConnection { }
```

> "Es muy difícil que nosotros podamos sentir que 'esto no debería estar aquí', 'eso no debería estar acá', 'esta propiedad no debería existir', 'ese método no debería existir aquí' cuando el nombre es muy genérico, porque cualquier cosa 'cabe' en `Manager`."

### 2. Cambios Frecuentes y Afectación Múltiple

> "Cuando están trabajando en alguna parte de su código y ese código afecta a esa clase o módulo. La primera vez está bien, no hay problema. Pero cuando están haciendo muchas modificaciones y tienen que hacer muchos cambios para que esa clase se adapte, significa que estamos violando este principio."

```typescript
// ❌ SEÑAL DE ALERTA - Cambios frecuentes por múltiples razones

// Un cambio en la base de datos → modificar esta clase
// Un cambio en el formato de email → modificar esta clase
// Un cambio en las reglas de validación → modificar esta clase
// Un cambio en la lógica de reportes → modificar esta clase
class UserManager {
    saveToDatabase(user: User) { }
    sendEmail(user: User) { }
    validateUser(user: User) { }
    generateReport(user: User) { }
}
```

**Pregunta clave:** ¿Cuántas razones diferentes podrían requerir modificar esta clase?

| Número de razones | Evaluación |
|------------------|------------|
| 1 | ✅ SRP cumplido |
| 2 | ⚠️ Posible violación |
| 3+ | ❌ SRP violado |

### 3. Clase que Involucra Múltiples Capas

> "Si la clase involucra varias capas (capa de almacenamiento, capa de comunicación con base de datos, capa de interfaz de usuario), eso significa que esa clase tiene demasiada responsabilidad."

```typescript
// ❌ SEÑAL DE ALERTA - Múltiples capas mezcladas
class UserComponent {
    // Capa de UI
    renderUserForm(): void { }
    
    // Capa de lógica de negocio
    calculateUserDiscount(user: User): number { }
    
    // Capa de persistencia
    saveToDatabase(user: User): void { }
    
    // Capa de red
    fetchUserFromAPI(id: string): User { }
    
    // Capa de presentación
    formatUserDisplay(user: User): string { }
}
```

**Capas típicas que NO deberían mezclarse:**

| Capa | Responsabilidad |
|------|-----------------|
| **Presentación/UI** | Renderizado, eventos de usuario |
| **Lógica de negocio** | Reglas del negocio, cálculos |
| **Persistencia** | Base de datos, almacenamiento |
| **Red/API** | Comunicación externa |
| **Validación** | Reglas de validación |

### 4. Elevado Número de Importaciones

> "Un gran y elevado número de importaciones (10, 15 importaciones). Cuando tenemos muchas importaciones puede ser que sean necesarias, pero cuando hablamos de módulos abstractos que deben hacer una tarea específica, no deberían haber tantas importaciones."

```typescript
// ❌ SEÑAL DE ALERTA - Muchas importaciones no relacionadas
import { User } from './user';
import { Product } from './product';
import { EmailService } from './email';
import { Database } from './database';
import { Logger } from './logger';
import { Cache } from './cache';
import { Validator } from './validator';
import { Formatter } from './formatter';
import { Reporter } from './reporter';
import { Analytics } from './analytics';
// ... 10+ importaciones

class UserManager {
    // Esta clase probablemente hace demasiadas cosas
}
```

**Consideración sobre archivos barril (barrel files):**

> "Si estamos hablando de componentes (React, Angular, Vue), a veces muchas importaciones podrían resumirse manejando un archivo barril. Pero si las importaciones son de dominios muy diferentes, sigue siendo una señal de alerta."

```typescript
// Archivo barril (index.ts) - útil pero no resuelve el problema de fondo
export * from './user';
export * from './product';
export * from './email';
// Si una clase importa todo esto, sigue siendo una señal de alerta
```

### 5. Cantidad Elevada de Métodos Públicos

> "Si tenemos muchos métodos o funciones expuestas al mundo exterior, significa que nuestra clase o módulo hace demasiadas cosas."

```typescript
// ❌ SEÑAL DE ALERTA - Demasiados métodos públicos
class ProductService {
    // ¿Cuántas responsabilidades diferentes tienen estos métodos?
    loadProduct(id: number): Product { }
    saveProduct(product: Product): void { }
    deleteProduct(id: number): void { }
    validateProduct(product: Product): boolean { }
    sendProductNotification(product: Product): void { }
    calculateProductTax(product: Product): number { }
    generateProductReport(product: Product): string { }
    exportProductData(product: Product): Blob { }
    importProductData(data: Blob): Product { }
    syncProductWithExternal(product: Product): void { }
    // ... 10+ métodos públicos
}
```

**Pregunta clave:** ¿Todos estos métodos están estrechamente relacionados con el propósito de la clase?

| Evaluación | Señal |
|------------|-------|
| Métodos que podrían estar en otra clase | Violación de SRP |
| Métodos que no usan las mismas propiedades | Baja cohesión |
| Métodos con prefijos muy diferentes | Diferentes responsabilidades |

### 6. Excesivas Líneas de Código

> "Si hay muchas líneas de código (30, 40, 50, 100+) es una señal de que la clase está creciendo mucho y está haciendo muy difícil de mantener."

```typescript
// Señal de alerta
// Archivo: 500+ líneas
// Clase: 300+ líneas
// Método: 50+ líneas
```

> "No es un número exacto que todos puedan seguir al pie de la letra. No puedo decir 'un número excesivo de líneas sería 50'. Es un número difícil de atinar, pero ustedes mismos, cuando están escribiendo código, van a notar que 'esto ya está demasiado largo, está creciendo mucho, esta clase tiene demasiadas responsabilidades'."

---

## Resumen de Señales de Violación de SRP

| Señal | Qué observar | Por qué es problema |
|-------|--------------|---------------------|
| **Nombre genérico** | `Manager`, `Handler`, `Utils`, `Data` | Cualquier responsabilidad "cabe" |
| **Cambios frecuentes** | La clase se modifica por múltiples razones | Múltiples fuentes de cambio |
| **Múltiples capas** | UI + negocio + persistencia en una clase | Diferentes niveles de abstracción |
| **Muchas importaciones** | 10+ importaciones no relacionadas | Múltiples dependencias externas |
| **Muchos métodos públicos** | 10+ métodos públicos | Múltiples responsabilidades expuestas |
| **Excesivas líneas** | 100+ líneas (subjetivo) | Difícil de mantener, leer, probar |

---

## La Intuición del Desarrollador

> "Casi todo esto se resume a lo mismo. Nuevamente, el Principio de Responsabilidad Única significa que cada clase o módulo es responsable de hacer algo y ese algo tiene que hacerlo bien."

**Confía en tu intuición cuando:**

| Situación | Tu intuición debería decir |
|-----------|---------------------------|
| La clase tiene más de 200 líneas | "Esto está demasiado grande" |
| El nombre es `UserManager` | "Este nombre no me dice nada específico" |
| Hay métodos de `save`, `send`, `validate`, `render` | "Estos métodos no parecen relacionados" |
| Modificas esta clase por todo tipo de cambios | "Esta clase cambia por todo" |

> "Ustedes mismos, cuando están escribiendo código, van a darse cuenta y espero que lo noten: 'uy, esto ya está demasiado largo, está creciendo mucho, esta clase tiene demasiadas responsabilidades'."

---

## Frases Clave del Instructor

> "Cuando vemos código de otra persona o el nuestro y sabemos que algo no anda bien, eso es importante. Significa que tenemos deuda técnica en ese aspecto."

> "Nombres muy genéricos terminan siendo que el módulo tenga demasiada responsabilidad. Es así de fácil."

> "Cuando están haciendo muchas modificaciones para que esa clase se adapte, significa que estamos violando este principio."

> "Si la clase involucra varias capas (almacenamiento, base de datos, interfaz de usuario), tiene demasiada responsabilidad."

> "Si tenemos muchos métodos públicos, significa que nuestra clase hace demasiadas cosas."

> "Ustedes mismos van a notar: 'esto ya está demasiado largo, está creciendo mucho, esta clase tiene demasiadas responsabilidades'."

---

## Resumen Rápido de la Sesión

| Aspecto          | Detalle                                                     |
| ---------------- | ----------------------------------------------------------- |
| **Principio**    | Single Responsibility (SRP)                                 |
| **Señal #1**     | Nombres genéricos (Manager, Handler, Utils)                 |
| **Señal #2**     | Cambios frecuentes por múltiples razones                    |
| **Señal #3**     | Clase involucra múltiples capas (UI, negocio, persistencia) |
| **Señal #4**     | Elevado número de importaciones (10+)                       |
| **Señal #5**     | Muchos métodos públicos (10+)                               |
| **Señal #6**     | Excesivas líneas de código (100+ subjetivo)                 |
| **Intuición**    | Si "algo no anda bien", probablemente es violación de SRP   |
| **Regla de oro** | Una clase debe tener UNA razón para cambiar                 |