# Principio de Abierto/Cerrado (OCP) — Open/Closed Principle

**Objetivos:**

- Comprender la definición del Principio de Abierto/Cerrado (OCP)
- Diferenciar entre "abierto para extensión" y "cerrado para modificación"
- Identificar violaciones comunes del OCP en ejemplos concretos
- Aprender a aplicar OCP mediante parámetros, herencia o composición
- Reconocer que el contexto influye en cómo aplicar este principio

---

## Definición del Principio Abierto/Cerrado

### La Regla Fundamental

> "Las entidades de software (clases, módulos, métodos, etc.) deben estar **abiertas para la extensión**, pero **cerradas para la modificación**."

| Concepto | Significado |
|----------|-------------|
| **Abierto para extensión** | Podemos agregar nueva funcionalidad |
| **Cerrado para modificación** | No debemos modificar el código existente |

> "Este principio depende mucho del contexto (la manera como estamos corriendo nuestra aplicación, el framework, el ambiente). En pocas palabras, entidades deben estar abiertas para extensión, pero cerradas para modificación."

---

## Ejemplo Sencillo: Violación de OCP

### El Problema

```typescript
// ❌ VIOLACIÓN DE OCP - Hay que modificar el código cuando cambian los requisitos

class FileWriter {
    write(content: string): void {
        // El nombre del archivo está "hardcodeado"
        const filename = "hola.txt";
        console.log(`Writing "${content}" to ${filename}`);
        // Lógica real de escritura...
    }
}

// Uso
const writer = new FileWriter();
writer.write("Hello World");

// 😱 NUEVO REQUISITO: Ahora necesitamos escribir en "adios.txt"
// ¡Tenemos que MODIFICAR la clase FileWriter!
class FileWriter {
    write(content: string): void {
        const filename = "adios.txt";  // ← Modificación necesaria
        console.log(`Writing "${content}" to ${filename}`);
    }
}
```

> "Si no estamos aplicando bien el principio, tenemos que abrir el método donde escribíamos 'hola.txt' y cambiarlo a 'adios.txt'. Esto es una violación al principio de Open/Closed."

### ¿Por qué es un problema?

| Problema | Consecuencia |
|----------|--------------|
| **Modificación directa** | Cambiamos código que ya funcionaba |
| **Riesgo de introducir bugs** | Podemos romper algo que ya estaba bien |
| **No es escalable** | Cada nuevo tipo de archivo requiere modificar la clase |
| **Dependencia de detalles concretos** | El nombre del archivo está fijo en el código |

---

## Solución: Aplicando OCP

### Opción 1: Parámetro (Extensión sin modificación)

```typescript
// ✅ OCP APLICADO - La clase está cerrada a modificación, abierta a extensión

class FileWriter {
    // El nombre del archivo se recibe como parámetro (extensión)
    write(content: string, filename: string): void {
        console.log(`Writing "${content}" to ${filename}`);
        // Lógica real de escritura...
    }
}

// Uso - No necesitamos modificar la clase, solo la extendemos mediante parámetros
const writer = new FileWriter();
writer.write("Hello World", "hola.txt");    // Extensión: nuevo filename
writer.write("Goodbye", "adios.txt");       // Extensión: otro filename
writer.write("Data", "datos.json");         // Extensión: otro formato
```

> "La forma de resolver este principio hubiera sido crear un método que reciba el nombre del archivo como string. No importa si cambiamos de 'hola.txt' a 'adios.txt', la función sigue estando exactamente igual. A eso nos referimos con que esté cerrado al cambio."

### Opción 2: Herencia (Estrategia)

```typescript
// ✅ OCP APLICADO - Abierto a extensión mediante herencia

abstract class FileWriter {
    abstract getFilename(): string;
    
    write(content: string): void {
        const filename = this.getFilename();
        console.log(`Writing "${content}" to ${filename}`);
    }
}

class HolaFileWriter extends FileWriter {
    getFilename(): string {
        return "hola.txt";
    }
}

class AdiosFileWriter extends FileWriter {
    getFilename(): string {
        return "adios.txt";
    }
}

// Uso - No modificamos las clases existentes, creamos nuevas
const writer1 = new HolaFileWriter();
writer1.write("Hello");  // Escribe en hola.txt

const writer2 = new AdiosFileWriter();
writer2.write("Goodbye");  // Escribe en adios.txt
```

### Opción 3: Composición (Estrategia con inyección)

```typescript
// ✅ OCP APLICADO - Composición (recomendada sobre herencia)

interface FileNamingStrategy {
    getFilename(): string;
}

class SimpleFileName implements FileNamingStrategy {
    constructor(private name: string) {}
    getFilename(): string { return this.name; }
}

class TimestampFileName implements FileNamingStrategy {
    getFilename(): string {
        return `log_${Date.now()}.txt`;
    }
}

class FileWriter {
    constructor(private namingStrategy: FileNamingStrategy) {}
    
    write(content: string): void {
        const filename = this.namingStrategy.getFilename();
        console.log(`Writing "${content}" to ${filename}`);
    }
}

// Uso - Podemos cambiar comportamiento sin modificar FileWriter
const writer1 = new FileWriter(new SimpleFileName("hola.txt"));
writer1.write("Hello");

const writer2 = new FileWriter(new TimestampFileName());
writer2.write("Log entry");
```

