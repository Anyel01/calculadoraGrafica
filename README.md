# Derivada — Del Límite a la Tangente

Una herramienta interactiva para visualizar y entender el concepto fundamental de **cálculo diferencial**: cómo la recta secante se convierte en tangente cuando h → 0.

---

## ¿Qué es esta aplicación?

Esta es una visualización matemática interactiva que demuestra el concepto de **derivada como límite**. A través de gráficas animadas, puedes ver en tiempo real cómo:

1. Una **recta secante** (línea que pasa por dos puntos de la función) 
2. Se convierte gradualmente en una **recta tangente** (límite cuando h → 0)
3. La **pendiente de la secante** se aproxima a la **derivada exacta**

---

## Cómo empezar

1. **Abre el archivo** `index.html` en tu navegador
2. La aplicación cargará automáticamente con la función predeterminada: `f(x) = x²`
3. ¡Ya verás la gráfica interactiva!

---

## Guía de uso

### 1️ **Ingresando funciones**

#### Opción A: Escritura directa
- Escribe tu función en el campo de entrada: `f(x) =`
- Ejemplos válidos:
  - `x^2` (potencias)
  - `sin(x)`, `cos(x)`, `tan(x)` (trigonométricas)
  - `log(x)`, `ln(x)` (logaritmos)
  - `sqrt(x)` (raíz cuadrada)
  - `e^x` (exponencial)
  - `abs(x)` (valor absoluto)
  - Combinaciones: `x^3 - 2*x + 1`, `sin(x) * e^x`, etc.

#### Opción B: Usar el teclado científico
Bajo el campo de entrada encontrarás un **teclado tipo GeoGebra** con 16 botones:

| Fila 1 | Fila 2 | Fila 3 | Fila 4 |
|--------|--------|--------|--------|
| **sin** | **log** | **(** | **e** |
| **cos** | **ln** | **)** | **π** |
| **tan** | **\|x\|** | **×** | **x** |
| **√** | **x^** | **÷** | **C** (Limpiar) |

- **Haz clic** en cualquier botón para insertar el símbolo
- El símbolo se insertará en la posición actual del cursor
- El botón **C** limpia todo el contenido

#### Opción C: Usar ejemplos preestablecidos
Bajo el teclado hay botones de ejemplos rápidos:
- **x²** → x^2
- **sin(x)** → sin(x)
- **x³−2x** → x^3 - 2*x
- **√x** → sqrt(x)
- **eˣ** → e^x

---

### 2️ **Punto de referencia (x₀)**

El deslizador "**Punto x₀**" selecciona dónde en la función quieres estudiar la derivada:

- **Rango:** -4 a 4
- Mueve el deslizador para ver cómo cambia el punto A en la gráfica
- El punto A siempre estará en las coordenadas **(x₀, f(x₀))**

---

### 3️ **Incremento (Δx = h)**

El deslizador "**Δx = h**" controla la distancia entre los dos puntos de la secante:

- **Rango:** 0.01 a 4
- **Cuando h es grande:** La recta secante está lejos de la tangente
- **Cuando h es pequeño (→ 0):** La secante se aproxima a la tangente
- Observa cómo la **pendiente m** se acerca a **f'(x₀)**

---

### 4️ **Métricas en tiempo real**

En el panel izquierdo verás tres valores que se actualizan automáticamente:

| Métrica | Significado |
|---------|-------------|
| **h (Δx)** | El incremento actual |
| **Pendiente secante** | m = [f(x₀+h) - f(x₀)] / h |
| **Derivada exacta f'(x₀)** | El límite cuando h → 0 |

---

### 5️ **Animación paso a paso**

El botón **▶ Ver proceso paso a paso** inicia una animación que:

1. Comienza con h = 2
2. Reduce h progresivamente: 2 → 1.5 → 1 → 0.7 → 0.4 → 0.2 → 0.1 → 0.05 → 0.01 → 0.005 → 0.001
3. Cada paso toma 0.9 segundos
4. Observa cómo la recta naranja (secante) gradualmente se convierte en la recta verde punteada (tangente)

**Controles durante la animación:**
- **⏸ Pausar:** Detiene la animación en el paso actual
- **▶ Reanudar:** Continúa desde donde se pausó
- **↺ Reiniciar:** Vuelve al inicio (h = 2)

---

### 6️ **La gráfica**

La gráfica interactiva muestra:

| Elemento | Color | Significado |
|----------|-------|-------------|
| **Curva azul** | Azul claro | La función f(x) |
| **Recta naranja** | Ámbar | Recta secante |
| **Recta verde punteada** | Menta | Recta tangente |
| **Punto A (azul)** | Azul | (x₀, f(x₀)) - punto de tangencia |
| **Punto B (naranja)** | Ámbar | (x₀+h, f(x₀+h)) - segundo punto |

**Interactividad:**
- Usa el **mouse para panear** (arrastrar) la gráfica
- Usa **scroll para zoom**
- Pasa el **cursor sobre puntos** para ver sus coordenadas exactas

