# Untestability, Optimizaciones Prematuras, Nombres Poco Descriptivos y Duplicación de Código

**Objetivos:**

- Comprender qué hace que un código sea difícil de probar (untestability)
- Identificar las optimizaciones prematuras como fuente de complejidad accidental
- Diferenciar entre complejidad esencial y complejidad accidental
- Reconocer los problemas de nombres poco descriptivos en variables, funciones y clases
- Distinguir entre duplicación real (idéntica) y duplicación accidental (similar)
- Aplicar refactorización para eliminar duplicación y mejorar testabilidad

---

## U — Untestability (Código no Probable)

### ¿Qué es código no probable?

> "Código no probable es código que es difícilmente testiable. Usualmente esto es producto o resultado cuando hay un alto acoplamiento en nuestro código, en nuestros módulos."

### Causas de untestability

| Causa | Explicación | Ejemplo |
|-------|-------------|---------|
| **Dependencias no inyectadas** | Las dependencias se crean dentro de la clase | `new HttpClient()` dentro del constructor |
| **Contexto global** | Uso de variables/objetos globales | `localStorage`, `window`, Singleton |
| **Alto acoplamiento** | Módulos muy dependientes entre sí | Cadena de herencia profunda |
| **Efectos secundarios ocultos** | La función hace más de lo que parece | Enviar email + guardar en BD + validar |

### Ejemplo de código no probable

```typescript
// ❌ CÓDIGO DIFÍCIL DE PROBAR
class UserService {
    private db: MySQLDatabase;
    
    constructor() {
        // Dependencia creada internamente (no inyectada)
        this.db = new MySQLDatabase('localhost', 'root', 'password');
        
        // Singleton en uso
        const config = AppConfig.getInstance();
    }
    
    getUser(id: string) {
        // Dependencia global (localStorage, window, etc.)
        const token = localStorage.getItem('authToken');
        
        // Efecto secundario oculto
        console.log('Getting user...');
        
        return this.db.query(`SELECT * FROM users WHERE id = ${id}`);
    }
}
```

### Cómo mejorar la testabilidad

```typescript
// ✅ CÓDIGO PROBABLE
class UserService {
    constructor(
        private db: Database,      // Inyectada (abstracción)
        private logger: Logger      // Inyectada
    ) {}
    
    getUser(id: string, token: string) {  // Dependencias como parámetros
        this.logger.log('Getting user...');
        return this.db.query(`SELECT * FROM users WHERE id = ${id}`);
    }
}

// En el test
const mockDb = { query: jest.fn() };
const mockLogger = { log: jest.fn() };
const service = new UserService(mockDb, mockLogger);
// ¡Fácil de probar!
```

> "Cuando tenemos dependencias que no son inyectadas, o tenemos dependencias en el contexto global (como Singleton), esto hace muy difícil ese tipo de pruebas."

### Meme sobre pruebas

> "Aquí hay un pequeño meme que me gustó. Espero que puedan googlear esa página, tiene muchos chistes interesantes de programación, y este tiene que ver con las partes de las pruebas."

---

## P — Premature Optimization (Optimización Prematura)

### Definición

> "Mantener abiertas las opciones y retrasar la toma de decisiones nos permite darle mayor relevancia a lo que es realmente importante para nuestra aplicación: las reglas de negocio, que ahí es donde está el valor."

### Beneficios de aplazar decisiones

| Beneficio | Explicación |
|-----------|-------------|
| **Más información** | Podemos tomar mejores decisiones basadas en requisitos reales |
| **Evitar complejidad accidental** | No añadimos abstracciones innecesarias |
| **Enfoque en el negocio** | El valor está en las reglas de negocio, no en optimizaciones prematuras |

### Complejidad Esencial vs Complejidad Accidental

| Tipo de complejidad | Definición | Ejemplo |
|--------------------|------------|---------|
| **Complejidad esencial** | Inerente al problema que estamos resolviendo | Calcular el factorial de un número |
| **Complejidad accidental** | Añadida por la solución que elegimos | Implementar un patrón complejo para sumar dos números |

