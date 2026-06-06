# Principio de Sustitución de Liskov (LSP) — Solución Práctica

**Objetivos:**

- Aplicar el Principio de Sustitución de Liskov (LSP) usando clases abstractas
- Aplicar el Principio Abierto/Cerrado (OCP) mediante una abstracción común
- Eliminar el uso de `instanceof` y condicionales por tipo
- Permitir añadir nuevos vehículos sin modificar código existente
- Utilizar clases abstractas y métodos abstractos en TypeScript
- Priorizar legibilidad sobre optimizaciones microscópicas

---

## Solución: Aplicando LSP y OCP

### Paso 1: Crear una Clase Abstracta `Vehicle`

```typescript
// ✅ ABSTRACCIÓN COMÚN - LSP y OCP aplicados

abstract class Vehicle {
    // Método abstracto: todas las subclases DEBEN implementarlo
    abstract getNumberOfSeats(): number;
}
```

> "Una clase abstracta sirve principalmente para trabajar con herencia. Las subclases deben implementar los métodos abstractos."

### Paso 2: Hacer que Todas las Clases Hereden de `Vehicle`

```typescript
// ✅ Cada clase implementa el método abstracto

class Tesla extends Vehicle {
    getNumberOfSeats(): number {
        return 7;
    }
}

class Audi extends Vehicle {
    getNumberOfSeats(): number {
        return 2;
    }
}

class Toyota extends Vehicle {
    getNumberOfSeats(): number {
        return 5;
    }
}

class Honda extends Vehicle {
    getNumberOfSeats(): number {
        return 5;
    }
}

class Volvo extends Vehicle {
    getNumberOfSeats(): number {
        return 5;
    }
}

class Ford extends Vehicle {
    getNumberOfSeats(): number {
        return 4;
    }
}
```

### Paso 3: Refactorizar la Función `printSeats`

**Antes (violaba LSP y OCP):**

```typescript
// ❌ ANTES - Violaba ambos principios
function printSeats(vehicles: (Tesla | Audi | Toyota | Honda)[]): void {
    for (const vehicle of vehicles) {
        if (vehicle instanceof Tesla) {
            console.log(`Tesla seats: ${vehicle.getNumberOfTeslaSeats()}`);
        } else if (vehicle instanceof Audi) {
            console.log(`Audi seats: ${vehicle.getNumberOfAudiSeats()}`);
        }
        // ... más condiciones
    }
}
```

**Después (LSP + OCP aplicados):**

```typescript
// ✅ DESPUÉS - Usando abstracción y reflexión

function printSeats(vehicles: Vehicle[]): void {
    vehicles.forEach(vehicle => {
        const className = vehicle.constructor.name;
        const seats = vehicle.getNumberOfSeats();
        console.log(`${className} seats: ${seats}`);
    });
}
```

> "Si yo quisiera crear nuevos vehículos, simplemente extiendo `Vehicle` y eso es todo lo que voy a necesitar. No tengo que modificar `printSeats`."

---

## Código Final Refactorizado

```typescript
// Archivo: 03-liskov-b.ts (REFACTORIZADO)

(() => {
    // ============================================
    // CLASE ABSTRACTA (Abstracción común)
    // ============================================
    
    abstract class Vehicle {
        abstract getNumberOfSeats(): number;
    }
    
    // ============================================
    // IMPLEMENTACIONES CONCRETAS
    // ============================================
    
    class Tesla extends Vehicle {
        getNumberOfSeats(): number {
            return 7;
        }
    }
    
    class Audi extends Vehicle {
        getNumberOfSeats(): number {
            return 2;
        }
    }
    
    class Toyota extends Vehicle {
        getNumberOfSeats(): number {
            return 5;
        }
    }
    
    class Honda extends Vehicle {
        getNumberOfSeats(): number {
            return 5;
        }
    }
    
    class Volvo extends Vehicle {
        getNumberOfSeats(): number {
            return 5;
        }
    }
    
    class Ford extends Vehicle {
        getNumberOfSeats(): number {
            return 4;
        }
    }
    
    // ============================================
    // FUNCIÓN GENÉRICA (Cumple LSP y OCP)
    // ============================================
    
    function printSeats(vehicles: Vehicle[]): void {
        vehicles.forEach(vehicle => {
            const className = vehicle.constructor.name;
            const seats = vehicle.getNumberOfSeats();
            console.log(`${className} seats: ${seats}`);
        });
    }
    
    // ============================================
    // USO - Cualquier subclase de Vehicle es aceptada
    // ============================================
    
    const tesla = new Tesla();
    const audi = new Audi();
    const toyota = new Toyota();
    const honda = new Honda();
    const volvo = new Volvo();
    const ford = new Ford();
    
    const vehicles = [tesla, audi, toyota, honda, volvo, ford];
    printSeats(vehicles);
})();
```

**Salida en consola:**

```
Tesla seats: 7
Audi seats: 2
Toyota seats: 5
Honda seats: 5
Volvo seats: 5
Ford seats: 4
```

---

## Clases Abstractas en TypeScript

### ¿Qué son?

> "Las clases abstractas son clases que están directamente creadas desde su concepción para ser heredadas por otras."

| Característica | Explicación |
|----------------|-------------|
| **No se pueden instanciar** | `new Vehicle()` ❌ (error) |
| **Pueden tener métodos abstractos** | Métodos que las subclases DEBEN implementar |
| **Pueden tener métodos concretos** | Métodos con implementación que heredan las subclases |
| **Pueden tener propiedades** | Estado compartido entre subclases |

