# Principio de Segregación de Interfaces (ISP) — Solución Práctica

**Objetivos:**

- Aplicar el Principio de Segregación de Interfaces (ISP) mediante interfaces específicas
- Eliminar métodos innecesarios que lanzaban excepciones
- Demostrar cómo los cambios afectan solo a las clases que realmente necesitan el método
- Comprender el beneficio de tener código más tolerante al cambio
- Mostrar una solución aplicable en TypeScript (que no tiene mixins como Dart)

---

## Solución: Aplicando ISP

### Interfaces Segregadas

```typescript
// ✅ ISP APLICADO - Interfaces pequeñas y específicas

// Comportamiento común a todas las aves
interface Bird {
    eat(): void;
}

// Comportamiento específico para aves que vuelan
interface FlyingBird {
    fly(): void;
}

// Comportamiento específico para aves que corren
interface RunningBird {
    run(): void;
}

// Comportamiento específico para aves que nadan
interface SwimmingBird {
    swim(): void;
}
```

> "Vamos a segregar en diferentes interfaces. Si una clase implementa algo, implementa todo lo que necesita porque es algo específico, pero no voy a obligar a las demás a implementar lo que no necesitan."

---

## Código Refactorizado

```typescript
// Archivo: 04-segregation.ts (REFACTORIZADO)

// ============================================
// INTERFACES SEGREGADAS
// ============================================

interface Bird {
    eat(): void;
}

interface FlyingBird {
    fly(): void;
}

interface RunningBird {
    run(): void;
}

interface SwimmingBird {
    swim(): void;
}

// ============================================
// CLASE 1: TUCÁN (Vuela, come, camina - no nada)
// ============================================

class Toucan implements Bird, FlyingBird {
    eat(): void {
        console.log("Toucan eating...");
    }
    
    fly(): void {
        console.log("Toucan flying...");
    }
    
    // No tiene run() porque no corre
    // No tiene swim() porque no nada
}

// ============================================
// CLASE 2: COLIBRÍ (Vuela, come - no corre, no nada)
// ============================================

class Hummingbird implements Bird, FlyingBird {
    eat(): void {
        console.log("Hummingbird eating...");
    }
    
    fly(): void {
        console.log("Hummingbird flying...");
    }
    
    // No tiene run() ni swim()
}

// ============================================
// CLASE 3: AVESTRUZ (Come, corre - no vuela, no nada)
// ============================================

class Ostrich implements Bird, RunningBird {
    eat(): void {
        console.log("Ostrich eating...");
    }
    
    run(): void {
        console.log("Ostrich running...");
    }
    
    // No tiene fly() porque no vuela
    // No tiene swim() porque no nada
}

// ============================================
// CLASE 4: PINGÜINO (Come, nada, camina - no vuela)
// ============================================

class Penguin implements Bird, RunningBird, SwimmingBird {
    eat(): void {
        console.log("Penguin eating...");
    }
    
    run(): void {
        console.log("Penguin running...");
    }
    
    swim(): void {
        console.log("Penguin swimming...");
    }
    
    // No tiene fly() porque no vuela
}
```

---

## Comparativa: Antes vs Después

### Antes (Violación de ISP)

```typescript
class Ostrich implements Bird {
    fly(): void {
        throw new Error("Ostrich can't fly!");  // ❌ Método forzado
    }
    eat(): void { console.log("Eating..."); }
    run(): void { console.log("Running..."); }
    swim(): void {
        throw new Error("Ostrich can't swim!"); // ❌ Método forzado
    }
}
```

### Después (ISP aplicado)

```typescript
class Ostrich implements Bird, RunningBird {
    eat(): void { console.log("Eating..."); }
    run(): void { console.log("Running..."); }
    // ✅ No tiene fly() ni swim() - solo lo que necesita
}
```

---

## Beneficio: Cambios Afectan Solo lo Necesario

### Escenario: Cambiar el método `fly`

```typescript
// Supongamos que ahora fly debe retornar la duración del vuelo

interface FlyingBird {
    fly(): number;  // ← Cambio: antes era void, ahora retorna número
}

// ❗ SOLO las clases que implementan FlyingBird se ven afectadas
class Toucan implements Bird, FlyingBird {
    fly(): number {  // ← Este método necesita cambiar
        return 100;  // Tucán puede volar 100 segundos
    }
}

class Hummingbird implements Bird, FlyingBird {
    fly(): number {  // ← Este método necesita cambiar
        return 50;   // Colibrí puede volar 50 segundos
    }
}

// ✅ Las siguientes clases NO se ven afectadas
class Ostrich implements Bird, RunningBird {
    // No tiene fly() - ¡sin cambios!
}

class Penguin implements Bird, RunningBird, SwimmingBird {
    // No tiene fly() - ¡sin cambios!
}
```

