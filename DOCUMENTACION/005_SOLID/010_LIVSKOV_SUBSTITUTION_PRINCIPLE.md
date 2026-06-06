# Principio de Sustitución de Liskov (LSP) — Liskov Substitution Principle

**Objetivos:**

- Comprender la definición del Principio de Sustitución de Liskov (LSP)
- Identificar el origen del nombre (Barbara Liskov, Premio Turing)
- Entender que las clases derivadas deben poder sustituir a sus clases base
- Reconocer que violar LSP produce comportamientos inesperados en el sistema
- Aprender a detectar violaciones comunes del principio

---

## El Tercer Principio SOLID: Liskov Substitution (LSP)

> "Es momento de hablar sobre el tercer principio SOLID, que es Liskov Substitution o la Sustitución de Liskov."

---

## ¿Por qué se llama "Liskov Substitution"?

### El Origen del Nombre

> "El nombre lo recibe gracias a la doctora Barbara Jane Liskov, más conocida como Barbara Liskov."

**Barbara Liskov:**

| Datos | Información |
|-------|-------------|
| **Nombre completo** | Barbara Jane Liskov |
| **Premio** | Premio Turing (el "Nobel" de la informática) |
| **Año del premio** | 2008 (se muestra en las imágenes del instructor) |
| **Contribuciones** | Fundamentos prácticos y teóricos de lenguajes de programación, abstracción de datos, tolerancia a fallas, computación distribuida |

> "Barbara Liskov recibió el Premio Turing, que es, por decirlo así, el Premio Nobel para lo que es relacionado a informática."

**Logro según Wikipedia:**

> "Por sus contribuciones a los fundamentos prácticos y teóricos del lenguaje de programación y el diseño de sistemas, especialmente relacionados con la abstracción de datos, la tolerancia a fallas y la computación distribuida."

---

## Definición Formal del Principio LSP

### La Definición Original

> "Un subtipo de T (U) debería poder ser sustituido por cualquier instancia de T sin alterar las propiedades del sistema."

```typescript
// Definición formal
// Si U es un subtipo de T, cualquier instancia de T debería poder ser reemplazada
// por cualquier instancia de U sin que el sistema deje de funcionar
// o se presenten comportamientos inesperados.
```

### Explicación en Palabras Simples

> "Si una clase A es extendida por una clase B, deberíamos ser capaces de sustituir cualquier instancia de A por cualquier objeto de B, sin que el sistema deje de funcionar o se comporten de manera inesperada."

```typescript
// Ejemplo conceptual (BUENO)
class Bird {
    move(): string {
        return "Moving...";
    }
}

class Sparrow extends Bird {
    move(): string {
        return "Flying...";
    }
}

class Penguin extends Bird {
    move(): string {
        return "Swimming...";  // ← No vuela, pero sigue siendo un pájaro que se mueve
    }
}

// ✅ LSP cumplido: Podemos sustituir Bird por Sparrow o Penguin
function makeItMove(bird: Bird): void {
    console.log(bird.move());  // Funciona con cualquier subclase
}

makeItMove(new Bird());      // "Moving..."
makeItMove(new Sparrow());   // "Flying..."
makeItMove(new Penguin());   // "Swimming..."  ← Sigue funcionando
```

---

## Violación Común de LSP

### El Problema de las Clases que no Pueden Sustituir a su Base

```typescript
// ❌ VIOLACIÓN DE LSP

class Bird {
    fly(): string {
        return "Flying...";
    }
}

class Sparrow extends Bird {
    fly(): string {
        return "Sparrow flying...";
    }
}

class Penguin extends Bird {
    fly(): string {
        // ❌ Los pingüinos no vuelan
        throw new Error("Penguins can't fly!");
    }
}

// Función que espera un Bird
function makeItFly(bird: Bird): void {
    console.log(bird.fly());  // ← Esto explota con Penguin
}

makeItFly(new Sparrow());   // ✅ Funciona
makeItFly(new Penguin());   // ❌ Error: "Penguins can't fly!"
```

### ¿Por qué es una violación?

| Aspecto | Problema |
|---------|----------|
| **Contrato roto** | La clase base promete que puede volar, pero Penguin no puede |
| **Comportamiento inesperado** | La función `makeItFly` falla con Penguin |
| **No sustituible** | No podemos usar Penguin donde se espera un Bird |

---

## Aplicando LSP Correctamente

### Rediseñando la Jerarquía

```typescript
// ✅ LSP APLICADO - Diseño que respeta el principio

// Clase base con comportamiento común
class Bird {
    move(): string {
        return "Moving...";
    }
}

// Interfaz para aves que vuelan
interface Flyable {
    fly(): string;
}

// Interfaz para aves que nadan
interface Swimmable {
    swim(): string;
}

// Cada subclase implementa solo lo que puede hacer
class Sparrow extends Bird implements Flyable {
    move(): string {
        return "Sparrow moving...";
    }
    
    fly(): string {
        return "Sparrow flying...";
    }
}

class Penguin extends Bird implements Swimmable {
    move(): string {
        return "Penguin moving...";
    }
    
    swim(): string {
        return "Penguin swimming...";
    }
}

// Las funciones ahora son específicas para lo que necesitan
function makeItFly(bird: Flyable): void {
    console.log(bird.fly());  // Solo funciona con aves que vuelan
}

function makeItSwim(bird: Swimmable): void {
    console.log(bird.swim());  // Solo funciona con aves que nadan
}

// Uso - No hay sorpresas
makeItFly(new Sparrow());   // ✅ "Sparrow flying..."
makeItSwim(new Penguin());  // ✅ "Penguin swimming..."
```

