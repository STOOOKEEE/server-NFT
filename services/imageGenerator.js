const fs = require('fs');
const path = require('path');

// Charger le SVG template une seule fois au démarrage
const SVG_TEMPLATE_PATH = path.join(__dirname, '../assets/Nft-V2.svg');
let SVG_TEMPLATE = '';

// Charger le template
try {
  SVG_TEMPLATE = fs.readFileSync(SVG_TEMPLATE_PATH, 'utf8');
  console.log('✅ SVG Template loaded successfully');
} catch (error) {
  console.error('❌ Error loading SVG template:', error.message);
}

/**
 * Configurations des humeurs avec leurs styles
 */
const MOOD_CONFIGS = {
  0: {
    name: 'Happy',
    colors: { primary: '#FFD700', secondary: '#FFA500' },
    opacity: 1.0,
    rotation: 0,
    scale: 1.0,
    saturation: 1.3,
    brightness: 1.2
  },
  1: {
    name: 'Sad',
    colors: { primary: '#87CEEB', secondary: '#4169E1' },
    opacity: 0.85,
    rotation: 0,  // Désactivé pour éviter le problème de coupure
    scale: 1.0,   // Désactivé pour éviter le problème de coupure
    saturation: 0.7,
    brightness: 0.9
  },
  2: {
    name: 'Anger',
    colors: { primary: '#FF6347', secondary: '#DC143C' },
    opacity: 1.0,
    rotation: 0,  // Désactivé pour éviter le problème de coupure
    scale: 1.0,   // Désactivé pour éviter le problème de coupure
    saturation: 1.5,
    brightness: 1.1
  },
  3: {
    name: 'Fear',
    colors: { primary: '#9370DB', secondary: '#8B4789' },
    opacity: 0.75,
    rotation: 0,  // Désactivé pour éviter le problème de coupure
    scale: 1.0,   // Désactivé pour éviter le problème de coupure
    saturation: 0.5,
    brightness: 0.8
  },
  4: {
    name: 'Surprise',
    colors: { primary: '#FFB6C1', secondary: '#FF69B4' },
    opacity: 1.0,
    rotation: 0,  // Désactivé pour éviter le problème de coupure
    scale: 1.0,   // Désactivé pour éviter le problème de coupure
    saturation: 1.2,
    brightness: 1.3
  },
  5: {
    name: 'Boredom',
    colors: { primary: '#808080', secondary: '#A9A9A9' },
    opacity: 0.7,
    rotation: 0,
    scale: 1.0,
    saturation: 0.3,
    brightness: 0.85
  },
  6: {
    name: 'Shame',
    colors: { primary: '#E6E6FA', secondary: '#DDA0DD' },
    opacity: 0.8,
    rotation: 0,  // Désactivé pour éviter le problème de coupure
    scale: 1.0,   // Désactivé pour éviter le problème de coupure
    saturation: 0.6,
    brightness: 0.75
  },
  7: {
    name: 'Determination',
    colors: { primary: '#000000', secondary: '#333333' },
    opacity: 1.0,
    rotation: 0,
    scale: 1.0,
    saturation: 1.0,
    brightness: 0.9
  },
  8: {
    name: 'Excitement',
    colors: { primary: '#FF1493', secondary: '#FF69B4' },
    opacity: 1.0,
    rotation: 0,  // Désactivé pour éviter le problème de coupure
    scale: 1.0,   // Désactivé pour éviter le problème de coupure
    saturation: 1.8,
    brightness: 1.4
  },
  9: {
    name: 'Kawaii',
    colors: { primary: '#FFB6DE', secondary: '#FF69B4' },
    opacity: 1.0,
    rotation: 0,  // Désactivé pour éviter le problème de coupure
    scale: 1.0,   // Désactivé pour éviter le problème de coupure
    saturation: 1.5,
    brightness: 1.3
  },
  10: {
    name: 'Sleepy',
    colors: { primary: '#FFFACD', secondary: '#FFE4B5' },
    opacity: 0.6,
    rotation: 0,
    scale: 1.0,
    saturation: 0.5,
    brightness: 0.8
  },
  11: {
    name: 'Mischievous',
    colors: { primary: '#00FF00', secondary: '#32CD32' },
    opacity: 1.0,
    rotation: 0,  // Désactivé pour éviter le problème de coupure
    scale: 1.0,   // Désactivé pour éviter le problème de coupure
    saturation: 1.4,
    brightness: 1.2
  }
};

