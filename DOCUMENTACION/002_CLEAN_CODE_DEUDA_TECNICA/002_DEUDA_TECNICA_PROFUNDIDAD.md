# Deuda Técnica en Profundidad — Cuadrantes, Refactorización y Código Limpio

**Objetivos:**

- Comprender el impacto económico de la deuda técnica (tiempo = dinero)
- Identificar los cuatro cuadrantes de la deuda técnica (prudente/imprudente × deliberada/inadvertida)
- Reconocer frases clave que indican cada tipo de deuda
- Entender la refactorización como mecanismo de pago de deuda técnica
- Valorar la importancia de las pruebas automatizadas para refactorizaciones seguras
- Definir el Código Limpio desde la perspectiva de legibilidad humana

---

## El Coste Económico de la Deuda Técnica

### Tiempo = Dinero

> "La deuda técnica usualmente conlleva a repercutir en costos futuros, que usualmente son costos económicos."

| Actividad que genera coste | Impacto económico |
|---------------------------|-------------------|
| Realizar mantenimiento | Horas de desarrollo pagadas |
| Refactorizar código | Horas de reescritura pagadas |
| Comprender código (propio o ajeno) | Tiempo de análisis no productivo |
| Transferir conocimiento a otras personas | Reuniones, documentación, onboarding |

> "Yo sé que me han escuchado el dicho que dice 'el tiempo es dinero'. Aquí es exactamente donde ustedes pueden ver esa repercusión de forma económica."

---

## Tira Cómica: La Limpieza de Verano

### Reflexión sobre el Legado del Código

> "Imagínate que tú murieras mañana, dejando atrás aquel desorden de archivos, aquel montón de respaldos duplicados, y el montón de cosas que nunca realmente terminaste. Y eso sin mencionar todo el montón de código que nunca refactorizamos."

| Elemento de la tira | Paralelismo con software |
|---------------------|--------------------------|
| Archivos personales desordenados | Código sin estructura clara |
| Respaldos duplicados | Código duplicado (DRY violado) |
| Cosas nunca terminadas | Features a medio implementar |
| Código nunca refactorizado | Deuda técnica acumulada sin pagar |

> "Imagínate el gran número de personas que murieron dejando atrás ese gran desorden. Esa gente, yo creo, que no está descansando en paz."

