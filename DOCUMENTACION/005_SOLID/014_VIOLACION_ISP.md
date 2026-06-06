# Ejercicio Práctico — Violación del Principio de Segregación de Interfaces (ISP)

**Objetivos:**

- Identificar una violación del Principio de Segregación de Interfaces (ISP) en un ejemplo con aves
- Comprender cómo una interfaz "gorda" obliga a implementar métodos innecesarios
- Reconocer el problema de las clases que dependen de interfaces que no utilizan completamente
- Identificar cómo los cambios en la interfaz afectan a todas las clases que la implementan
- Preparar el terreno para la refactorización aplicando ISP

---

## Configuración del Ejercicio

### Creación del Archivo

```bash
# En la carpeta source/solid/
04-segregation.ts
```

### Código Inicial (Violación de ISP)

```typescript
// Archivo: 04-segregation.ts (VIOLA ISP)

// ============================================
// INTERFAZ "GORDA" - Demasiados métodos no relacionados
// ============================================

interface Bird {
    fly(): void;
    eat(): void;
    run(): void;
    swim(): void;
}

// ============================================
// CLASE 1: TUCÁN (Puede volar, comer y correr, pero no nadar)
// ============================================

class Toucan implements Bird {
    fly(): void {
        console.log("Toucan flying...");
    }
    
    eat(): void {
        console.log("Toucan eating...");
    }
    
    run(): void {
        console.log("Toucan running...");
    }
    
    swim(): void {
        // ❌ Los tucanes no nadan, pero me obligan a implementarlo
        throw new Error("Toucan can't swim!");
    }
}

// ============================================
// CLASE 2: COLIBRÍ (Puede volar, comer y correr)
// ============================================

class Hummingbird implements Bird {
    fly(): void {
        console.log("Hummingbird flying...");
    }
    
    eat(): void {
        console.log("Hummingbird eating...");
    }
    
    run(): void {
        console.log("Hummingbird running...");
    }
    
    swim(): void {
        // ❌ Los colibríes no nadan
        throw new Error("Hummingbird can't swim!");
    }
}

// ============================================
// CLASE 3: AVESTRUZ (No vuela, pero come y corre. No nada)
// ============================================

class Ostrich implements Bird {
    fly(): void {
        // ❌ Las avestruces no vuelan
        throw new Error("Ostrich can't fly!");
    }
    
    eat(): void {
        console.log("Ostrich eating...");
    }
    
    run(): void {
        console.log("Ostrich running...");
    }
    
    swim(): void {
        // ❌ Las avestruces no nadan
        throw new Error("Ostrich can't swim!");
    }
}

// ============================================
// CLASE 4: PINGÜINO (No vuela, come, corre y nada)
// ============================================

class Penguin implements Bird {
    fly(): void {
        // ❌ Los pingüinos no vuelan
        throw new Error("Penguin can't fly!");
    }
    
    eat(): void {
        console.log("Penguin eating...");
    }
    
    run(): void {
        console.log("Penguin running...");
    }
    
    swim(): void {
        console.log("Penguin swimming...");
    }
}
```

---

## Análisis del Problema

### ¿Qué está mal?

| Problema | Explicación |
|----------|-------------|
| **Interfaz "gorda"** | `Bird` tiene 4 métodos: `fly`, `eat`, `run`, `swim` |
| **Métodos no aplicables** | Avestruz no vuela, Pingüino no vuela, Tucán no nada |
| **Implementaciones con error** | Cada clase lanza `Error` para métodos que no aplican |
| **Alto acoplamiento** | Cambios en `fly` afectan a Avestruz aunque no vuela |

> "La avestruz no vuela. Si nosotros hiciéramos esto, podríamos hacer algo como `throw new Error('Esta ave no vuela')`, pero no tiene mucho sentido hacerlo de esta manera. Esto está violentando el Principio de Segregación de Interfaces."

### El Problema de los Cambios en la Interfaz

```typescript
// 😱 Imagina que la interfaz Bird cambia:

interface Bird {
    fly(): number;      // ← Antes era void, ahora retorna número
    eat(): void;
    run(): void;
    swim(): void;
}

// ¡TODAS las clases que implementan Bird se ven afectadas!
// Toucan, Hummingbird, Ostrich, Penguin - todas tienen que modificar fly()
// Incluso Ostrich, que no vuela, tiene que modificar fly()
```

> "¿Por qué tenemos que corregir a la avestruz? ¿Por qué, si la avestruz no vuela? Voy a tener que hacer modificaciones a una clase que está simplemente implementando un método que no usa en absoluto."

---

## Añadiendo un Nuevo Método (El Problema se Agrava)

### Extendiendo el Ejemplo

```typescript
// Queremos añadir un método swim() porque el pingüino nada

interface Bird {
    fly(): void;
    eat(): void;
    run(): void;
    swim(): void;  // ← Nuevo método
}

// ❗ TOUS les clases deben implementar swim() aunque no lo necesiten
class Toucan implements Bird {
    // ... métodos existentes
    swim(): void {
        throw new Error("Toucan can't swim!");  // ← Forzado
    }
}

class Ostrich implements Bird {
    // ... métodos existentes
    swim(): void {
        throw new Error("Ostrich can't swim!");  // ← Forzado
    }
}
```

