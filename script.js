
// ─── Constantes de la animación ──────────────────────────────
const H_STEPS = [2, 1.5, 1, 0.7, 0.4, 0.2, 0.1, 0.05, 0.01, 0.005, 0.001];
const STEP_DELAY_MS = 900; // ms entre pasos

// ─── Estado global ────────────────────────────────────────────
/**
 * @property {string} fnStr - Expresión de la función (ej: "x^2")
 * @property {Function} fn - Función compilada por math.js
 * @property {number} x0 - Punto de referencia en la curva
 * @property {number} h - Incremento actual (Δx)
 * @property {boolean} animating - Indica si la animación está activa
 * @property {boolean} paused - Indica si la animación está pausada
 * @property {number} animStepIdx - Índice del paso actual en H_STEPS
 * @property {number} animTimer - ID del timeout de la animación
 */
const state = {
  fnStr: 'x^2',
  fn: null,
  x0: 1,
  h: 2,
  animating: false,
  paused: false,
  animStepIdx: 0,
  animTimer: null,
};

// ─── Referencias al DOM ───────────────────────────────────────
const funcInput  = document.getElementById('funcInput');
const btnGraph   = document.getElementById('btnGraph');
const x0Slider   = document.getElementById('x0Slider');
const x0Val      = document.getElementById('x0Val');
const hSlider    = document.getElementById('hSlider');
const hVal       = document.getElementById('hVal');
const mH         = document.getElementById('mH');
const mSlope     = document.getElementById('mSlope');
const mDeriv     = document.getElementById('mDeriv');
const btnAnimate = document.getElementById('btnAnimate');
const btnPause   = document.getElementById('btnPause');
const btnReset   = document.getElementById('btnReset');
const expText    = document.getElementById('expText');
const expIcon    = document.getElementById('expIcon');
const expBox     = document.querySelector('.explanation-box');

// ─── Inicialización ───────────────────────────────────────────
window.addEventListener('DOMContentLoaded', () => {
  compileFunction(state.fnStr);
  setupEventListeners();
  updatePlot();
  updateExplanation(state.h);
});

// ─── Event listeners ─────────────────────────────────────────
function setupEventListeners() {

  // Graficar al presionar botón
  btnGraph.addEventListener('click', () => {
    const success = compileFunction(funcInput.value.trim());
    if (success) {
      updatePlot();
      updateExplanation(state.h);
    }
  });

  // Graficar con Enter
  funcInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') btnGraph.click();
  });

  // Presets de función
  document.querySelectorAll('.preset').forEach(btn => {
    btn.addEventListener('click', () => {
      funcInput.value = btn.dataset.fn;
      btnGraph.click();
    });
  });

  // Teclado científico - Insertar símbolos
  document.querySelectorAll('[data-insert]').forEach(btn => {
    btn.addEventListener('click', () => {
      const symbol = btn.dataset.insert;
      const cursorPos = funcInput.selectionStart;
      const textBefore = funcInput.value.substring(0, cursorPos);
      const textAfter = funcInput.value.substring(cursorPos);
      funcInput.value = textBefore + symbol + textAfter;
      funcInput.focus();
      funcInput.selectionStart = funcInput.selectionEnd = cursorPos + symbol.length;
    });
  });

  // Botón Limpiar
  const btnClear = document.getElementById('btnClear');
  if (btnClear) {
    btnClear.addEventListener('click', () => {
      funcInput.value = '';
      funcInput.focus();
    });
  }

  // Slider x₀
  x0Slider.addEventListener('input', () => {
    state.x0 = parseFloat(x0Slider.value);
    if (isNaN(state.x0) || !isFinite(state.x0)) {
      state.x0 = 1; // valor por defecto
    }
    x0Val.textContent = state.x0.toFixed(1);
    updatePlot();
  });

  // Slider h
  hSlider.addEventListener('input', () => {
    const newH = parseFloat(hSlider.value);
    if (!isNaN(newH) && isFinite(newH) && newH > 0) {
      state.h = newH;
      hVal.textContent = state.h.toFixed(2);
      updatePlot();
      updateExplanation(state.h);
    }
  });

  // Botón animación
  btnAnimate.addEventListener('click', startAnimation);

  // Botón pausar
  btnPause.addEventListener('click', togglePause);

  // Botón reiniciar
  btnReset.addEventListener('click', resetAnimation);
}

/**
 * Compila una función string usando math.js con validación.
 * @param {string} fnStr - La función a compilar (ej: "x^2")
 * @returns {boolean} true si la compilación fue exitosa
 */
