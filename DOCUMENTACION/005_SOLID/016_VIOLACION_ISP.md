# Cómo Detectar Violaciones del Principio de Segregación de Interfaces (ISP)

**Objetivos:**

- Identificar cuándo una interfaz está violando el Principio de Segregación de Interfaces
- Reconocer la relación entre ISP, SRP (Responsabilidad Única) y LSP (Sustitución de Liskov)
- Comprender que aplicar ISP requiere refactorización y puede ser costoso a corto plazo
- Valorar los beneficios a largo plazo de las interfaces segregadas
- Diferenciar entre proyectos de corta y larga duración para decidir el nivel de aplicación

---

## ¿Qué es el Principio de Segregación de Interfaces?

> "Hablemos brevemente de cómo detectar violaciones al Principio de Segregación de Interfaces."

### Relación con Otros Principios

> "Este principio está relacionado con el Principio de Responsabilidad Única y el de Sustitución de Liskov."

| Principio | Relación con ISP |
|-----------|------------------|
| **SRP** | Una interfaz con muchos métodos probablemente tiene múltiples responsabilidades |
| **LSP** | Interfaces con métodos no aplicables fuerzan implementaciones con errores |
| **ISP** | Obliga a segregar para cumplir con SRP y LSP |

> "Si las interfaces que diseñamos nos obligan a violentar dichos principios, significa que se está violando el Principio de Segregación de Interfaces."

---

## Señales de Violación de ISP

### 1. Métodos que lanzan excepciones "Not implemented"

```typescript
// ❌ SEÑAL DE ALERTA
class Ostrich implements Bird {
    fly(): void {
        throw new Error("Ostrich can't fly!");  // ← Esto huele mal
    }
}
```

### 2. Métodos vacíos o con implementación vacía

```typescript
// ❌ SEÑAL DE ALERTA
class Robot implements Worker {
    eat(): void {
        // No hace nada, pero está aquí por obligación
    }
}
```

### 3. Interfaz con muchos métodos no relacionados

```typescript
// ❌ SEÑAL DE ALERTA - Interfaz "gorda"
interface SuperInterface {
    save(): void;
    sendEmail(): void;
    calculateTax(): void;
    generateReport(): void;
    validateUser(): void;
    // ... 10+ métodos no relacionados
}
```

### 4. Comentarios "TODO" o "Pendiente" en implementaciones

```typescript
// ❌ SEÑAL DE ALERTA
class MyClass implements SomeInterface {
    // TODO: Implementar esto cuando sepa qué hace
    someMethod(): void {
        // Vacío por ahora
    }
}
```

### 5. Implementaciones donde algunos métodos nunca se usan

```typescript
// ❌ SEÑAL DE ALERTA
class EmailService implements NotificationService {
    sendSMS(): void {
        // Nunca se usa, pero está aquí por la interfaz
    }
}
```

---

## La Dificultad de Aplicar ISP

### Es Costoso a Corto Plazo

> "Suele ser un poco tedioso implementar ISP porque hay que separar y segregar mucho código. Hay que refactorizar mucho."

| Dificultad | Explicación |
|------------|-------------|
| **Más código** | Una interfaz grande se convierte en múltiples interfaces pequeñas |
| **Más archivos** | Cada interfaz suele ir en su propio archivo |
| **Refactorización inicial** | Requiere tiempo y esfuerzo significativo |
| **Curva de aprendizaje** | No es intuitivo para desarrolladores nuevos |

### La Tentación de "Dejarlo Así"

> "Posiblemente, cuando nos demos cuenta de que estamos violentando este principio, optemos por dejarlo así en lugar de refactorizar y escribir un mejor código."

```typescript
// Lo fácil (dejar el código con violaciones)
interface Worker {
    work(): void;
    eat(): void;
    sleep(): void;
}

// Lo correcto (segregar)
interface Workable { work(): void; }
interface Eatable { eat(): void; }
interface Sleepable { sleep(): void; }
```

---

## Cuándo Vale la Pena Aplicar ISP

### Factores a Considerar