/**
 * Génère un SVG personnalisé basé sur l'humeur
 */
function generateMoodSVG(moodIndex, message = '') {
  const config = MOOD_CONFIGS[moodIndex] || MOOD_CONFIGS[0];

  let modifiedSVG = SVG_TEMPLATE;

  // 1. Ajouter les filtres CSS pour l'humeur
  modifiedSVG = applyMoodFilters(modifiedSVG, config);

  // 2. Remplacer les couleurs
  modifiedSVG = replaceMoodColors(modifiedSVG, config.colors);

  // 3. NE PAS ajouter de transformation pour éviter le problème de cadrage
  // modifiedSVG = addTransformation(modifiedSVG, config.rotation, config.scale);

  // 4. Ajouter le message
  modifiedSVG = addMessageText(modifiedSVG, message, config.colors.primary);

  // 5. Ajouter le label du mood
  modifiedSVG = addMoodLabel(modifiedSVG, config.name, config.colors.secondary);

  return modifiedSVG;
}

/**
 * Appliquer les filtres CSS pour l'humeur
 */
function applyMoodFilters(svg, config) {
  const filterStyle = `filter: brightness(${config.brightness}) saturate(${config.saturation}); opacity: ${config.opacity};`;

  return svg.replace(
    /<svg([^>]*)>/,
    `<svg$1 style="${filterStyle}">`
  );
}

/**
 * Remplacer les couleurs du SVG
 */
function replaceMoodColors(svg, colors) {
  let modified = svg;

  // Remplacer les couleurs primaires
  modified = modified.replace(/#FFD700/g, colors.primary);
  modified = modified.replace(/#FFA500/g, colors.secondary);
  
  // Si vous avez des classes dans votre SVG
  modified = modified.replace(/class="primary"/g, `style="fill:${colors.primary}"`);
  modified = modified.replace(/class="secondary"/g, `style="fill:${colors.secondary}"`);

  return modified;
}

/**
 * Ajouter transformation (rotation + scale)
 * DÉSACTIVÉ - Causait un problème de cadrage
 */
function addTransformation(svg, rotation, scale) {
  // Ne rien faire si pas de transformation
  if (rotation === 0 && scale === 1.0) {
    return svg;
  }

  // Si vous voulez vraiment ajouter des transformations plus tard,
  // utilisez une approche différente qui ne déplace pas le contenu
  // hors du viewBox visible
  
  return svg;
}

/**
 * Ajouter le texte du message
 */
function addMessageText(svg, message, color) {
  if (!message || message.trim() === '') {
    return svg;
  }

  const displayMessage = message.substring(0, 50);
  
  // Coordonnées ajustées pour votre SVG (viewBox="0 0 219 247")
  const textElement = `
    <text x="110" y="230" font-size="14" text-anchor="middle" fill="${color}" font-family="Arial" font-weight="bold">
      "${displayMessage}"
    </text>
  `;

  return svg.replace('</svg>', textElement + '</svg>');
}

/**
 * Ajouter le label de l'humeur
 */
function addMoodLabel(svg, moodName, color) {
  // Coordonnées ajustées pour votre SVG (viewBox="0 0 219 247")
  const labelElement = `
    <text x="110" y="245" font-size="16" text-anchor="middle" fill="${color}" font-family="Arial" font-weight="bold">
      ${moodName}
    </text>
  `;

  return svg.replace('</svg>', labelElement + '</svg>');
}

/**
 * Obtenir le nom de l'humeur par index
 */
function getMoodName(moodIndex) {
  return MOOD_CONFIGS[moodIndex]?.name || 'Unknown';
}

module.exports = {
  generateMoodSVG,
  getMoodName,
  MOOD_CONFIGS
};