---

## Comparativa de Enfoques

| Enfoque | Abierto a extensión | Cerrado a modificación | Complejidad |
|---------|---------------------|----------------------|-------------|
| **Parámetro** | ✅ (nuevos valores) | ✅ | Baja |
| **Herencia** | ✅ (nuevas subclases) | ✅ | Media |
| **Composición** | ✅ (nuevas estrategias) | ✅ | Media-Alta |

> "El principio de Open/Closed también se puede lograr de muchas maneras (herencia, patrones de diseño). Pero recuerden que basado en Clean Code se procura usar la composición frente a la herencia."

---

## Ejemplo Más Realista: Calculadora de Descuentos

### Violación de OCP (MALO)

```typescript
// ❌ VIOLACIÓN - Cada nuevo tipo de descuento requiere modificar la clase

class DiscountCalculator {
    calculate(price: number, customerType: string): number {
        if (customerType === "regular") {
            return price;  // Sin descuento
        } else if (customerType === "premium") {
            return price * 0.9;  // 10% descuento
        } else if (customerType === "vip") {
            return price * 0.8;  // 20% descuento
        }
        // 😱 Nuevo tipo "employee": ¡Hay que modificar la clase!
        return price;
    }
}
```

### Aplicando OCP (BUENO)

```typescript
// ✅ OCP - Abierto a nuevos descuentos, cerrado a modificaciones

interface DiscountStrategy {
    apply(price: number): number;
}

class RegularDiscount implements DiscountStrategy {
    apply(price: number): number {
        return price;
    }
}

class PremiumDiscount implements DiscountStrategy {
    apply(price: number): number {
        return price * 0.9;
    }
}

class VipDiscount implements DiscountStrategy {
    apply(price: number): number {
        return price * 0.8;
    }
}

// Extensión: Nuevo tipo de descuento sin modificar código existente
class EmployeeDiscount implements DiscountStrategy {
    apply(price: number): number {
        return price * 0.85;
    }
}

class DiscountCalculator {
    calculate(price: number, strategy: DiscountStrategy): number {
        return strategy.apply(price);
    }
}

// Uso - No modificamos DiscountCalculator, solo creamos nuevas estrategias
const calculator = new DiscountCalculator();
console.log(calculator.calculate(100, new RegularDiscount()));   // 100
console.log(calculator.calculate(100, new PremiumDiscount()));   // 90
console.log(calculator.calculate(100, new VipDiscount()));       // 80
console.log(calculator.calculate(100, new EmployeeDiscount()));  // 85 (nuevo, sin modificar!)
```

---

## Contexto y Flexibilidad

> "El principio de Open/Closed depende mucho del contexto (el framework, el ambiente)."

### ¿Cuándo es aceptable violar OCP?

| Situación | ¿Violar OCP? |
|-----------|--------------|
| Prototipo o MVP | ⚠️ Puede ser aceptable temporalmente |
| Valor que nunca cambia | ✅ Probablemente no hay problema |
| Aplicación pequeña y simple | ⚠️ Depende del juicio |
| Aplicación en producción con cambios frecuentes | ❌ Deberías aplicar OCP |

---

## Resumen de Cómo Aplicar OCP

| Estrategia | Cómo funciona | Cuándo usarla |
|------------|---------------|---------------|
| **Parámetros** | Recibir valores variables como argumentos | Comportamiento simple que varía por datos |
| **Herencia** | Crear subclases que sobrescriben métodos | Cuando hay una relación "es-un" natural |
| **Composición** | Inyectar estrategias o comportamientos | Cuando se prefiere composición sobre herencia (recomendado) |

---

## Frases Clave del Instructor

> "Las entidades deben estar abiertas para la extensión, pero cerradas para la modificación."

> "Si tenemos que abrir el método y cambiar físicamente el valor, es una violación a OCP."

> "La forma de resolverlo es crear un método que reciba el nombre del archivo como parámetro."

> "La función sigue estando exactamente igual. A eso nos referimos con que esté cerrado al cambio."

> "También se puede lograr mediante herencia o patrones de diseño. Pero recuerden: Clean Code procura usar composición frente a herencia."

---

## Resumen Rápido de la Sesión

| Aspecto                      | Detalle                                                |
| ---------------------------- | ------------------------------------------------------ |
| **Principio**                | Open/Closed (OCP) — Abierto/Cerrado                    |
| **Definición**               | Abierto para extensión, cerrado para modificación      |
| **Violación típica**         | Valores fijos (hardcoded) dentro del código            |
| **Solución simple**          | Recibir valores como parámetros                        |
| **Solución avanzada**        | Herencia o composición (estrategia)                    |
| **Recomendación Clean Code** | Composición sobre herencia                             |
| **Contexto**                 | Depende del framework y ambiente                       |
| **Ejemplo clave**            | `write(content, filename)` en lugar de `filename` fijo |
| **Próximo paso**             | Ejemplo práctico con código                            |