| Factor | Recomendación |
|--------|---------------|
| **Proyecto de 6 meses o menos** | ⚠️ Podría no ser crítico |
| **Proyecto con longevidad amplia (1-2+ años)** | ✅ Muy recomendado |
| **Equipo grande** | ✅ Ayuda a mantener orden |
| **Código que será reutilizado** | ✅ Esencial para reutilización |
| **Prototipo o MVP** | ⚠️ Puede postergarse |

> "Si están desarrollando un software y dicen 'este software solo va a vivir seis meses', tal vez ahí no sea crítico pasar todo el tiempo trabajando en aplicar todo al pie de la letra."

### El Valor de la Refactorización a Largo Plazo

> "Muchas veces, a la larga, la refactorización se paga de muy buena manera. Si refactorizan y hacen un código tolerante al cambio, eso les va a ayudar bastante en el futuro, especialmente si el proyecto tiene una longevidad bastante amplia."

| Inversión | Retorno |
|-----------|---------|
| **Tiempo en refactorización** | Código más mantenible |
| **Más interfaces** | Cambios más aislados |
| **Más archivos** | Más fácil de entender cada pieza |
| **Esfuerzo inicial** | Ahorro de tiempo en futuros cambios |

---

## ISP en Proyectos de Larga Duración

> "Especialmente el Principio de Segregación de Interfaces es sumamente útil en una aplicación que va a ser usada por muchos años, o por lo menos uno o dos años o más."

### Beneficios Acumulativos

```typescript
// Sin ISP - Cada cambio afecta muchas clases
interface Bird {
    fly(): void;
    eat(): void;
    swim(): void;  // Añadido después
}
// Cambiar fly() afecta a todas: Tucán, Colibrí, Avestruz, Pingüino

// Con ISP - Los cambios son locales
interface FlyingBird { fly(): void; }
interface SwimmingBird { swim(): void; }
// Cambiar fly() solo afecta a FlyingBird (Tucán, Colibrí)
```

---

## Lista de Verificación para ISP

| Pregunta | Si la respuesta es "sí" → Violación |
|----------|-------------------------------------|
| ¿Alguna clase implementa métodos que lanzan `Error`? | Sí |
| ¿Alguna clase tiene métodos vacíos solo para cumplir la interfaz? | Sí |
| ¿La interfaz tiene comentarios tipo "este método no aplica para X"? | Sí |
| ¿Cambios en un método afectan a clases que no lo usan? | Sí |
| ¿La interfaz tiene más de 3-4 métodos no relacionados? | Sí |

---

## Frases Clave del Instructor

> "Este principio está relacionado con SRP y LSP."

> "Si las interfaces nos obligan a violentar dichos principios, significa que se viola ISP."

> "Suele ser tedioso implementar ISP porque hay que separar y segregar mucho código."

> "Muchas veces optamos por dejarlo así en lugar de refactorizar y escribir mejor código."

> "A la larga, la refactorización se paga de muy buena manera."

> "ISP es sumamente útil en aplicaciones que van a ser usadas por muchos años."

> "Tengan presente eso."

---

## Resumen Rápido de la Sesión

| Aspecto              | Detalle                                              |
| -------------------- | ---------------------------------------------------- |
| **Relación ISP-SRP** | Interfaces gordas tienen múltiples responsabilidades |
| **Relación ISP-LSP** | Métodos no implementables fuerzan violaciones de LSP |
| **Señal #1**         | Métodos que lanzan `Error`                           |
| **Señal #2**         | Métodos vacíos o implementación dummy                |
| **Señal #3**         | Interfaces con muchos métodos no relacionados        |
| **Señal #4**         | Comentarios "TODO" en implementaciones               |
| **Dificultad**       | Costoso a corto plazo, requiere refactorización      |
| **Beneficio**        | Alto en proyectos de larga duración (1-2+ años)      |
| **Recomendación**    | Evaluar longevidad del proyecto antes de decidir     |
| **Regla de oro**     | Las clases no deben implementar lo que no necesitan  |