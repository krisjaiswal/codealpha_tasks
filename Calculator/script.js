// Aura Calculator - Core Logic and Interface Controls

// STATE VARIABLES
let currentValue = '0';
let storedValue = null;
let pendingOperator = null;
let expressionText = '';
let isResultActive = false;
let isErrorState = false;

// Audio state
let soundEnabled = false;
let audioCtx = null;

// UI ELEMENTS
const mainDisplay = document.getElementById('main-display');
const expressionDisplay = document.getElementById('expression-display');
const themeToggleBtn = document.getElementById('theme-toggle');
const soundToggleBtn = document.getElementById('sound-toggle');
const keypad = document.querySelector('.calculator-keypad');

// CONSTANTS
const MAX_DIGITS = 12;

// INITIALIZE APP
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initSound();
  setupClickListeners();
  setupKeyboardListener();
  updateDisplay();
});

/* ==========================================================================
   DISPLAY MANAGEMENT
   ========================================================================== */

// Update screens and scale font sizes dynamically
function updateDisplay() {
  if (isErrorState) {
    mainDisplay.textContent = currentValue;
    mainDisplay.classList.add('error-text');
    mainDisplay.style.fontSize = '1.5rem';
  } else {
    mainDisplay.classList.remove('error-text');
    const formatted = formatDisplayNumber(currentValue);
    mainDisplay.textContent = formatted;
    
    // Scale font size dynamically depending on text length
    const len = formatted.length;
    if (len > 10) {
      mainDisplay.style.fontSize = '1.75rem';
    } else if (len > 7) {
      mainDisplay.style.fontSize = '2.15rem';
    } else {
      mainDisplay.style.fontSize = '2.5rem';
    }
  }
  
  // Format and show expression line
  expressionDisplay.textContent = formatExpressionText(expressionText);
}

// Clean formatting for number displays
function formatDisplayNumber(numStr) {
  // If it's a special message or exponential, return as is
  if (isNaN(parseFloat(numStr)) || numStr.includes('e')) {
    return numStr;
  }
  
  // Don't format actively typed inputs with trailing dots/zeros as decimals
  if (numStr.endsWith('.') || (numStr.includes('.') && numStr.endsWith('0') && !isResultActive)) {
    return numStr;
  }

  const num = parseFloat(numStr);
  
  // If number exceeds representation limits, use scientific notation
  if (Math.abs(num) >= 1e12 || (Math.abs(num) > 0 && Math.abs(num) < 1e-7)) {
    return num.toExponential(6);
  }
  
  // Handle decimal precision formatting
  const parts = numStr.split('.');
  if (parts.length === 2) {
    const intPart = parseInt(parts[0], 10).toLocaleString('en-US');
    const decPart = parts[1];
    return `${intPart}.${decPart}`;
  }
  
  return num.toLocaleString('en-US', { maximumFractionDigits: 10 });
}

