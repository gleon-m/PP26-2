
// Declarar variables globales
let svg;
const SHAPE_SIZE = 145;
let svgSizeScale = 1;
const COLOR_VARIANTS = [
  { background: '#00f3ff', image: 'assets/Atomo 3.svg' },
  { background: '#ff4dff', image: 'assets/Atomo 2.svg' },
  { background: '#d0ed00', image: 'assets/Atomo 1.svg' }
];
let variantIndex = 1;
let backgroundColor = COLOR_VARIANTS[variantIndex].background;
let atomImages = [];
let drawings = [];
const WIGGLE_AMOUNT = 40;
const WIGGLE_SPEED = 0.5;

let Tipografia;
let delightFont;
let mascara;
let formas = [];


// Cargar el archivo SVG antes de iniciar el sketch
function preload() {
  atomImages = COLOR_VARIANTS.map((variant) => loadImage(variant.image));
  delightFont = loadFont('assets/Delight-Medium copia.otf');
}


// Configurar el lienzo y comenzar la grabación
function setup() {
  // La densidad 2x mejora la resolución del JPG exportado.
  pixelDensity(2);
  createCanvas(windowWidth, windowHeight);
  svg = atomImages[variantIndex];
  background(backgroundColor);
  createInterfaceButtons();
}

// Controles HTML fuera del canvas: no forman parte de la imagen descargada.
function createInterfaceButtons() {
  const controls = createDiv();
  controls.id('controls');

  const clearButton = createButton('Borrar');
  clearButton.parent(controls);
  clearButton.mousePressed(() => {
    drawings = [];
  });

  const colorButton = createButton('Color');
  colorButton.parent(controls);
  colorButton.mousePressed(() => {
    variantIndex = (variantIndex + 1) % COLOR_VARIANTS.length;
    backgroundColor = COLOR_VARIANTS[variantIndex].background;
    svg = atomImages[variantIndex];
  });

  const sizeControls = createDiv();
  sizeControls.id('size-controls');
  sizeControls.parent(controls);

  [
    { label: 'Pequeño', scale: 0.5, className: 'small' },
    { label: 'Mediano', scale: 1, className: 'medium' },
    { label: 'Grande', scale: 2, className: 'large' }
  ].forEach(({ label, scale, className }) => {
    const sizeButton = createButton('●');
    sizeButton.addClass('size-option');
    sizeButton.addClass(className);
    sizeButton.attribute('aria-label', `Tamaño ${label.toLowerCase()}`);
    sizeButton.attribute('title', `Tamaño ${label.toLowerCase()}`);
    sizeButton.parent(sizeControls);
    sizeButton.mousePressed(() => {
      svgSizeScale = scale;
    });
  });

  const downloadButton = createButton('Descargar');
  downloadButton.parent(controls);
  downloadButton.mousePressed(() => {
    saveCanvas(`afiche-${Date.now()}`, 'jpg');
  });
}

// Dibujar el SVG en la posición del mouse con un poco de aleatoriedad
function draw() {
  // Ignora la presión del mouse cuando el puntero está sobre la interfaz.
  const elementUnderPointer = document.elementFromPoint(mouseX, mouseY);
  const pointerIsOverControls = elementUnderPointer?.closest('#controls');
  if (mouseIsPressed && !pointerIsOverControls) {
    drawings.push({
      x: mouseX + random(-10, 10),
      y: mouseY + random(-10, 10),
      seedX: random(700),
      seedY: random(1000)
    });
  }

  background(backgroundColor);
  imageMode(CENTER);

  // Rótulos fijos sobre el lienzo.
  fill('#000000');
  noStroke();
  textFont(delightFont);
  textSize(28);
  textLeading(28);
    textAlign(LEFT, TOP);
  text('PARADA DE\nPROYECTOS\n2026-2', 32, 28);

  textAlign(LEFT, TOP);
  text('Sábado12 \nde diciembre\n14:00 — 19:00 h', width / 2, 28);

  const t = millis() / 1000 * WIGGLE_SPEED;
  for (const drawing of drawings) {
    const wiggleX = (noise(drawing.seedX, t) - 0.4) * 1.2 * WIGGLE_AMOUNT;
    const wiggleY = (noise(drawing.seedY, t) - 0.6) * 1.5 * WIGGLE_AMOUNT;
    const drawingSize = (SHAPE_SIZE / 2) * svgSizeScale;
    image(svg, drawing.x + wiggleX, drawing.y + wiggleY, drawingSize, drawingSize);
  }
}

// Reiniciar el fondo al presionar la tecla 'r'
function keyPressed() {
  const pressedKey = key.toLowerCase();

  if (pressedKey === 'z') {
    drawings.pop();
    return false;
  } else if (pressedKey === 'e') {
    saveCanvas(`captura-${Date.now()}`, 'png');
  } else if (pressedKey === 'r') {
    background(backgroundColor);
  }
}