**Recomendación:** Visitar [CommitStrip.com](https://www.commitstrip.com) para más tiras cómicas sobre desarrollo de software.

---

## Los Cuatro Cuadrantes de la Deuda Técnica

### Matriz de Clasificación

| | **Deliberada** (consciente) | **Inadvertida** (inconsciente) |
|---|---|---|
| **Imprudente** | Deuda imprudente y deliberada | Deuda imprudente e inadvertida |
| **Prudente** | Deuda prudente y deliberada | Deuda prudente e inadvertida |

---

### 1. Deuda Imprudente y Deliberada

> "Es el tipo de deuda en el cual el desarrollador actúa de forma consciente y de forma imprudente. Esto se va a llevar a un proyecto que tiene mala calidad y es poco tolerante al cambio."

**Frases clave que la identifican:**

| Frase | Traducción técnica |
|-------|-------------------|
| "No hay tiempo" | Priorizamos velocidad sobre calidad |
| "Solo copia y pega eso" | Generamos duplicación de código |
| "Hay que terminar como sea" | Aceptamos deuda técnica sin plan de pago |

---

### 2. Deuda Imprudente e Inadvertida

> "Es probablemente la deuda más peligrosa, ya que esta se genera por el desconocimiento o falta de experiencia. Usualmente puede ser generada por un desarrollador de perfil junior, o lo que es peor, un falso senior."

| Característica | Riesgo |
|----------------|--------|
| El desarrollador no sabe que está generando deuda | No hay plan para pagarla |
| Proviene de falta de experiencia | Puede pasar desapercibida en code reviews |
| El "falso senior" la agrava | Se enseña malas prácticas como correctas |

---

### 3. Deuda Prudente y Deliberada

> "Es la deuda en la cual sabemos que tenemos esa deuda y estamos conscientes de ella. El peligro radica en que si no se paga a tiempo, más intereses vamos a pagar después."

**Indicadores:**

| Indicador | Ejemplo |
|-----------|---------|
| TODO comentado | `// TODO: Refactorizar esto en la próxima versión` |
| Mensajes planificados | "Ponemos varios mensajes de que esto es algo que vamos a corregir" |
| Conciencia del equipo | Sabemos que está mal, pero aceptamos el trade-off temporal |

> "Si no se paga a tiempo, más intereses nosotros vamos a pagar después."

---

### 4. Deuda Prudente e Inadvertida

> "Es común en la mayoría de los proyectos cuando estamos comenzando. Nos damos cuenta hasta que ya avanzamos y maduramos en el proyecto."

**Momento de descubrimiento:**

```
Inicio del proyecto → Codificación → Avance → Reflexión

"Sabes qué, creo que esta no fue la mejor arquitectura. No fue la mejor forma de hacerlo."
```

**Decisión a tomar:**

| Opción | Consecuencia |
|--------|--------------|
| Refactorizar | Pagar deuda, invertir tiempo ahora |
| "Apretar" y seguir | Acumular más deuda, pagar más después |

> "No sé si vale la pena volverlo a hacer y ahora sí implementar la arquitectura o patrón que realmente va a ayudar, o si lo seguimos así, lo apretamos como dice vulgarmente el dicho y seguimos adelante."

---

## Tira Cómica: La Vida de un Ingeniero de Software

### El Ciclo de la Deuda Técnica

```
[Comienzo] "Esta vez lo haré de la mejor manera, lo haré de la mejor forma posible que yo sé."
    ↓
[Tiempo después] "A saber qué es esto... si cumple la necesidad, pero terminó siendo una mezcla de un montón de cosas."
```

> "Caer en deuda técnica es normal y a menudo es inevitable. Lo que diferencia a un programador normal de un programador que realmente sabe lo que está haciendo, es cuando está consciente de esa deuda técnica y se preocupa por pagarla."

---

## La Refactorización como Pago de Deuda

### Definición

> "La deuda técnica se paga refactorizando nuestro código."

```typescript
// Definición técnica
interface Refactorizacion {
  objetivo: "Mejorar el código sin alterar su comportamiento";
  resultado: "Código más entendible y tolerante a cambios";
}
```

### Proceso de Refactorización

```bash
1. Identificar deuda técnica
2. Asegurar que existen pruebas automatizadas
3. Realizar cambios estructurales
4. Ejecutar pruebas para verificar comportamiento inalterado
5. Repetir hasta que la deuda esté pagada
```

---

## La Importancia de las Pruebas Automatizadas

### Sin Pruebas = Refactorización Insegura

> "Para que una refactorización fuerte tenga el objetivo esperado, es imprescindible que el código que estamos refactorizando tenga pruebas automáticas."

| Escenario | Consecuencia |
|-----------|---------------|
| Con pruebas automáticas | Refactorización confiable, cambios seguros |
| Sin pruebas automáticas | "Si funciona, mejor no lo toques" |

### El Problema de "Funciona en mi computadora"

> "¿Cómo sabes que el código funciona? — Porque corre bien en mi computadora. — ¿Y cómo sabes que va a funcionar bien en producción?"

| Afirmación | Problema |
|------------|----------|
| "Yo estoy seguro que mi código funciona" | Asume que todos tienen tu mismo nivel y compromiso |
| "No hacemos pruebas automáticas" | No hay manera de verificar refactorizaciones |

### El Miedo a Tocar Código Ajeno

> "Es más común cuando están dando mantenimiento a un código que ustedes no escribieron. La persona que lo escribió ya no está en la empresa. Ustedes no se animan a hacer cambios fuertes porque posiblemente ya no va a funcionar nada después."

```typescript
// Síntoma de código frágil sin pruebas
// Comentario típico en código legacy:
// "⚠️ NO TOCAR — Si funciona no lo arregles"
// "⚠️ No sé por qué esto funciona, pero no lo borres"
```

### ¿Quién Paga la Mala Calidad?

> "La mala calidad del software siempre la acaba pagando alguien: el cliente, el proveedor con sus recursos, o el propio desarrollador dedicando más tiempo a refactorizar o malgastando tiempo programando sobre un sistema frágil."

| Pagador | Forma de pago |
|---------|---------------|
| Cliente | Sprints más largos, features más caras |
| Proveedor | Recursos adicionales, horas extra |
| Desarrollador | Frustración, horas perdidas, contexto switching |

### Los Dos Tipos de Programadores

> "Existen dos tipos de programadores: los que ya han experimentado esto en carne viva, y los que están a punto de experimentarlo en carne viva."

---

## Definiciones de Código Limpio (Clean Code)

### Definición 1: Intencionalidad hacia el Futuro

> "Código limpio es aquel que se ha escrito con la intención de que otra persona o tú mismo lo entienda en el futuro."

### Definición 2: Legibilidad como Texto

> "Nuestro código tiene que ser simple y directo. Debería leerse con la misma facilidad que se lee un texto bien escrito o un libro bien escrito."

### Definición 3: Programar es Comunicación Humana

> "Programar es el arte de decirle a otro humano lo que quieres que la computadora haga."

### El Orden de Prioridades en Clean Code

| Prioridad | Receptor | Importancia |
|-----------|----------|-------------|
| 1º | Otro humano (o tu yo futuro) | Alta — legibilidad |
| 2º | La computadora | Baja — solo necesita que funcione |

> "La computadora es el ser que menos importa. Cuando hablamos de código limpio procuramos que obviamente haga lo que esperamos, pero nos preocupamos extra en que nuestro código sea muy fácil de leer."

---

## Frases Clave del Instructor

> "Si no tenemos pruebas automáticas, no tenemos manera de saber que la refactorización funcionó de la manera esperada."

> "El famoso 'si funciona mejor no lo toques' es producto de no tener un código robusto y tolerante a cambios."

> "El objetivo del Clean Code es que nuestro código sea muy fácil de leer para nosotros mismos del futuro u otros programadores que puedan formar parte de nuestro equipo."

---

## Resumen Rápido de la Sesión

| Aspecto                         | Detalle                                                                      |
| ------------------------------- | ---------------------------------------------------------------------------- |
| **Coste de deuda**              | Tiempo = dinero (mantenimiento, refactorización, comprensión, transferencia) |
| **Cuadrante más peligroso**     | Imprudente e Inadvertida (desconocimiento, falsos seniors)                   |
| **Cuadrante planificable**      | Prudente y Deliberada (TODOs, mensajes planificados)                         |
| **Pago de deuda**               | Refactorización (mejorar estructura sin cambiar comportamiento)              |
| **Requisito para refactorizar** | Pruebas automatizadas (imprescindibles)                                      |
| **Síntoma de deuda no pagada**  | "Si funciona, no lo toques"                                                  |
| **Clean Code definición**       | Código escrito para que otro humano (o tu yo futuro) lo entienda             |
| **Prioridad en Clean Code**     | Humanos > Computadora                                                        |