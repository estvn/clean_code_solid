# Uniformidad del Proyecto — Estructura, Nomenclatura e Indentación

**Objetivos:**

- Aplicar soluciones similares a problemas similares en todo el código base
- Mantener uniformidad en nombres de funciones, métodos y controladores
- Estandarizar la estructura de directorios y archivos del proyecto
- Establecer convenciones de indentación consistentes en el equipo
- Priorizar estándares del lenguaje sobre preferencias personales
- Utilizar herramientas de autoformateo para mantener consistencia

---

## Tira Cómica: El Purgatorio del Código

> "Bienvenido al purgatorio. Déjame revisar la calidad de tu código y el tipo se está yendo al infierno."

**Referencia:** [monkeyuser.com](https://monkeyuser.com) - Tiras cómicas sobre desarrollo de software.

> "Me gusta esta tira porque aquí se mira que hay un pequeño bug y están como cazándolo de bien divertido."

---

## Principio Fundamental: Problemas Similares, Soluciones Similares

> "Esto no tiene nada de ciencia, no es un súper secreto de estado. Nosotros tenemos que atacar los problemas y aplicar soluciones similares a problemas similares."

### Aplicación en Nombres de Funciones

**Ejemplo de inconsistencia (MALO):**

```typescript
// ❌ INCONSISTENTE - Mismos tipos de operación, nombres diferentes

// Productos
function createProduct(product: Product) { }
function updateProduct(product: Product) { }
function deleteProduct(id: string) { }

// Usuarios (¡diferentes convenciones!)
function createNewUser(user: User) { }    // "createNewUser" vs "createProduct"
function modifyUser(user: User) { }       // "modify" vs "update"
function removeUser(id: string) { }       // "remove" vs "delete"
```

> "No deberíamos tener esos nombres de funciones. `createNewUser`, `modifyUser`, `removeUser` no tiene sentido porque no es uniforme. No es que no va a funcionar, no es que esté malo, pero problemas similares, soluciones similares."

**Ejemplo consistente (BUENO):**

```typescript
// ✅ CONSISTENTE - Mismos patrones para todas las entidades

// Productos
function createProduct(product: Product) { }
function updateProduct(product: Product) { }
function deleteProduct(id: string) { }
function getProduct(id: string): Product { }

// Usuarios (misma convención)
function createUser(user: User) { }       // "create" igual que productos
function updateUser(user: User) { }       // "update" igual que productos
function deleteUser(id: string) { }       // "delete" igual que productos
function getUser(id: string): User { }    // "get" igual que productos
```

### Tabla de Convenciones Recomendadas

| Operación | Verbo recomendado | Ejemplo |
|-----------|------------------|---------|
| Crear | `create` | `createProduct`, `createUser` |
| Leer/Obtener | `get` o `find` | `getProduct`, `findUserById` |
| Actualizar | `update` | `updateProduct`, `updateUser` |
| Eliminar | `delete` o `remove` | `deleteProduct`, `removeUser` |
| Listar | `list` o `getAll` | `listProducts`, `getAllUsers` |

---

## Uniformidad en Estructura de Directorios

> "Esto no solo se aplica al código, también hay que intentar aplicar soluciones similares a problemas similares en la estructura de nuestro directorio."

### Ejemplo de Estructura Inconsistente

```
components/
├── product-links/
│   ├── product-links.html
│   ├── product-links.css
│   └── product-links.ts
├── product-item.ts        ⚠️ ¡En lugar de carpeta!
└── product-item.html      ⚠️ ¡Sueltos en el directorio padre!
```

> "Lo que se me hace extraño es que `product-links` esté en una carpeta y `product-item` no. Posiblemente `product-item` también contenga HTML y todo lo necesario."

### Ejemplo de Estructura Consistente (BUENO)

```
components/
├── product-links/
│   ├── product-links.html
│   ├── product-links.css
│   ├── product-links.ts
│   └── product-links.spec.ts
├── product-item/
│   ├── product-item.html
│   ├── product-item.css
│   ├── product-item.ts
│   └── product-item.spec.ts
└── user-profile/
│   ├── user-profile.html
│   ├── user-profile.css
│   └── user-profile.ts
```

> "Idealmente buscaríamos que nuestro código, nuestros archivos estén estructurados de la misma manera: `product-item` dentro de su carpeta propiamente, `product-links` dentro de su carpeta propiamente, para mantener la misma uniformidad."

### Reglas para Estructura de Directorios

| Regla | Aplicación |
|-------|------------|
| **Misma profundidad** | Componentes similares en el mismo nivel |
| **Misma organización** | Si uno tiene subcarpetas, todos deberían tenerlas |
| **Convención de nombres** | Mismo estilo (kebab-case, camelCase, PascalCase) |
| **Separación de responsabilidades** | Archivos separados por tipo (html, css, ts, test) |

---

## Indentación: El Estándar Visual del Código

> "La indentación es algo que no tiene mucha ciencia, es bastante obvio, pero nuevamente es algo primordial."

### ¿Por qué es importante la indentación?

> "Lo importante es que claramente se mire que el código pertenece a una clase, a una función o a un bloque de código con solo verlo."

```typescript
// ❌ MALA INDENTACIÓN - Difícil de leer
function calculateTotal(items: Item[]): number {
let total = 0;
for (const item of items) {
total += item.price;
if (item.discount > 0) {
total = total - (item.price * item.discount);
}
}
return total;
}

// ✅ BUENA INDENTACIÓN - Fácil de leer
function calculateTotal(items: Item[]): number {
    let total = 0;
    
    for (const item of items) {
        total += item.price;
        
        if (item.discount > 0) {
            total = total - (item.price * item.discount);
        }
    }
    
    return total;
}
```

### Opciones de Indentación

| Estilo | Representación | Lenguajes comunes |
|--------|----------------|-------------------|
| **Tabulación** | `→` (1 carácter) | Go, muchos equipos |
| **2 espacios** | `··` | JavaScript/TypeScript (común) |
| **4 espacios** | `····` | Python, Java, C# |
| **8 espacios** | `········` | Raro (demasiado ancho) |

> "Hay personas que dicen que el código de la derecha tiene demasiado espacio y es un desperdicio visual. Otros dicen que como tenemos pantallas muy grandes, mejor lo hacemos más compacto. Pero siempre respetando la indentación."

### La Excepción: Python

> "Recuerden que hay lenguajes como Python en los cuales la indentación es totalmente primordial (obligatoria), y hay otros donde es totalmente a discreción de ustedes como quieran colocarlo."

```python
# Python - La indentación es OBLIGATORIA y define bloques
def calculate_total(items):
    total = 0
    for item in items:      # El bloque del for comienza aquí
        total += item.price
        if item.discount:   # El bloque del if comienza aquí
            total -= item.price * item.discount
    return total            # Fuera del for
# Si la indentación es incorrecta, el código NO funciona
```

---

## Herramientas para Mantener Uniformidad

### Autoformateadores

> "Si yo veo un código que no está indentado, puede ser que la persona no sabe de indentación, o se le olvidó hacer el autoformateado. Muchas extensiones hoy en día permiten el autoformateado cuando guardas, lo cual ayuda mucho a recuperar tiempo."

| Herramienta | Lenguaje | Configuración |
|-------------|----------|---------------|
| **Prettier** | JS/TS/CSS/HTML | `"editor.formatOnSave": true` |
| **ESLint** | JS/TS | `--fix` flag |
| **Black** | Python | Formateador oficial |
| **gofmt** | Go | Formateador oficial |

### Configuración recomendada (VS Code)

```json
{
    "editor.formatOnSave": true,
    "editor.defaultFormatter": "esbenp.prettier-vscode",
    "editor.tabSize": 2,
    "editor.insertSpaces": true
}
```

---

## Preferencia Personal del Instructor

> "Yo prefiero escribir mi propia indentación y me gusta saber dónde están las cosas. Aunque me tome un poco más de tiempo. Lo ideal es que programen muy rápido, pero la indentación tiene que estar bien clara."

---

## Resumen de Reglas de Uniformidad

| Área | Regla | Ejemplo |
|------|-------|---------|
| **Funciones CRUD** | Mismos verbos para mismas operaciones | `createUser`, `updateUser`, `deleteUser` |
| **Estructura de directorios** | Misma organización para componentes similares | Cada componente en su carpeta |
| **Nombres de archivos** | Misma convención en todo el proyecto | `kebab-case.ts` o `PascalCase.ts` |
| **Indentación** | Consistente en todo el código base | 2 espacios o tabs (decidir como equipo) |
| **Autoformateo** | Usar herramientas para mantener consistencia | Prettier + formatOnSave |

---

## Frases Clave del Instructor

> "Problemas similares, soluciones similares."

> "No digo que esta sea la recomendada, pero me refiero a que este es el diseño de estas funciones que estoy utilizando."

> "Si después tenemos una nueva entidad, no deberíamos tener nombres diferentes. No tiene sentido porque no es uniforme."

> "Esto no solo se aplica al código, también a la estructura de nuestro directorio."

> "Lo importante es que claramente se mire que el código pertenece a una clase, a una función, a un bloque de código con solo verlo."

> "No sería la primera vez que observamos código mal escrito o mal indentado."

---

## Resumen Rápido de la Sesión

| Aspecto | Detalle |
|---------|---------|
| **Principio clave** | Problemas similares → soluciones similares |
| **Funciones CRUD** | Usar mismos verbos: `create`, `update`, `delete`, `get` |
| **Estructura de directorios** | Componentes similares deben tener misma organización |
| **Indentación recomendada** | 2 espacios (JavaScript/TypeScript) o consistente con lenguaje |
| **Python** | Indentación obligatoria (define bloques) |
| **Autoformateo** | Usar Prettier, ESLint, formatOnSave |
| **Objetivo** | Código legible, predecible y mantenible |
| **Referencia cómica** | monkeyuser.com (tiras sobre desarrollo) |