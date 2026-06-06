# Ejercicio Práctico — Violación de LSP y OCP en un Sistema de Vehículos

**Objetivos:**

- Identificar una violación del Principio de Sustitución de Liskov (LSP) en código real
- Identificar una violación del Principio Abierto/Cerrado (OCP) en el mismo código
- Comprender cómo las implementaciones específicas por clase rompen la sustitución
- Reconocer el problema de añadir nuevos tipos (ej: Volvo) que requieren modificar funciones existentes
- Preparar el terreno para la refactorización aplicando LSP y OCP

---

## Configuración del Ejercicio

### Archivos a Crear

```bash
# En la carpeta source/solid/
03-liskov-a.ts     # Versión que viola LSP y OCP
03-liskov-b.ts     # Versión para refactorizar (próxima clase)
```

### Contenido Inicial (desde GIST)

```typescript
// Archivo: 03-liskov-a.ts (VIOLA LSP y OCP)

// ============================================
// CLASES DE VEHÍCULOS (Cada una con método específico)
// ============================================

class Tesla {
    getNumberOfTeslaSeats(): number {
        return 7;
    }
}

class Audi {
    getNumberOfAudiSeats(): number {
        return 2;
    }
}

class Toyota {
    getNumberOfToyotaSeats(): number {
        return 5;
    }
}

class Honda {
    getNumberOfHondaSeats(): number {
        return 5;
    }
}

// ============================================
// FUNCIÓN QUE VIOLA LSP y OCP
// ============================================

function printSeats(vehicles: (Tesla | Audi | Toyota | Honda)[]): void {
    for (const vehicle of vehicles) {
        // ❌ Cada tipo requiere un tratamiento específico
        if (vehicle instanceof Tesla) {
            console.log(`Tesla seats: ${vehicle.getNumberOfTeslaSeats()}`);
        } else if (vehicle instanceof Audi) {
            console.log(`Audi seats: ${vehicle.getNumberOfAudiSeats()}`);
        } else if (vehicle instanceof Toyota) {
            console.log(`Toyota seats: ${vehicle.getNumberOfToyotaSeats()}`);
        } else if (vehicle instanceof Honda) {
            console.log(`Honda seats: ${vehicle.getNumberOfHondaSeats()}`);
        }
    }
}

// ============================================
// USO
// ============================================

const tesla = new Tesla();
const audi = new Audi();
const toyota = new Toyota();
const honda = new Honda();

const vehicles = [tesla, audi, toyota, honda];
printSeats(vehicles);
```

### Ejecución Inicial

```typescript
// En main.ts
import './solid/03-liskov-a';

// Luego:
// yarn dev
```

**Salida en consola:**

```
Tesla seats: 7
Audi seats: 2
Toyota seats: 5
Honda seats: 5
```

---

## Análisis del Problema

### ¿Qué está mal?

| Problema | Explicación |
|----------|-------------|
| **Métodos específicos por clase** | `getNumberOfTeslaSeats()`, `getNumberOfAudiSeats()`, etc. |
| **Instanceof en printSeats** | La función tiene que saber qué tipo de vehículo es cada uno |
| **Violación de LSP** | No podemos sustituir un vehículo por otro sin modificar la función |
| **Violación de OCP** | Para añadir un nuevo vehículo (Volvo), hay que MODIFICAR `printSeats` |

### Violación de LSP (Sustitución de Liskov)

```typescript
// ❌ No podemos sustituir un vehículo por otro fácilmente

// Función que espera un Tesla
function processTesla(tesla: Tesla): void {
    console.log(tesla.getNumberOfTeslaSeats());
}

// No podemos pasarle un Audi aunque también tenga asientos
processTesla(audi);  // ❌ Error: Audi no es asignable a Tesla
```

**Lo que debería pasar (LSP):**

```typescript
// ✅ Idealmente, cualquier vehículo debería poder usarse donde se espera un vehículo
function printSeats(vehicle: Vehicle): void {
    console.log(vehicle.getNumberOfSeats());  // ← Método común
}

printSeats(tesla);  // ✅ Funciona
printSeats(audi);   // ✅ Funciona
printSeats(toyota); // ✅ Funciona
```

### Violación de OCP (Abierto/Cerrado)

```typescript
// ❌ Para añadir Volvo, HAY QUE MODIFICAR printSeats

class Volvo {
    getNumberOfVolvoSeats(): number {
        return 5;
    }
}

// ¡Hay que modificar esta función!
function printSeats(vehicles: (Tesla | Audi | Toyota | Honda | Volvo)[]): void {
    for (const vehicle of vehicles) {
        if (vehicle instanceof Tesla) {
            console.log(`Tesla seats: ${vehicle.getNumberOfTeslaSeats()}`);
        } else if (vehicle instanceof Audi) {
            console.log(`Audi seats: ${vehicle.getNumberOfAudiSeats()}`);
        } else if (vehicle instanceof Toyota) {
            console.log(`Toyota seats: ${vehicle.getNumberOfToyotaSeats()}`);
        } else if (vehicle instanceof Honda) {
            console.log(`Honda seats: ${vehicle.getNumberOfHondaSeats()}`);
        } else if (vehicle instanceof Volvo) {  // ← Nueva condición añadida
            console.log(`Volvo seats: ${vehicle.getNumberOfVolvoSeats()}`);
        }
    }
}
```