> "No quiero decir que debamos escribir código poco optimizado, sino que no debemos anticiparnos a los requisitos y desarrollar abstracciones innecesarias que puedan añadir una complejidad accidental."

### Ejemplo de optimización prematura

```typescript
// ❌ OPTIMIZACIÓN PREMATURA - Demasiada complejidad para algo simple
interface NumberStrategy {
    execute(a: number, b: number): number;
}

class AddStrategy implements NumberStrategy {
    execute(a: number, b: number): number { return a + b; }
}

class NumberProcessor {
    private strategy: NumberStrategy;
    
    constructor(strategy: NumberStrategy) {
        this.strategy = strategy;
    }
    
    process(a: number, b: number): number {
        return this.strategy.execute(a, b);
    }
}

// Uso excesivo para una simple suma
const processor = new NumberProcessor(new AddStrategy());
const result = processor.process(5, 3);

// ✅ SOLUCIÓN SIMPLE - Lo que realmente se necesitaba
function add(a: number, b: number): number {
    return a + b;
}

const result = add(5, 3);
```

> "Entre la complejidad esencial y la accidental tiene que haber un balance. Tenemos que ser capaces de decir: 'vamos a sumar los números, no implementar patrones de diseño complejos solo para sumar los números'."

---

## I — Indescriptive Naming (Nombres Poco Descriptivos)

### El problema

> "Nombres de variables mal nombradas, nombres de clases muy genéricas, nombres de funciones mal nombradas, o ser muy específicos o demasiado genéricos."

### Tipos de problemas

| Problema | Ejemplo | Consecuencia |
|----------|---------|--------------|
| **Demasiado genérico** | `Manager`, `Data`, `Info` | La clase termina haciendo de todo |
| **Demasiado específico** | `SpecialViewingCaseMonsterManager` | Nombre largo, difícil de leer |
| **Una letra** | `let a = 5;` | Sin contexto semántico |
| **Abreviatura críptica** | `const ntx = 0.15;` | ¿Qué significa? |

### La métrica WTF/minuto

> "Para saber qué tanta calidad de código tenemos en nuestras aplicaciones, se cuenta por el WTF por minuto. WTF significa 'What The...' (qué diablos)."

```typescript
// CÓDIGO LIMPIO: Pocos WTF/minuto
function calculateDiscountedPrice(price: number, discountRate: number): number {
    return price * (1 - discountRate);
}
// 🤔 "Qué bien escrito está esto..."

// CÓDIGO SUCIO: Muchos WTF/minuto
function a(b: number, c: number): number {
    let d = b;
    let e = c;
    let f = d * e;
    return f;
}
// 🤯 "Qué diablos es esto? Qué diablos significa a? Qué diablos son b y c?"
// 😫 "Qué diablos hace esta función?"
// 😭 "Qué diablos..."
```

> "En un buen código solo hay dos WTF. En un código malo: 'qué diablos es esto, qué diablos es esto, qué diablos es esto...' y en fin, eso es bastante apegado a la realidad."

---

## D — Duplication (Duplicación de Código)

### Definición

> "La duplicidad de código es básicamente no aplicar el principio DRY (Don't Repeat Yourself)."

### Tipos de Duplicación

#### 1. Duplicación Real (Idéntica)

> "Cuando el código es idéntico y cumple la misma función. Un cambio en ese código implicaría actualizar todo el código idéntico en varios lugares."

```typescript
// ❌ DUPLICACIÓN REAL - Código idéntico en múltiples lugares

// En lugar de tener una función
function calculateTax(amount: number): number {
    return amount * 0.21;
}

// Lo tenemos copiado y pegado
class ProductService {
    getTotalWithTax(amount: number): number {
        return amount * 0.21;  // ← duplicado
    }
}

class OrderService {
    calculateTax(amount: number): number {
        return amount * 0.21;  // ← duplicado (misma lógica)
    }
}
```