function compileFunction(fnStr) {
  if (!fnStr || typeof fnStr !== 'string') {
    funcInput.style.borderColor = 'var(--danger)';
    return false;
  }
  
  try {
    const compiled = math.compile(fnStr.trim());
    
    // Validar que la función compila y evalúa correctamente
    const testResult = compiled.evaluate({ x: 0 });
    if (!isFinite(testResult) && !isNaN(testResult)) {
      throw new Error('Función no válida en x=0');
    }
    
    state.fnStr = fnStr.trim();
    state.fn = compiled;
    funcInput.style.borderColor = '';
    return true;
  } catch (e) {
    funcInput.style.borderColor = 'var(--danger)';
    console.warn('Función inválida:', e.message);
    return false;
  }
}

/**
 * Evalúa la función f en el punto x con validación de límites.
 * @param {number} x - El valor en el que evaluar
 * @returns {number} El valor de f(x) o NaN si no es válido
 */
function evalFn(x) {
  if (!state.fn || typeof x !== 'number') return NaN;
  try {
    const result = state.fn.evaluate({ x });
    // Retornar NaN para valores no finitos o si el resultado es muy grande
    if (!isFinite(result) || Math.abs(result) > 1e6) return NaN;
    return result;
  } catch (e) {
    console.debug(`Error evaluando función en x=${x}:`, e.message);
    return NaN;
  }
}

/**
 * Calcula la derivada numérica usando la fórmula de diferencias centrales.
 * @param {number} x - El punto donde calcular la derivada
 * @returns {number} La derivada numérica o NaN si no es calculable
 */
function numericalDerivative(x) {
  const eps = 1e-7;
  const fPlus = evalFn(x + eps);
  const fMinus = evalFn(x - eps);
  
  if (isNaN(fPlus) || isNaN(fMinus)) return NaN;
  
  const deriv = (fPlus - fMinus) / (2 * eps);
  return isFinite(deriv) ? deriv : NaN;
}

/**
 * Calcula la pendiente de la recta secante.
 * @param {number} x0 - Punto inicial
 * @param {number} h - Incremento (diferencia Δx)
 * @returns {number} La pendiente o NaN si no es válida
 */
function secantSlope(x0, h) {
  if (h === 0) return NaN;
  
  const fX0 = evalFn(x0);
  const fX0PlusH = evalFn(x0 + h);
  
  if (isNaN(fX0) || isNaN(fX0PlusH)) return NaN;
  
  const slope = (fX0PlusH - fX0) / h;
  return isFinite(slope) ? slope : NaN;
}

/**
 * Construye los puntos de la recta secante.
 * @param {number} x0 - Punto inicial
 * @param {number} h - Incremento
 * @param {number} xRange - Rango horizontal para dibujar la recta
 * @returns {object} Objeto con arrays x, y y la pendiente
 */
function secantLine(x0, h, xRange = 3.5) {
  const slope = secantSlope(x0, h);
  const y0 = evalFn(x0);
  
  if (isNaN(slope) || isNaN(y0)) {
    return { x: [], y: [], slope: NaN };
  }
  
  // y - y0 = m(x - x0)
  const x1 = x0 - xRange;
  const x2 = x0 + xRange;
  const y1 = y0 + slope * (x1 - x0);
  const y2 = y0 + slope * (x2 - x0);
  
  return {
    x: [x1, x2],
    y: [y1, y2],
    slope,
  };
}

/**
 * Construye los puntos de la recta tangente.
 * @param {number} x0 - Punto de tangencia
 * @param {number} xRange - Rango horizontal para dibujar la recta
 * @returns {object} Objeto con arrays x, y y la pendiente
 */
function tangentLine(x0, xRange = 3.5) {
  const slope = numericalDerivative(x0);
  const y0 = evalFn(x0);
  
  if (isNaN(slope) || isNaN(y0)) {
    return { x: [], y: [], slope: NaN };
  }
  
  const x1 = x0 - xRange;
  const x2 = x0 + xRange;
  const y1 = y0 + slope * (x1 - x0);
  const y2 = y0 + slope * (x2 - x0);
  
  return {
    x: [x1, x2],
    y: [y1, y2],
    slope,
  };
}

// ─── Actualizar gráfica (Plotly) ──────────────────────────────
/**
 * Actualiza la gráfica interactiva con la función actual, 
 * la recta secante y la recta tangente. Valida todos los puntos 
 * antes de renderizar con Plotly.
 */