### Métodos Abstractos vs Concretos

```typescript
abstract class Vehicle {
    // Método abstracto: las subclases DEBEN implementarlo
    abstract getNumberOfSeats(): number;
    
    // Método concreto: todas las subclases lo heredan
    getDescription(): string {
        return `This vehicle has ${this.getNumberOfSeats()} seats.`;
    }
}

class Tesla extends Vehicle {
    getNumberOfSeats(): number {
        return 7;  // ← Obligatorio implementar
    }
    // getDescription() se hereda automáticamente (no necesario reimplementar)
}
```

> "Prefiero utilizar métodos abstractos. El código es más limpio y las clases que extienden deben implementar esos métodos."

---

## Verificación de LSP y OCP

### LSP (Sustitución de Liskov) - CUMPLIDO

```typescript
// ✅ Podemos sustituir Vehicle por cualquier subclase

function processVehicle(vehicle: Vehicle): void {
    console.log(vehicle.getNumberOfSeats());
}

processVehicle(new Tesla());   // ✅ 7
processVehicle(new Audi());    // ✅ 2
processVehicle(new Ford());    // ✅ 4
processVehicle(new Volvo());   // ✅ 5
// Todas funcionan sin modificar la función
```

### OCP (Abierto/Cerrado) - CUMPLIDO

```typescript
// ✅ Añadir un nuevo vehículo NO requiere modificar código existente

// 1. Solo crear la nueva clase
class BMW extends Vehicle {
    getNumberOfSeats(): number {
        return 4;
    }
}

// 2. Usarla directamente (sin modificar printSeats)
const bmw = new BMW();
const vehicles = [tesla, audi, bmw];  // ← Array mixto, funciona
printSeats(vehicles);  // ← No se modificó esta función
```

---

## Comparativa: Antes vs Después

| Aspecto | Antes (Violación) | Después (LSP + OCP) |
|---------|-------------------|----------------------|
| **Métodos** | `getNumberOfTeslaSeats()`, `getNumberOfAudiSeats()`, etc. | `getNumberOfSeats()` (común) |
| **Función printSeats** | Usa `instanceof` y condicionales | Usa polimorfismo y reflexión |
| **Nuevo vehículo** | Modificar `printSeats` (firma y cuerpo) | Solo crear nueva clase |
| **Líneas de código en printSeats** | ~15 líneas (crece con cada vehículo) | 4 líneas (fijas) |
| **Mantenimiento** | Alto (cada vehículo requiere cambios) | Bajo (aislado a la nueva clase) |

---

## Priorizar Legibilidad sobre Optimización

> "Si el código fácil de leer es ligeramente más lento pero no hay ningún beneficio perceptible en tiempo de ejecución, prioricen la lectura de su código."

```typescript
// Opción 1: Una sola línea (difícil de leer)
vehicles.forEach(v => console.log(`${v.constructor.name} seats: ${v.getNumberOfSeats()}`));

// Opción 2: Más líneas (más fácil de leer)
vehicles.forEach(vehicle => {
    const className = vehicle.constructor.name;
    const seats = vehicle.getNumberOfSeats();
    console.log(`${className} seats: ${seats}`);
});
```

> "¿Qué difícil saber eso? Porque es subjetivo y depende de cada programador. Pero en este caso, la versión más legible es claramente mejor."

---

## Resumen del Principio LSP

> "En pocas palabras, LSP dice que ustedes deberían poder tener clases o métodos que reciban como argumento sus clases base y no tener que hacer modificaciones en el mismo."

```typescript
// ❌ Violación LSP
function printSeats(vehicles: Tesla[] | Audi[] | Toyota[]) { }  // Tipos específicos

// ✅ LSP cumplido
function printSeats(vehicles: Vehicle[]) { }  // Abstracción común
```

> "Si no funciona, significa que estoy violando el Principio de Sustitución de Liskov."

---

## Frases Clave del Instructor

> "Las clases abstractas sirven principalmente para trabajar con herencia. Las subclases deben implementar los métodos abstractos."

> "El código es más limpio cuando usamos métodos abstractos."

> "Si yo quisiera crear nuevos vehículos, simplemente extiendo `Vehicle` y eso es todo."

> "Qué fácil fue después: el código quedó mucho más fácil de leer y mantener."

> "Si el código fácil de leer es ligeramente más lento pero no hay beneficio perceptible, prioricen la legibilidad."

> "Cada uno de esos vehículos está siendo extendido de la clase base. Si no funciona, estoy violando LSP."

---

## Resumen Rápido de la Sesión

| Aspecto | Detalle |
|---------|---------|
| **Archivo final** | `03-liskov-b.ts` |
| **Abstracción** | Clase abstracta `Vehicle` |
| **Método abstracto** | `getNumberOfSeats(): number` |
| **Nuevo `printSeats`** | Usa `Vehicle[]` y `constructor.name` |
| **LSP cumplido** | Cualquier subclase de Vehicle es aceptada |
| **OCP cumplido** | Nuevos vehículos no requieren modificar `printSeats` |
| **Eliminado** | `instanceof`, condicionales, métodos específicos |
| **Legibilidad** | Priorizada sobre optimizaciones microscópicas |
| **Lección clave** | Abstracciones + polimorfismo = código mantenible |