---

### 7️ **Caja de explicación**

Bajo la gráfica hay una caja que explica dinámicamente lo que está pasando:

- Cuando h es grande: "Se forma una recta secante..."
- Cuando h es medio: "Los puntos se acercan..."
- Cuando h es pequeño: "La secante se aproxima a la tangente..."
- Cuando h es muy pequeño: "La recta secante se convierte en tangente..."
- Cuando h → 0: "Límite alcanzado. Ese límite **es** la derivada."

---

## Conceptos matemáticos

### La Derivada como Límite

La **derivada** de una función f en el punto x₀ se define como:

```
f'(x₀) = lim(h→0) [f(x₀+h) - f(x₀)] / h
```

Esta aplicación visualiza exactamente este concepto:
- El **numerador** [f(x₀+h) - f(x₀)] es la diferencia de alturas
- El **denominador** h es la diferencia horizontal
- La **fracción completa** es la pendiente de la recta secante
- Conforme h se acerca a 0, la pendiente se convierte en la tangente

---

## Ejemplos de uso

### Ejemplo 1: Función cuadrática
1. Escribe: `x^2`
2. Presiona "Graficar"
3. Pon x₀ = 1
4. Presiona "Ver proceso paso a paso"
5. Observa cómo la secante se convierte en tangente

**Resultado:** La derivada en x=1 es f'(1) = 2

### Ejemplo 2: Función seno
1. Usa el preset **sin(x)** o escribe: `sin(x)`
2. Pon x₀ = 0
3. Mueve el deslizador de h manualmente
4. Observa los cambios en las métricas

**Resultado:** La derivada en x=0 es f'(0) = 1

### Ejemplo 3: Función exponencial
1. Escribe: `e^x`
2. Pon x₀ = 0
3. Observa que en x=0, la derivada también es e = 2.718...

---

## Funciones soportadas

| Función | Sintaxis | Ejemplo |
|---------|----------|---------|
| Potencia | `x^n` | `x^2`, `x^3`, `x^0.5` |
| Raíz cuadrada | `sqrt(x)` | `sqrt(x)` |
| Seno | `sin(x)` | `sin(x)` |
| Coseno | `cos(x)` | `cos(x)` |
| Tangente | `tan(x)` | `tan(x)` |
| Logaritmo natural | `ln(x)` | `ln(x)` |
| Logaritmo base 10 | `log(x)` | `log(x)` |
| Valor absoluto | `abs(x)` | `abs(x)` |
| Exponencial | `e^x` | `e^x` |
| Pi | `pi` | `pi`, `sin(pi)` |
| Operadores | `+`, `-`, `*`, `/` | `x^2 + 3*x - 1` |

---

## Requisitos técnicos

- **Navegador moderno:** Chrome, Firefox, Safari, Edge
- **Conexión a internet:** Para cargar las librerías (Plotly.js y math.js)
- **Resolución mínima:** 900px de ancho recomendado (funciona en móviles también)

---

## Diseño y accesibilidad

- **Tema oscuro:** Cómodo para los ojos, especialmente de noche
- **Colores significativos:** Cada elemento tiene un color que representa su función
- **Accesibilidad:** Soporta navegación por teclado y lectores de pantalla
- **Responsive:** Se adapta a cualquier tamaño de pantalla

---

## Consejos para aprovechar al máximo

1. **Comienza con funciones simples** como x^2 o sin(x)
2. **Experimenta con diferentes valores de x₀** para ver cómo cambia la derivada
3. **Usa la animación** para entender el concepto visualmente
4. **Pausa la animación** en pasos intermedios para analizar valores específicos
5. **Combina funciones** (ej: `sin(x) * e^x`) para ver derivadas más complejas
6. **Lee la caja de explicación** para reforzar el concepto matemático

---

## Solución de problemas

### "La función muestra un error (borde rojo)"
- Verifica que la sintaxis sea correcta
- Usa `^` para potencias, no `**`
- Las funciones trigonométricas deben estar en minúsculas: `sin`, `cos`, `tan`

### "La gráfica se ve extraña o distorsionada"
- Algunos valores pueden salirse del rango visible
- Prueba con un rango diferente de x₀
- La función podría tener discontinuidades

### "Los números en las métricas son muy grandes"
- Esto puede ocurrir con funciones exponenciales
- Prueba con un punto x₀ más cercano a 0

---

## Información técnica

**Librerías utilizadas:**
- **Plotly.js** - Gráficas interactivas
- **math.js** - Evaluación de expresiones matemáticas

**Archivos del proyecto:**
- `index.html` - Estructura y elementos
- `styles.css` - Estilos y temas
- `script.js` - Lógica interactiva

---

## Licencia

Este proyecto es educativo y de código abierto. Úsalo libremente para aprender y enseñar cálculo diferencial.

---

**¡Disfruta explorando el mundo de las derivadas!** 