function updatePlot() {
  if (!state.fn) return;

  const x0 = state.x0;
  const h  = state.h;

  // Rango visible de x
  const xMin = -6, xMax = 6;
  const xs = [], ys = [];
  const step = 0.05;
  for (let x = xMin; x <= xMax; x += step) {
    const y = evalFn(x);
    if (!isNaN(y) && Math.abs(y) < 50) { xs.push(x); ys.push(y); }
  }

  // Puntos A y B
  const yA = evalFn(x0);
  const yB = evalFn(x0 + h);

  // Recta secante
  const secant  = secantLine(x0, h);
  const tangent = tangentLine(x0);

  // Actualizar métricas
  const slope = secantSlope(x0, h);
  const deriv = numericalDerivative(x0);

  mH.textContent     = h.toFixed(4);
  hVal.textContent   = h.toFixed(2);
  mSlope.textContent = !isNaN(slope) && isFinite(slope) ? slope.toFixed(5) : '—';
  mDeriv.textContent = !isNaN(deriv) && isFinite(deriv) ? deriv.toFixed(5) : '—';

  // Trazas de Plotly
  const traces = [
    // Curva f(x)
    {
      x: xs, y: ys,
      mode: 'lines',
      name: `f(x) = ${state.fnStr}`,
      line: { color: 'rgba(123,156,255,0.85)', width: 2.5 },
      hovertemplate: 'x: %{x:.3f}<br>f(x): %{y:.3f}<extra></extra>',
    },
    // Recta tangente (fondo tenue)
    {
      x: tangent.x, y: tangent.y,
      mode: 'lines',
      name: `Tangente (f′(x₀)=${deriv.toFixed(3)})`,
      line: { color: 'rgba(110,231,183,0.35)', width: 1.5, dash: 'dot' },
      hoverinfo: 'skip',
    },
    // Recta secante
    {
      x: secant.x, y: secant.y,
      mode: 'lines',
      name: `Secante (m=${slope.toFixed(3)})`,
      line: { color: 'rgba(240,160,75,0.9)', width: 2 },
      hoverinfo: 'skip',
    },
    // Punto A
    {
      x: [x0], y: [yA],
      mode: 'markers+text',
      name: `A = (${x0.toFixed(2)}, ${yA.toFixed(2)})`,
      marker: { color: '#7b9cff', size: 10, line: { color: '#fff', width: 1.5 } },
      text: [`A`], textposition: 'top right',
      textfont: { color: '#7b9cff', family: 'JetBrains Mono', size: 12 },
      hovertemplate: `A: (${x0.toFixed(3)}, ${yA.toFixed(3)})<extra></extra>`,
    },
    // Punto B
    {
      x: [x0 + h], y: [yB],
      mode: 'markers+text',
      name: `B = (${(x0+h).toFixed(2)}, ${yB.toFixed(2)})`,
      marker: { color: '#f0a04b', size: 10, line: { color: '#fff', width: 1.5 } },
      text: [`B`], textposition: 'top right',
      textfont: { color: '#f0a04b', family: 'JetBrains Mono', size: 12 },
      hovertemplate: `B: (${(x0+h).toFixed(3)}, ${yB.toFixed(3)})<extra></extra>`,
    },
  ];

  // Layout de Plotly con tema oscuro
  const layout = {
    paper_bgcolor: 'rgba(22,24,32,1)',
    plot_bgcolor:  'rgba(14,15,20,1)',
    font: { color: '#7a7d92', family: 'DM Sans, sans-serif', size: 12 },
    margin: { t: 20, b: 40, l: 50, r: 20 },
    xaxis: {
      range: [xMin + 1, xMax - 1],
      gridcolor: '#2c2e3a', gridwidth: 1,
      zerolinecolor: '#3a3c4a', zerolinewidth: 1.5,
      tickcolor: '#3a3c4a', linecolor: '#2c2e3a',
      showgrid: true,
    },
    yaxis: {
      range: [Math.max(-15, Math.min(...ys) - 3), Math.min(15, Math.max(...ys) + 3)],
      gridcolor: '#2c2e3a', gridwidth: 1,
      zerolinecolor: '#3a3c4a', zerolinewidth: 1.5,
      tickcolor: '#3a3c4a', linecolor: '#2c2e3a',
      showgrid: true,
    },
    legend: {
      x: 0.01, y: 0.99,
      bgcolor: 'rgba(22,24,32,0.85)',
      bordercolor: '#2c2e3a', borderwidth: 1,
      font: { size: 11, color: '#7a7d92' },
    },
    hovermode: 'closest',
    dragmode: 'pan',
  };

  const config = {
    responsive: true,
    displayModeBar: false,
    scrollZoom: true,
  };

  // Verificar si ya existe el plot para usar react (sin animación) o newPlot
  const plotDiv = document.getElementById('plot');
  if (plotDiv._hasPlot) {
    Plotly.react('plot', traces, layout, config);
  } else {
    Plotly.newPlot('plot', traces, layout, config);
    plotDiv._hasPlot = true;
  }
}