---

## El Problema de Añadir un Nuevo Vehículo (Volvo)

### Intentando añadir Volvo al código actual

```typescript
// 1. Crear la clase Volvo (fácil)
class Volvo {
    getNumberOfVolvoSeats(): number {
        return 5;
    }
}

// 2. Añadirlo al array (fácil)
const volvo = new Volvo();
const vehicles = [tesla, audi, toyota, honda, volvo];

// 3. ¡Problema! printSeats no acepta Volvo
printSeats(vehicles);
// Error: Argument of type 'Volvo' is not assignable to parameter of type 'Tesla | Audi | Toyota | Honda'

// 4. Hay que modificar la función printSeats (la firma y el cuerpo)
function printSeats(vehicles: (Tesla | Audi | Toyota | Honda | Volvo)[]): void {
    // ... añadir nuevo case para Volvo
}
```

> "Puede que el día de mañana tengas otro: Volvo, Alfa Romeo, Ferrari. Un montón de modificaciones para que ahora mi función acepte esas nuevas clases."

---

## ¿Cuál es la Raíz del Problema?

### Falta de una Abstracción Común

```typescript
// ❌ Cada clase tiene su propio método con nombre diferente
class Tesla {
    getNumberOfTeslaSeats(): number { }
}

class Audi {
    getNumberOfAudiSeats(): number { }
}

// ✅ Lo que deberían tener: una interfaz común
interface Vehicle {
    getNumberOfSeats(): number;
}

class Tesla implements Vehicle {
    getNumberOfSeats(): number { }  // ← Método unificado
}

class Audi implements Vehicle {
    getNumberOfSeats(): number { }  // ← Método unificado
}
```

---

## Síntomas de Violación de LSP en este Código

| Síntoma | ¿Cómo se manifiesta? |
|---------|---------------------|
| **Instanceof en funciones** | `if (vehicle instanceof Tesla)` |
| **Métodos con nombres específicos** | `getNumberOfTeslaSeats()` vs `getNumberOfAudiSeats()` |
| **Tipos en unión explícita** | `(Tesla \| Audi \| Toyota \| Honda)[]` |
| **Nuevos tipos requieren modificación** | Añadir Volvo → modificar `printSeats` |

---

## Lo que Viene

> "En la próxima clase vamos a resolver estas violaciones aplicando LSP y OCP. Voy a estar seguro de que más de uno de ustedes ya sabe cómo solventar esto."

**Soluciones que veremos:**
1. Crear una interfaz `Vehicle` con método `getNumberOfSeats()`
2. Hacer que todas las clases implementen esa interfaz
3. Refactorizar `printSeats` para trabajar con la abstracción
4. Demostrar que añadir Volvo no requiere modificar `printSeats`

---

## Frases Clave del Instructor

> "Aprendo más fácilmente si estoy viendo código de programación."

> "Este código viola dos principios: LSP (Sustitución de Liskov) y OCP (Abierto/Cerrado)."

> "Si quisieras aceptar un nuevo vehículo, tendrías que venir a la función y hacer la modificación."

> "Cada nuevo vehículo significa: modificar la función, modificar el tipo, modificar el cuerpo."

> "Un montón de modificaciones para que ahora mi función acepte esa nueva clase."

> "El código funciona, pero no estamos aplicando estos dos principios."

---

## Resumen Rápido de la Sesión

| Aspecto                    | Detalle                                           |
| -------------------------- | ------------------------------------------------- |
| **Archivos creados**       | `03-liskov-a.ts`, `03-liskov-b.ts`                |
| **Clases existentes**      | Tesla, Audi, Toyota, Honda                        |
| **Método en cada clase**   | Específico: `getNumberOfTeslaSeats()`, etc.       |
| **Función problemática**   | `printSeats()`                                    |
| **Problema en printSeats** | Usa `instanceof` para detectar tipo               |
| **Violación LSP**          | No se puede sustituir un vehículo por otro        |
| **Violación OCP**          | Nuevos vehículos requieren modificar `printSeats` |
| **Añadir Volvo**           | Requiere modificar `printSeats` (firma y cuerpo)  |
| **Solución anticipada**    | Interfaz común `Vehicle` con método unificado     |
| **Próximo paso**           | Refactorización aplicando LSP y OCP               |