// Map operators in the expression line to visual symbols (e.g. *, / -> ×, ÷)
function formatExpressionText(expr) {
  return expr
    .replace(/\*/g, ' × ')
    .replace(/\//g, ' ÷ ')
    .replace(/\+/g, ' + ')
    .replace(/\-/g, ' - ');
}

/* ==========================================================================
   INPUT PROCESSING
   ========================================================================== */

function handleDigit(digit) {
  if (isErrorState) {
    clearAll();
  }

  // Clear active operator visual states
  clearActiveOperatorStyles();

  // If calculation result is currently active, clicking a new digit begins a fresh input
  if (isResultActive) {
    currentValue = digit;
    isResultActive = false;
    updateDisplay();
    return;
  }

  // Prevent multiple leading zeros
  if (currentValue === '0') {
    currentValue = digit;
  } else {
    // Enforce character limit
    const cleanStr = currentValue.replace(/[\.,\-]/g, '');
    if (cleanStr.length < MAX_DIGITS) {
      currentValue += digit;
    }
  }
  
  updateDisplay();
}

function handleDecimal() {
  if (isErrorState) {
    clearAll();
  }
  
  clearActiveOperatorStyles();

  if (isResultActive) {
    currentValue = '0.';
    isResultActive = false;
    updateDisplay();
    return;
  }

  // Allow only a single decimal point
  if (!currentValue.includes('.')) {
    currentValue += '.';
  }
  
  updateDisplay();
}

function handleOperator(operator) {
  if (isErrorState) return;

  const currentNum = parseFloat(currentValue);

  // Operator selected when a stored value exists and we're chaining
  if (storedValue !== null && pendingOperator !== null && !isResultActive) {
    const result = performCalculation(storedValue, currentNum, pendingOperator);
    
    if (result === 'DIV_BY_ZERO') {
      triggerError('Cannot divide by zero');
      return;
    }

    storedValue = result;
    currentValue = String(result);
    isResultActive = true;
  } else {
    storedValue = currentNum;
  }

  pendingOperator = operator;
  expressionText = `${storedValue} ${getOperatorChar(operator)}`;
  isResultActive = true;
  
  // Style the active operator button
  setActiveOperatorStyle(operator);
  updateDisplay();
}

function handleEquals() {
  if (isErrorState || pendingOperator === null) return;

  const currentNum = parseFloat(currentValue);
  const result = performCalculation(storedValue, currentNum, pendingOperator);

  if (result === 'DIV_BY_ZERO') {
    triggerError('Cannot divide by zero');
    return;
  }

  expressionText = ''; // Clear expression history
  currentValue = String(result);
  storedValue = null;
  pendingOperator = null;
  isResultActive = true;
  
  clearActiveOperatorStyles();
  updateDisplay();
}

function performCalculation(a, b, op) {
  let res;
  switch (op) {
    case 'add': res = a + b; break;
    case 'subtract': res = a - b; break;
    case 'multiply': res = a * b; break;
    case 'divide':
      if (b === 0) return 'DIV_BY_ZERO';
      res = a / b;
      break;
    default: return b;
  }

  // Adjust precision to eliminate floating point artifacts (e.g. 0.1 + 0.2 = 0.300000000004)
  return Math.round(res * 1e12) / 1e12;
}

function getOperatorChar(op) {
  switch (op) {
    case 'add': return '+';
    case 'subtract': return '-';
    case 'multiply': return '*';
    case 'divide': return '/';
    default: return '';
  }
}

/* ==========================================================================
   ADVANCED MATHEMATICAL FUNCTIONS
   ========================================================================== */

function handleSquare() {
  if (isErrorState) return;
  
  const val = parseFloat(currentValue);
  const result = Math.round((val * val) * 1e12) / 1e12;
  
  currentValue = String(result);
  isResultActive = true;
  updateDisplay();
}

function handleSqrt() {
  if (isErrorState) return;

  const val = parseFloat(currentValue);
  if (val < 0) {
    triggerError('Invalid input');
    return;
  }

  const result = Math.round(Math.sqrt(val) * 1e12) / 1e12;
  currentValue = String(result);
  isResultActive = true;
  updateDisplay();
}

function handlePercent() {
  if (isErrorState) return;

  const val = parseFloat(currentValue);
  // Calculate percentage of current input
  const result = Math.round((val / 100) * 1e12) / 1e12;
  
  currentValue = String(result);
  isResultActive = true;
  updateDisplay();
}

function handleNegate() {
  if (isErrorState) return;

  if (currentValue !== '0') {
    if (currentValue.startsWith('-')) {
      currentValue = currentValue.substring(1);
    } else {
      currentValue = '-' + currentValue;
    }
    updateDisplay();
  }
}

/* ==========================================================================
   UTILITY ACTIONS
   ========================================================================== */

function handleBackspace() {
  if (isErrorState) {
    clearAll();
    return;
  }

  if (isResultActive) return; // Do nothing if display shows static calculated result

  if (currentValue.length > 1) {
    currentValue = currentValue.slice(0, -1);
    // If we sliced off to just a minus, revert to 0
    if (currentValue === '-') {
      currentValue = '0';
    }
  } else {
    currentValue = '0';
  }
  
  updateDisplay();
}

function clearEntry() {
  if (isErrorState) {
    clearAll();
    return;
  }
  
  currentValue = '0';
  clearActiveOperatorStyles();
  updateDisplay();
}

function clearAll() {
  currentValue = '0';
  storedValue = null;
  pendingOperator = null;
  expressionText = '';
  isResultActive = false;
  isErrorState = false;
  
  clearActiveOperatorStyles();
  updateDisplay();
}

function triggerError(msg) {
  isErrorState = true;
  currentValue = msg;
  storedValue = null;
  pendingOperator = null;
  expressionText = '';
  isResultActive = true;
  clearActiveOperatorStyles();
  updateDisplay();
}

/* ==========================================================================
   ACTIVE OPERATOR UI STATES
   ========================================================================== */

function setActiveOperatorStyle(op) {
  clearActiveOperatorStyles();
  const opBtn = document.querySelector(`.btn-operator[data-action="${op}"]`);
  if (opBtn) {
    opBtn.classList.add('active-op');
  }
}

function clearActiveOperatorStyles() {
  document.querySelectorAll('.btn-operator').forEach(btn => {
    btn.classList.remove('active-op');
  });
}

/* ==========================================================================
   THEME PERSISTENCE AND ACCESSIBILITY
   ========================================================================== */

function initTheme() {
  const savedTheme = localStorage.getItem('theme') || 'dark'; // Defaulting to premium dark mode
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeUI(savedTheme);
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  updateThemeUI(newTheme);
}

function updateThemeUI(theme) {
  const sunIcon = document.querySelector('.sun-icon');
  const moonIcon = document.querySelector('.moon-icon');
  
  if (theme === 'dark') {
    sunIcon.style.display = 'block';
    moonIcon.style.display = 'none';
    themeToggleBtn.setAttribute('aria-label', 'Switch to light theme');
  } else {
    sunIcon.style.display = 'none';
    moonIcon.style.display = 'block';
    themeToggleBtn.setAttribute('aria-label', 'Switch to dark theme');
  }
}

/* ==========================================================================
   AUDIO SYNTHESIZER FEEDBACK
   ========================================================================== */

function initSound() {
  const savedSound = localStorage.getItem('sound') || 'off';
  soundEnabled = savedSound === 'on';
  updateSoundUI();
}

function toggleSound() {
  soundEnabled = !soundEnabled;
  localStorage.setItem('sound', soundEnabled ? 'on' : 'off');
  updateSoundUI();
  
  // Play test sound immediately to confirm activation
  if (soundEnabled) {
    playClickSound();
  }
}

function updateSoundUI() {
  const soundOffIcon = document.querySelector('.sound-off-icon');
  const soundOnIcon = document.querySelector('.sound-on-icon');
  
  if (soundEnabled) {
    soundOffIcon.style.display = 'none';
    soundOnIcon.style.display = 'block';
    soundToggleBtn.setAttribute('aria-label', 'Toggle sound feedback (Currently on)');
  } else {
    soundOffIcon.style.display = 'block';
    soundOnIcon.style.display = 'none';
    soundToggleBtn.setAttribute('aria-label', 'Toggle sound feedback (Currently off)');
  }
}

function playClickSound() {
  if (!soundEnabled) return;
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    
    // Create oscillator and filter nodes for a crisp click sound
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.type = 'sine';
    // Frequency sweep from 800Hz to 200Hz to synthesize a tactile button tap
    osc.frequency.setValueAtTime(850, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(180, audioCtx.currentTime + 0.04);
    
    // Quick gain envelope: instant start, logarithmic fade-out
    gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.04);
    
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    osc.start();
    osc.stop(audioCtx.currentTime + 0.04);
  } catch (e) {
    console.warn("AudioContext failed to generate sound:", e);
  }
}