**Consecuencias:**

| Consecuencia | Explicación |
|--------------|-------------|
| **Mantenimiento múltiple** | Cambios en N lugares |
| **Error humano** | Fácil olvidar actualizar una copia |
| **Pruebas duplicadas** | Mismo código probado múltiples veces |
| **Inconsistencia potencial** | Las copias pueden divergir |

> "Cuando ustedes copian y pegan código, significa que eso es algo que podemos refactorizar para evitar esa duplicidad."

#### 2. Duplicación Accidental (Similar)

> "Cuando el código es similar, pero con variantes distintas. Un cambio en una de esas funciones solo requiere modificar un lugar; los otros lugares quedan exactamente idénticos."

```typescript
// ⚠️ DUPLICACIÓN ACCIDENTAL - Código similar, podría unificarse

function getProductPrice(product: Product): number {
    if (product.discount > 0) {
        return product.price * (1 - product.discount);
    }
    return product.price;
}

function getServicePrice(service: Service): number {
    if (service.discount > 0) {
        return service.price * (1 - service.discount);
    }
    return service.price;
}

// ✅ Refactorización para eliminar duplicación accidental
function getDiscountedPrice(item: { price: number; discount: number }): number {
    return item.discount > 0 
        ? item.price * (1 - item.discount)
        : item.price;
}
```

> "No digo que siempre haya que hacerlo, pero es una consideración que tenemos que evaluar. Entre menos código, es menos lugares de punto de quiebre, es más fácil de probar, es más fácil de comprender."

---

## Resumen de los 6 Code Smells de STUPID

| Letra | Code Smell | Traducción | Solución |
|-------|------------|------------|----------|
| **S** | Singleton | Patrón Singleton | Inyección de dependencias |
| **T** | Tight Coupling | Alto acoplamiento | Bajo acoplamiento + interfaces |
| **U** | Untestability | Código no probable | Inyección de dependencias |
| **P** | Premature Optimization | Optimización prematura | YAGNI (You Ain't Gonna Need It) |
| **I** | Indescriptive Naming | Nombres poco descriptivos | Nombres claros y expresivos |
| **D** | Duplication | Duplicación de código | Principio DRY |

---

## Frases Clave del Instructor

> "Código no probable es código que es difícilmente testiable. Usualmente es producto de un alto acoplamiento."

> "Cuando tenemos dependencias que no son inyectadas, o dependencias en el contexto global, esto hace muy difícil ese tipo de pruebas."

> "Mantener abiertas las opciones nos permite darle mayor relevancia a las reglas de negocio, que es donde está el valor de la aplicación."

> "Entre la complejidad esencial y la accidental tiene que haber un balance."

> "Para saber la calidad del código se cuenta por el WTF por minuto."

> "Cuando copian y pegan código, significa que eso podemos refactorizar para evitar duplicidad."

---

## Resumen Rápido de la Sesión

| Aspecto                       | Detalle                                                                |
| ----------------------------- | ---------------------------------------------------------------------- |
| **Untestability**             | Código difícil de probar (dependencias no inyectadas, contexto global) |
| **Optimización prematura**    | Añadir complejidad innecesaria antes de necesitarla                    |
| **Complejidad esencial**      | Inerente al problema (necesaria)                                       |
| **Complejidad accidental**    | Añadida por la solución (evitable)                                     |
| **Nombres poco descriptivos** | Genéricos (`Manager`) o demasiado específicos                          |
| **WTF/minuto**                | Métrica informal de calidad de código                                  |
| **Duplicación real**          | Código idéntico en múltiples lugares (evitar a toda costa)             |
| **Duplicación accidental**    | Código similar que podría unificarse (evaluar caso por caso)           |
| **Solución general**          | Refactorización + principios SOLID (siguiente sección)                 |