> "Idealmente, vamos a terminar viniendo acá y colocando `swim` y ahora tengo que obligar a las demás clases a implementar métodos que no van a usar solo para cumplir la interfaz."

---

## La Analogía de las Aves

### Representación Visual

```
INTERFAZ BIRD (GORDA)
┌─────────────────────────────────────┐
│  + fly(): void                      │
│  + eat(): void                      │
│  + run(): void                      │
│  + swim(): void                     │
└─────────────────────────────────────┘
         │              │              │              │
         ▼              ▼              ▼              ▼
    ┌────────┐    ┌────────────┐    ┌────────┐    ┌─────────┐
    │ TUCÁN  │    │ COLIBRÍ    │    │AVESTRUZ│    │PINGÜINO │
    ├────────┤    ├────────────┤    ├────────┤    ├─────────┤
    │ fly ✅ │    │ fly ✅     │    │ fly ❌ │    │ fly ❌  │
    │ eat ✅ │    │ eat ✅     │    │ eat ✅ │    │ eat ✅  │
    │ run ✅ │    │ run ✅     │    │ run ✅ │    │ run ✅  │
    │ swim ❌│    │ swim ❌    │    │ swim ❌│    │ swim ✅ │
    └────────┘    └────────────┘    └────────┘    └─────────┘

    ❌ Métodos que lanzan errores o están vacíos = Violación de ISP
```

---

## Lo que Viene

> "Vamos a resolver esto en el próximo video. Van a ver que es sencillo y tiene mucho sentido."

**Solución anticipada:**

```typescript
// ✅ Lo que buscaremos - Interfaces segregadas

interface Flyable {
    fly(): void;
}

interface Eatable {
    eat(): void;
}

interface Runnable {
    run(): void;
}

interface Swimmable {
    swim(): void;
}

// Cada clase implementa SOLO lo que necesita
class Toucan implements Flyable, Eatable, Runnable {
    fly(): void { console.log("Toucan flying..."); }
    eat(): void { console.log("Toucan eating..."); }
    run(): void { console.log("Toucan running..."); }
    // No implementa swim() porque no nada
}

class Penguin implements Eatable, Runnable, Swimmable {
    eat(): void { console.log("Penguin eating..."); }
    run(): void { console.log("Penguin running..."); }
    swim(): void { console.log("Penguin swimming..."); }
    // No implementa fly() porque no vuela
}
```

---

## Deuda Técnica y Planificación

> "Este es nuevamente el precio de la deuda técnica que venimos arrastrando al no planificar correctamente nuestro ejercicio."

| Momento | Situación | Lección |
|---------|-----------|---------|
| **Inicio del proyecto** | Solo aves voladoras | Interfaz `Bird` con `fly`, `eat`, `run` era suficiente |
| **Nuevo requerimiento** | Añadir pingüino que nada | Se añade `swim` a la interfaz |
| **Consecuencia** | Todas las aves se ven afectadas | Las interfaces deben ser estables o segregadas |

> "No me interesa qué tipo de deuda técnica hay. Hay deuda técnica que se adquiere conforme van avanzando el proyecto. Tal vez cuando empezaron no iban a manejar aves que nadan, pero después llegó el nuevo requerimiento."

---

## Frases Clave del Instructor

> "La avestruz no vuela. Si tuviéramos que implementar `fly`, podríamos hacer `throw new Error`, pero no tiene mucho sentido. Esto violenta ISP."

> "¿Por qué tenemos que corregir a la avestruz si no vuela? Voy a tener que hacer modificaciones a una clase que simplemente está implementando un método que no usa."

> "Vamos a terminar obligando a las demás clases a implementar métodos que no van a usar solo para cumplir la interfaz."

> "Literalmente eso es lo que dice el Principio de Segregación de Interfaces: segregar en diferentes interfaces."

> "Tal vez cuando empezaron el proyecto no iban a manejar aves que nadan, pero después llegó el nuevo requerimiento."

---

## Resumen Rápido de la Sesión

| Aspecto                   | Detalle                                                  |
| ------------------------- | -------------------------------------------------------- |
| **Archivo creado**        | `04-segregation.ts`                                      |
| **Interfaz problemática** | `Bird` con `fly`, `eat`, `run`, `swim`                   |
| **Clases**                | `Toucan`, `Hummingbird`, `Ostrich`, `Penguin`            |
| **Problemas comunes**     | `Toucan` no nada, `Ostrich` no vuela, `Penguin` no vuela |
| **Métodos con error**     | `throw new Error("Can't...")`                            |
| **Violación de ISP**      | Clases obligadas a implementar métodos que no usan       |
| **Efecto dominó**         | Cambios en interfaz afectan a todas las clases           |
| **Solución anticipada**   | Interfaces segregadas: `Flyable`, `Swimmable`, etc.      |
| **Próximo paso**          | Refactorización aplicando ISP                            |