> "El beneficio de todo esto es que es más tolerante al cambio. Si hacemos un cambio en las aves voladoras, solo las clases que vuelan se ven afectadas. Ostrich y Penguin no van a verse afectadas porque no implementan `fly`."

---

## La Analogía de Dart: Mixins

> "En programación como Dart, tienen lo que se conoce como mixins. Esto se puede resolver con mixins. TypeScript no tiene mixins, así que lo resolvemos con interfaces."

**Dart (con mixins):**

```dart
// Dart tiene mixins que permiten composición
mixin Flyable {
  void fly() { print('Flying...'); }
}

mixin Swimmable {
  void swim() { print('Swimming...'); }
}

class Penguin with Swimmable { }
class Toucan with Flyable { }
```

**TypeScript (con interfaces):**

```typescript
// TypeScript usa interfaces (similar pero no igual a mixins)
interface Flyable {
    fly(): void;
}

interface Swimmable {
    swim(): void;
}

class Toucan implements Flyable {
    fly(): void { console.log("Flying..."); }
}

class Penguin implements Swimmable {
    swim(): void { console.log("Swimming..."); }
}
```

---

## Diagrama de Interfaces Segregadas

```
INTERFAZ BIRD (común)
┌─────────────┐
│  + eat()    │
└─────────────┘
      │
      ├──────────────────┬──────────────────┬──────────────────┐
      ▼                  ▼                  ▼                  ▼
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│ FLYING BIRD │    │ RUNNING BIRD│    │ SWIMMING BIRD│
│  + fly()    │    │  + run()    │    │  + swim()    │
└─────────────┘    └─────────────┘    └─────────────┘
      │                  │                  │
      ▼                  ▼                  ▼
   ┌──────┐           ┌──────┐           ┌──────┐
   │Tucán │           │Avestruz│         │Pingüino│
   │Colibrí│          └──────┘           │  ┌──────┐
   └──────┘                              └──│Nadan │
                                            └──────┘
```

---

## Resumen de Beneficios de ISP

| Beneficio | Explicación |
|-----------|-------------|
| **Métodos no forzados** | Las clases solo implementan lo que necesitan |
| **Sin excepciones** | No más `throw new Error("Can't...")` |
| **Cambios aislados** | Modificar `fly()` solo afecta a quienes vuelan |
| **Código más limpio** | Interfaces pequeñas y con propósito claro |
| **Menos deuda técnica** | El código es más tolerante a nuevos requisitos |

---

## Frases Clave del Instructor

> "TypeScript no tiene mixins, así que lo resolvemos con interfaces."

> "Las clases no deben verse obligadas a utilizar métodos heredados o siendo obligados por implementación si no los usan."

> "Si no necesito ese método, no me tienen que obligar a usarlo. Solo va a hacer que mi código sea vulnerable a cambios."

> "Si hago un cambio en `fly`, solo las clases que vuelan se ven afectadas. Las demás no."

> "El beneficio es que es más tolerante al cambio."

---

## Resumen Rápido de la Sesión

| Aspecto                    | Detalle                                                        |
| -------------------------- | -------------------------------------------------------------- |
| **Archivo**                | `04-segregation.ts` (refactorizado)                            |
| **Interfaz base**          | `Bird` (solo `eat()`)                                          |
| **Interfaces segregadas**  | `FlyingBird`, `RunningBird`, `SwimmingBird`                    |
| **Toucan**                 | `Bird` + `FlyingBird`                                          |
| **Hummingbird**            | `Bird` + `FlyingBird`                                          |
| **Ostrich**                | `Bird` + `RunningBird`                                         |
| **Penguin**                | `Bird` + `RunningBird` + `SwimmingBird`                        |
| **Métodos eliminados**     | `fly()` de Ostrich y Penguin, `swim()` de Toucan y Hummingbird |
| **Excepciones eliminadas** | No más `throw new Error` innecesarios                          |
| **Beneficio clave**        | Cambios aislados a las interfaces específicas                  |
| **Nota sobre Dart**        | Dart tiene mixins; TypeScript usa interfaces                   |