/* ==========================================================================
   EVENT LISTENERS AND INTEGRATIONS
   ========================================================================== */

function setupClickListeners() {
  // Theme Button
  themeToggleBtn.addEventListener('click', () => {
    playClickSound();
    toggleTheme();
  });

  // Sound Button
  soundToggleBtn.addEventListener('click', () => {
    toggleSound();
  });

  // Keypad Buttons
  keypad.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn');
    if (!btn) return;
    
    playClickSound();
    
    const value = btn.getAttribute('data-value');
    const action = btn.getAttribute('data-action');
    
    if (value !== null) {
      handleDigit(value);
    } else if (action !== null) {
      handleAction(action);
    }
  });
}

function handleAction(action) {
  switch (action) {
    case 'add':
    case 'subtract':
    case 'multiply':
    case 'divide':
      handleOperator(action);
      break;
    case 'calculate':
      handleEquals();
      break;
    case 'c':
      clearAll();
      break;
    case 'ce':
      clearEntry();
      break;
    case 'backspace':
      handleBackspace();
      break;
    case 'square':
      handleSquare();
      break;
    case 'sqrt':
      handleSqrt();
      break;
    case 'percent':
      handlePercent();
      break;
    case 'negate':
      handleNegate();
      break;
  }
}

// Keyboards Routing Mapping
function setupKeyboardListener() {
  window.addEventListener('keydown', (e) => {
    let key = e.key;
    
    // Normalize key identifiers
    if (key >= '0' && key <= '9') {
      e.preventDefault();
      triggerVisualFeedback(key);
      handleDigit(key);
    } else if (key === '.') {
      e.preventDefault();
      triggerVisualFeedback('.');
      handleDecimal();
    } else if (key === '+') {
      e.preventDefault();
      triggerVisualFeedback('add');
      handleOperator('add');
    } else if (key === '-') {
      e.preventDefault();
      triggerVisualFeedback('subtract');
      handleOperator('subtract');
    } else if (key === '*') {
      e.preventDefault();
      triggerVisualFeedback('multiply');
      handleOperator('multiply');
    } else if (key === '/') {
      e.preventDefault();
      triggerVisualFeedback('divide');
      handleOperator('divide');
    } else if (key === 'Enter' || key === '=') {
      e.preventDefault();
      triggerVisualFeedback('calculate');
      handleEquals();
    } else if (key === 'Backspace') {
      e.preventDefault();
      triggerVisualFeedback('backspace');
      handleBackspace();
    } else if (key === 'Escape') {
      e.preventDefault();
      triggerVisualFeedback('c');
      clearAll();
    } else if (key === 'Delete') {
      e.preventDefault();
      triggerVisualFeedback('ce');
      clearEntry();
    } else if (key === '%') {
      e.preventDefault();
      triggerVisualFeedback('percent');
      handlePercent();
    }
  });
}

// Highlight keyboard active button visually and play sound
function triggerVisualFeedback(btnSelector) {
  let btn = null;
  if (!isNaN(btnSelector) || btnSelector === '.') {
    btn = document.querySelector(`.btn[data-value="${btnSelector}"]`);
  } else {
    btn = document.querySelector(`.btn[data-action="${btnSelector}"]`);
  }
  
  if (btn) {
    btn.classList.add('active');
    playClickSound();
    
    // Add temporary scaling and shadow effect
    btn.style.transform = 'scale(0.92)';
    
    setTimeout(() => {
      btn.classList.remove('active');
      btn.style.transform = '';
    }, 100);
  }
}