// ─── Textos de explicación según h ───────────────────────────
function updateExplanation(h) {
  let icon, html, mode = '';

  const slope  = secantSlope(state.x0, h).toFixed(4);
  const deriv  = numericalDerivative(state.x0).toFixed(4);

  if (h >= 1.5) {
    icon = '📏';
    html = `<strong>Se forma una recta secante</strong> entre dos puntos de la función. 
            El punto B está muy alejado de A (h = <span class="highlight">${h.toFixed(3)}</span>), 
            por lo que la pendiente <span class="highlight">m = ${slope}</span> puede ser muy diferente a la derivada.`;
    mode = '';
  } else if (h >= 0.4) {
    icon = '🔍';
    html = `<strong>Los puntos se acercan.</strong> A medida que h = <span class="highlight">${h.toFixed(3)}</span> disminuye, 
            B se aproxima a A y la pendiente de la secante 
            <span class="highlight">m = ${slope}</span> empieza a parecerse más a la derivada.`;
    mode = '';
  } else if (h >= 0.05) {
    icon = '↗️';
    html = `<strong>La secante se aproxima a la tangente.</strong> Con h = <span class="highlight">${h.toFixed(3)}</span>, 
            la pendiente <span class="highlight">m = ${slope}</span> es muy cercana a 
            f′(x₀) = <span class="hl-tangent">${deriv}</span>.`;
    mode = 'tangent-mode';
  } else if (h >= 0.005) {
    icon = '✨';
    html = `<strong>La recta secante se convierte en tangente.</strong> 
            h = <span class="highlight">${h.toFixed(4)}</span> es casi cero. 
            La pendiente <span class="highlight">m = ${slope}</span> ≈ f′(x₀) = <span class="hl-tangent">${deriv}</span>.`;
    mode = 'tangent-mode';
  } else {
    icon = '🎯';
    html = `<strong>Límite alcanzado.</strong> Cuando h → 0, 
            la recta secante <em>se convierte</em> en la tangente. El valor de la pendiente es 
            <span class="hl-gold">f′(x₀) = ${deriv}</span>. 
            Ese límite <em>es</em> la derivada.`;
    mode = 'final-mode';
  }

  expIcon.textContent = icon;
  expText.innerHTML   = html;
  expBox.className    = 'explanation-box' + (mode ? ` ${mode}` : '');
}

// ─── ANIMACIÓN ───────────────────────────────────────────────

/**
 * Inicia la animación reduciendo h progresivamente según H_STEPS.
 */
function startAnimation() {
  if (state.animating && !state.paused) return;

  if (!state.animating) {
    // Iniciar desde el principio
    state.animStepIdx = 0;
    state.h = H_STEPS[0];
    hSlider.value = state.h;
    updatePlot();
  }

  state.animating = true;
  state.paused    = false;

  btnAnimate.disabled = true;
  btnPause.disabled   = false;

  runNextStep();
}

/**
 * Ejecuta el siguiente paso de la animación.
 */
function runNextStep() {
  if (!state.animating || state.paused) return;

  if (state.animStepIdx >= H_STEPS.length) {
    // Animación completada
    finishAnimation();
    return;
  }

  state.h = H_STEPS[state.animStepIdx];
  hSlider.value = state.h;

  updatePlot();
  updateExplanation(state.h);

  state.animStepIdx++;
  state.animTimer = setTimeout(runNextStep, STEP_DELAY_MS);
}

/**
 * Finaliza la animación.
 */
function finishAnimation() {
  state.animating = false;
  state.paused    = false;
  btnAnimate.disabled = false;
  btnPause.disabled   = true;
  btnPause.textContent = '⏸ Pausar';
}

/**
 * Pausa o reanuda la animación.
 */
function togglePause() {
  if (!state.animating) return;

  if (!state.paused) {
    // Pausar
    state.paused = true;
    clearTimeout(state.animTimer);
    btnPause.textContent    = '▶ Reanudar';
    btnAnimate.disabled     = false;
  } else {
    // Reanudar
    state.paused = false;
    btnPause.textContent    = '⏸ Pausar';
    btnAnimate.disabled     = true;
    runNextStep();
  }
}

/**
 * Reinicia la animación y vuelve a h inicial.
 */
function resetAnimation() {
  clearTimeout(state.animTimer);
  state.animating   = false;
  state.paused      = false;
  state.animStepIdx = 0;
  state.h           = 2;

  hSlider.value = state.h;
  hVal.textContent = state.h.toFixed(2);

  btnAnimate.disabled      = false;
  btnPause.disabled        = true;
  btnPause.textContent     = '⏸ Pausar';

  updatePlot();
  updateExplanation(state.h);
}