---

## Otro Ejemplo Clásico: Rectángulo vs Cuadrado

### Violación de LSP (Problema clásico)

```typescript
// ❌ VIOLACIÓN DE LSP - El cuadrado no puede sustituir al rectángulo

class Rectangle {
    constructor(protected width: number, protected height: number) {}
    
    setWidth(width: number): void {
        this.width = width;
    }
    
    setHeight(height: number): void {
        this.height = height;
    }
    
    getArea(): number {
        return this.width * this.height;
    }
}

class Square extends Rectangle {
    constructor(side: number) {
        super(side, side);
    }
    
    setWidth(width: number): void {
        this.width = width;
        this.height = width;  // ← El cuadrado debe mantener lados iguales
    }
    
    setHeight(height: number): void {
        this.width = height;
        this.height = height;  // ← El cuadrado debe mantener lados iguales
    }
}

// Función que espera un Rectangle
function resizeRectangle(rect: Rectangle): void {
    rect.setWidth(5);
    rect.setHeight(10);
    console.log(rect.getArea());  // ¿Cuánto esperamos?
}

const rectangle = new Rectangle(2, 3);
resizeRectangle(rectangle);  // ✅ Área: 5 * 10 = 50 (esperado)

const square = new Square(4);
resizeRectangle(square);     // ❌ Área: 10 * 10 = 100 (¡No es lo esperado!)
// El cuadrado se comportó diferente a lo que la función esperaba
```

### Solución: No forzar una jerarquía incorrecta

```typescript
// ✅ LSP APLICADO - Diseño correcto

interface Shape {
    getArea(): number;
}

class Rectangle implements Shape {
    constructor(private width: number, private height: number) {}
    
    setWidth(width: number): void { this.width = width; }
    setHeight(height: number): void { this.height = height; }
    
    getArea(): number {
        return this.width * this.height;
    }
}

class Square implements Shape {
    constructor(private side: number) {}
    
    setSide(side: number): void { this.side = side; }
    
    getArea(): number {
        return this.side * this.side;
    }
}

// Función que trabaja con Shape, no con Rectangle
function printArea(shape: Shape): void {
    console.log(shape.getArea());  // Funciona con cualquier Shape
}
```

---

## Resumen de Violaciones Comunes de LSP

| Violación | Ejemplo | Solución |
|-----------|---------|----------|
| **Método que no aplica** | `Penguin.fly()` lanza error | Separar interfaces (Flyable, Swimmable) |
| **Comportamiento diferente** | `Square.setWidth()` modifica altura | No heredar si no cumple el contrato |
| **Precondiciones más fuertes** | Subclase requiere más validaciones | Mantener o relajar precondiciones |
| **Postcondiciones más débiles** | Subclase devuelve menos de lo prometido | Mantener o fortalecer postcondiciones |

---

## Lo que Viene

> "Todo esto es difícil de comprender porque es muy abstracto. ¿Qué les parece si hacemos un ejemplo en el cual primero violentamos LSP (junto con SRP) y luego lo aplicamos? Estoy seguro de que más de uno de ustedes ya lo aplica sin darse cuenta."

**Próximo ejercicio:**
- Código que viola LSP
- Identificación de problemas
- Refactorización aplicando LSP

---

## Frases Clave del Instructor

> "El principio de Sustitución de Liskov es relativamente sencillo y posiblemente más de uno de ustedes ya lo está aplicando sin darse cuenta."

> "El nombre lo recibe gracias a Barbara Liskov, quien recibió el Premio Turing (el Nobel de la informática)."

> "Un subtipo debería poder ser sustituido por cualquier instancia de su tipo base sin alterar las propiedades del sistema."

> "Si una clase A es extendida por una clase B, deberíamos poder sustituir A por B sin que el sistema deje de funcionar."

> "Esto es difícil de comprender porque es muy abstracto. Vamos a hacer un ejemplo práctico."

---

## Resumen Rápido de la Sesión

| Aspecto               | Detalle                                                      |
| --------------------- | ------------------------------------------------------------ |
| **Principio**         | Liskov Substitution (LSP)                                    |
| **Nombre**            | Homenaje a Barbara Liskov (Premio Turing 2008)               |
| **Definición**        | Las clases derivadas deben poder sustituir a sus clases base |
| **Violación típica**  | Subclase que no puede hacer lo que promete la base           |
| **Ejemplo violación** | `Penguin extends Bird` con método `fly()` que lanza error    |
| **Ejemplo clásico**   | `Square extends Rectangle` (problema de herencia incorrecta) |
| **Solución**          | Usar interfaces específicas (Flyable, Swimmable)             |
| **Relación**          | LSP está relacionado con SRP y OCP                           |
| **Próximo paso**      | Ejemplo práctico de violación y corrección de LSP            |