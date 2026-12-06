// script.js: Color Harmony Studio
// Generates color palettes, shows a live interface preview, exports CSS,
// and supports English / Brazilian Portuguese and light / dark themes.

// 1. Select the HTML elements
const colorForm = document.getElementById('colorForm');
const baseColorInput = document.getElementById('baseColorInput');
const hexTextInput = document.getElementById('hexTextInput');
const hexError = document.getElementById('hexError');
const randomButton = document.getElementById('randomButton');
const modeButtons = document.querySelectorAll('.mode-button');
const modeDescription = document.getElementById('modeDescription');
const paletteList = document.getElementById('paletteList');
const statusMessage = document.getElementById('statusMessage');
const exportButton = document.getElementById('exportButton');
const copyCssButton = document.getElementById('copyCssButton');
const cssOutput = document.getElementById('cssOutput');
const exportStatus = document.getElementById('exportStatus');
const languageButton = document.getElementById('languageButton');
const languageButtonText = document.getElementById('languageButtonText');
const themeButton = document.getElementById('themeButton');
const themeIcon = document.getElementById('themeIcon');
const themeButtonText = document.getElementById('themeButtonText');

// 2. Translations
// Both languages use the same keys. Elements in the HTML use data-i18n="key".
const translations = {
  en: {
    htmlLang: 'en',
    languageButton: 'Português (BR)',
    languageButtonLang: 'pt-BR',
    themeToDark: 'Switch to dark mode',
    themeToLight: 'Switch to light mode',

    skipLink: 'Skip to main content',
    brandTagline: 'Generate, Explore & Preview Color Palettes',
    settingsLabel: 'Display settings',
    navLabel: 'Main navigation',
    navGenerator: 'Generator',
    navPreview: 'Live preview',
    navExport: 'Export CSS',
    navDocs: 'Documentation',

    generatorTitle: '1. Choose a base color',
    colorPickerLabel: 'Base color picker',
    hexLabel: 'HEX code',
    hexHelp: 'Example: #3B82F6',
    applyHex: 'Apply HEX',
    randomColor: 'Random color',
    modeTitle: 'Harmony mode',
    mode_complementary: 'Complementary',
    mode_analogous: 'Analogous',
    mode_triadic: 'Triadic',
    mode_monochromatic: 'Monochromatic',
    modeDescription_complementary: 'Complementary: the base color plus the color opposite it on the color wheel (180 degrees). High contrast.',
    modeDescription_analogous: 'Analogous: colors next to each other on the wheel (within 30 degrees). Calm and cohesive.',
    modeDescription_triadic: 'Triadic: three colors evenly spaced on the wheel (120 degrees apart). Vibrant and balanced.',
    modeDescription_monochromatic: 'Monochromatic: one hue with different lightness levels. Simple and elegant.',
    paletteTitle: 'Generated palette',
    paletteListLabel: 'Generated color swatches',

    nameBase: 'Base',
    nameLightBase: 'Light base',
    nameDarkBase: 'Dark base',
    nameComplement: 'Complement',
    nameDarkComplement: 'Dark complement',
    nameHueMinus30: 'Hue -30',
    nameHueMinus15: 'Hue -15',
    nameHuePlus15: 'Hue +15',
    nameHuePlus30: 'Hue +30',
    nameTriad2: 'Triad 2',
    nameTriad3: 'Triad 3',
    nameDarkest: 'Darkest',
    nameDark: 'Dark',
    nameLight: 'Light',
    nameLightest: 'Lightest',
    textWhite: 'White text',
    textBlack: 'Black text',
    rolePrimary: '\u2713 Selected: primary color',
    roleSecondary: 'Secondary color in preview',
    roleAccent: 'Accent color in preview',
    roleNone: 'Not used in preview',
    copyHex: 'Copy HEX',
    copyHexLabel: 'Copy HEX code',

    previewTitle: '2. Live UI preview',
    previewHelp: 'Select a swatch above to see its colors applied to a real interface.',
    previewLabel: 'Miniature interface using the selected palette color',
    previewBrand: 'Brand',
    previewHome: 'Home',
    previewFeatures: 'Features',
    previewContact: 'Contact',
    previewBadge: 'New',
    previewHeading: 'Design with confidence',
    previewIntro: 'See how your palette behaves in headings, buttons and cards before writing any code.',
    previewCardTitle: 'Content card',
    previewCardText: 'Cards group related content and use a soft surface color.',
    previewPrimary: 'Primary action',
    previewSecondary: 'Learn more',

    exportTitle: '3. Export CSS',
    exportHelp: 'Generate CSS custom properties for the current palette.',
    exportButton: 'Export CSS',
    copyCss: 'Copy CSS',
    cssLabel: 'Exported CSS',
    cssPlaceholder: 'Press "Export CSS" to generate the code.',

    errorInvalidHex: 'Error: invalid HEX code. Use 6 characters from 0-9 and A-F, for example #3B82F6.',
    messageBaseChanged: 'Base color changed to',
    messageRandom: 'Random base color generated:',
    messageMode: 'Harmony mode set to:',
    messageSelected: 'Primary color of the live preview:',
    messageCopiedHex: 'HEX code copied:',
    messageCopiedCss: 'CSS code copied to the clipboard.',
    messageCopyFailed: 'Error: copy failed. Select the text and press Ctrl+C.',
    messageExported: 'CSS generated for the current palette. You can select or copy it.',
    messageNothingToCopy: 'Error: nothing to copy yet. Press "Export CSS" first.',
    messageLanguage: 'Language changed to English.',
    messageThemeDark: 'Dark mode enabled.',
    messageThemeLight: 'Light mode enabled.',

    docTitle: '4. Project documentation and design decisions',
    docPurposeTitle: 'Purpose and target users',
    docPurposeText: 'Color Harmony Studio is a small design utility for students learning UI design and front-end development. It solves the problem of choosing colors that work well together and of seeing them in a real interface.',
    docFlowTitle: 'Main interaction flow',
    docFlow1: 'Choose a base color (picker, HEX field or random button).',
    docFlow2: 'Select a harmony mode.',
    docFlow3: 'Click a swatch to apply it to the live preview.',
    docFlow4: 'Copy a HEX code or export the palette as CSS variables.',
    docUxTitle: 'UX/UI decisions',
    docUx1: 'Controls come first and results follow, so the page reads from top to bottom.',
    docUx2: 'Sections are separated cards with consistent spacing, built on a design system of CSS custom properties.',
    docUx3: 'Every action shows a text message in a status area.',
    docUx4: 'The interface was planned as a text wireframe before it was coded.',
    docUx5: 'A language switcher (English and Brazilian Portuguese) and a light/dark theme button are placed in the header. The interface always starts in English; the theme choice is remembered.',
    docA11yTitle: 'Accessibility decisions',
    docA11y1: 'Semantic landmarks (header, nav, main, section, footer), a skip link and a logical heading hierarchy.',
    docA11y2: 'Labels linked to inputs, descriptive aria-labels, and live regions (role="status" and role="alert") for feedback.',
    docA11y3: 'Visible focus outlines, full keyboard operation and controls at least 44px tall.',
    docA11y4: 'Color is never the only signal: every swatch shows its name, HEX code, contrast ratio and role in text, the selected swatch has a thick outline and a check mark, and messages start with a symbol.',
    docA11y5: 'Text color on swatches is chosen with relative luminance, and the light and dark themes use separate color values chosen for readable contrast. The reduced-motion preference is respected.',
    docResponsiveTitle: 'Responsive design decisions',
    docResponsive1: 'Mobile-first CSS that works from 320px upward.',
    docResponsive2: 'Flexbox for the header, forms and buttons; CSS Grid for the swatches and the two-column layout.',
    docResponsive3: 'Media queries at 600px and 900px.',
    docTechTitle: 'Technologies and concepts applied',
    docTechText: 'HTML5, CSS3 (custom properties, Flexbox, Grid, media queries) and Vanilla JavaScript: functions, arrays, conditionals, loops, validation, events, DOM creation and manipulation, CSS variables updated from JavaScript, and a translation object for two languages. No libraries are used.',

    footerCredits: 'Created by Thiago Santos',
    footerDescription: 'Color Harmony Studio \u2014 An interactive color exploration tool.',
    footerCourse: 'Final project, Interface Development, CEUB.'
  },

  pt: {
    htmlLang: 'pt-BR',
    languageButton: 'English',
    languageButtonLang: 'en',
    themeToDark: 'Mudar para o modo escuro',
    themeToLight: 'Mudar para o modo claro',

    skipLink: 'Ir para o conteúdo principal',
    brandTagline: 'Gere, explore e visualize paletas de cores',
    settingsLabel: 'Configurações de exibição',
    navLabel: 'Navegação principal',
    navGenerator: 'Gerador',
    navPreview: 'Pré-visualização',
    navExport: 'Exportar CSS',
    navDocs: 'Documentação',

    generatorTitle: '1. Escolha uma cor base',
    colorPickerLabel: 'Seletor de cor base',
    hexLabel: 'Código HEX',
    hexHelp: 'Exemplo: #3B82F6',
    applyHex: 'Aplicar HEX',
    randomColor: 'Cor aleatória',
    modeTitle: 'Modo de harmonia',
    mode_complementary: 'Complementar',
    mode_analogous: 'Análoga',
    mode_triadic: 'Tríade',
    mode_monochromatic: 'Monocromática',
    modeDescription_complementary: 'Complementar: a cor base mais a cor oposta a ela no círculo cromático (180 graus). Alto contraste.',
    modeDescription_analogous: 'Análoga: cores vizinhas no círculo cromático (até 30 graus). Calma e coesa.',
    modeDescription_triadic: 'Tríade: três cores distribuídas igualmente no círculo cromático (120 graus de distância). Vibrante e equilibrada.',
    modeDescription_monochromatic: 'Monocromática: um único matiz com diferentes níveis de luminosidade. Simples e elegante.',
    paletteTitle: 'Paleta gerada',
    paletteListLabel: 'Amostras de cores geradas',

    nameBase: 'Base',
    nameLightBase: 'Base clara',
    nameDarkBase: 'Base escura',
    nameComplement: 'Complementar',
    nameDarkComplement: 'Complementar escura',
    nameHueMinus30: 'Matiz -30',
    nameHueMinus15: 'Matiz -15',
    nameHuePlus15: 'Matiz +15',
    nameHuePlus30: 'Matiz +30',
    nameTriad2: 'Tríade 2',
    nameTriad3: 'Tríade 3',
    nameDarkest: 'Mais escura',
    nameDark: 'Escura',
    nameLight: 'Clara',
    nameLightest: 'Mais clara',
    textWhite: 'Texto branco',
    textBlack: 'Texto preto',
    rolePrimary: '\u2713 Selecionada: cor principal',
    roleSecondary: 'Cor secundária na pré-visualização',
    roleAccent: 'Cor de destaque na pré-visualização',
    roleNone: 'Não usada na pré-visualização',
    copyHex: 'Copiar HEX',
    copyHexLabel: 'Copiar código HEX',

    previewTitle: '2. Pré-visualização da interface',
    previewHelp: 'Selecione uma amostra acima para ver as cores aplicadas em uma interface real.',
    previewLabel: 'Interface em miniatura usando a cor selecionada da paleta',
    previewBrand: 'Marca',
    previewHome: 'Início',
    previewFeatures: 'Recursos',
    previewContact: 'Contato',
    previewBadge: 'Novo',
    previewHeading: 'Projete com confiança',
    previewIntro: 'Veja como sua paleta funciona em títulos, botões e cartões antes de escrever qualquer código.',
    previewCardTitle: 'Cartão de conteúdo',
    previewCardText: 'Cartões agrupam conteúdos relacionados e usam uma cor de superfície suave.',
    previewPrimary: 'Ação principal',
    previewSecondary: 'Saiba mais',

    exportTitle: '3. Exportar CSS',
    exportHelp: 'Gere variáveis CSS (custom properties) para a paleta atual.',
    exportButton: 'Exportar CSS',
    copyCss: 'Copiar CSS',
    cssLabel: 'CSS exportado',
    cssPlaceholder: 'Pressione "Exportar CSS" para gerar o código.',

    errorInvalidHex: 'Erro: código HEX inválido. Use 6 caracteres de 0-9 e A-F, por exemplo #3B82F6.',
    messageBaseChanged: 'Cor base alterada para',
    messageRandom: 'Cor base aleatória gerada:',
    messageMode: 'Modo de harmonia definido:',
    messageSelected: 'Cor principal da pré-visualização:',
    messageCopiedHex: 'Código HEX copiado:',
    messageCopiedCss: 'Código CSS copiado para a área de transferência.',
    messageCopyFailed: 'Erro: não foi possível copiar. Selecione o texto e pressione Ctrl+C.',
    messageExported: 'CSS gerado para a paleta atual. Você pode selecionar ou copiar o código.',
    messageNothingToCopy: 'Erro: ainda não há nada para copiar. Pressione "Exportar CSS" primeiro.',
    messageLanguage: 'Idioma alterado para português (Brasil).',
    messageThemeDark: 'Modo escuro ativado.',
    messageThemeLight: 'Modo claro ativado.',

    docTitle: '4. Documentação do projeto e decisões de design',
    docPurposeTitle: 'Objetivo e público-alvo',
    docPurposeText: 'O Color Harmony Studio é uma pequena ferramenta de design para estudantes que aprendem design de interfaces e desenvolvimento front-end. Ele resolve o problema de escolher cores que combinam bem e de vê-las aplicadas em uma interface real.',
    docFlowTitle: 'Fluxo principal de interação',
    docFlow1: 'Escolha uma cor base (seletor, campo HEX ou botão aleatório).',
    docFlow2: 'Selecione um modo de harmonia.',
    docFlow3: 'Clique em uma amostra para aplicá-la na pré-visualização.',
    docFlow4: 'Copie um código HEX ou exporte a paleta como variáveis CSS.',
    docUxTitle: 'Decisões de UX/UI',
    docUx1: 'Os controles vêm primeiro e os resultados depois, então a página é lida de cima para baixo.',
    docUx2: 'As seções são cartões separados, com espaçamento consistente, construídos sobre um sistema de design com variáveis CSS.',
    docUx3: 'Toda ação mostra uma mensagem de texto em uma área de status.',
    docUx4: 'A interface foi planejada como um wireframe em texto antes de ser programada.',
    docUx5: 'Um botão de idioma (inglês e português do Brasil) e um botão de tema claro/escuro ficam no cabeçalho. A interface sempre inicia em inglês; a escolha do tema é lembrada.',
    docA11yTitle: 'Decisões de acessibilidade',
    docA11y1: 'Marcos semânticos (header, nav, main, section, footer), link de salto e hierarquia lógica de títulos.',
    docA11y2: 'Rótulos ligados aos campos, aria-labels descritivos e regiões dinâmicas (role="status" e role="alert") para o retorno ao usuário.',
    docA11y3: 'Contornos de foco visíveis, operação completa pelo teclado e controles com pelo menos 44px de altura.',
    docA11y4: 'A cor nunca é o único sinal: cada amostra mostra nome, código HEX, razão de contraste e função em texto, a amostra selecionada tem contorno grosso e marca de verificação, e as mensagens começam com um símbolo.',
    docA11y5: 'A cor do texto nas amostras é escolhida pela luminância relativa, e os temas claro e escuro usam valores de cor separados, escolhidos para ter bom contraste. A preferência por movimento reduzido é respeitada.',
    docResponsiveTitle: 'Decisões de design responsivo',
    docResponsive1: 'CSS mobile-first que funciona a partir de 320px.',
    docResponsive2: 'Flexbox para o cabeçalho, formulários e botões; CSS Grid para as amostras e o layout em duas colunas.',
    docResponsive3: 'Media queries em 600px e 900px.',
    docTechTitle: 'Tecnologias e conceitos aplicados',
    docTechText: 'HTML5, CSS3 (variáveis CSS, Flexbox, Grid, media queries) e JavaScript puro: funções, arrays, condicionais, laços, validação, eventos, criação e manipulação do DOM, variáveis CSS atualizadas pelo JavaScript e um objeto de traduções para dois idiomas. Nenhuma biblioteca é usada.',

    footerCredits: 'Criado por Thiago Santos',
    footerDescription: 'Color Harmony Studio \u2014 Uma ferramenta interativa de exploração de cores.',
    footerCourse: 'Projeto final, Desenvolvimento de Interfaces, CEUB.'
  }
};

// 3. Main variables
let currentLanguage = 'en';                // the page always starts in English
let currentText = translations.en;         // texts of the current language
let isDarkTheme = false;
let baseHex = '#3B82F6';
let currentMode = 'complementary';
let palette = [];                          // array of objects: { hex, nameKey }
let selectedIndex = 0;                     // swatch used as primary color in the preview

// 4. Color conversion functions

// Converts a number from 0 to 255 into two HEX characters. Example: 10 becomes "0A".
function componentToHex(value) {
  const hex = Math.round(value).toString(16).toUpperCase();
  if (hex.length === 1) {
    return '0' + hex;
  }
  return hex;
}

// Converts red, green and blue (0-255) into a HEX string such as "#3B82F6".
function rgbToHex(r, g, b) {
  return '#' + componentToHex(r) + componentToHex(g) + componentToHex(b);
}

// Converts "#RRGGBB" into an object with r, g and b (0-255).
// Each pair of HEX characters is a number in base 16.
function hexToRgb(hex) {
  return {
    r: parseInt(hex.substring(1, 3), 16),
    g: parseInt(hex.substring(3, 5), 16),
    b: parseInt(hex.substring(5, 7), 16)
  };
}

// RGB -> HSL (hue 0-360, saturation 0-100, lightness 0-100).
// 1) Scale the channels to 0-1 and find the biggest and smallest one.
// 2) Lightness is the average of the biggest and smallest channel.
// 3) Saturation depends on the difference between them (delta).
// 4) Hue is the position on the color wheel and depends on which channel is the biggest.
function rgbToHsl(r, g, b) {
  const red = r / 255;
  const green = g / 255;
  const blue = b / 255;

  const max = Math.max(red, green, blue);
  const min = Math.min(red, green, blue);
  const delta = max - min;

  const lightness = (max + min) / 2;
  let hue = 0;
  let saturation = 0;

  // If delta is 0 the color is gray, so hue and saturation stay 0.
  if (delta !== 0) {
    saturation = delta / (1 - Math.abs(2 * lightness - 1));

    if (max === red) {
      hue = ((green - blue) / delta) % 6;
    } else if (max === green) {
      hue = (blue - red) / delta + 2;
    } else {
      hue = (red - green) / delta + 4;
    }

    hue = hue * 60;   // the wheel has 6 sectors of 60 degrees
    if (hue < 0) {
      hue = hue + 360;
    }
  }

  return { h: hue, s: saturation * 100, l: lightness * 100 };
}

// HSL -> RGB (channels from 0 to 255).
// chroma = how strong the color is. secondary = the second strongest channel.
// match = a value added to every channel to reach the correct lightness.
// The hue sector (0-59, 60-119, ...) decides which channels receive chroma and secondary.
function hslToRgb(h, s, l) {
  const saturation = s / 100;
  const lightness = l / 100;

  const chroma = (1 - Math.abs(2 * lightness - 1)) * saturation;
  const secondary = chroma * (1 - Math.abs(((h / 60) % 2) - 1));
  const match = lightness - chroma / 2;

  let red = 0;
  let green = 0;
  let blue = 0;

  if (h < 60) {
    red = chroma;
    green = secondary;
  } else if (h < 120) {
    red = secondary;
    green = chroma;
  } else if (h < 180) {
    green = chroma;
    blue = secondary;
  } else if (h < 240) {
    green = secondary;
    blue = chroma;
  } else if (h < 300) {
    red = secondary;
    blue = chroma;
  } else {
    red = chroma;
    blue = secondary;
  }

  return {
    r: (red + match) * 255,
    g: (green + match) * 255,
    b: (blue + match) * 255
  };
}

// HEX -> HSL
function hexToHsl(hex) {
  const rgb = hexToRgb(hex);
  return rgbToHsl(rgb.r, rgb.g, rgb.b);
}

// HSL -> HEX. It also keeps the values inside their valid limits,
// so the palette functions can add or subtract freely.
function hslToHex(h, s, l) {
  // Hue is an angle: -30 becomes 330 and 400 becomes 40
  const hue = ((h % 360) + 360) % 360;
  // Saturation and lightness must stay between 0 and 100
  const saturation = Math.min(Math.max(s, 0), 100);
  const lightness = Math.min(Math.max(l, 0), 100);

  const rgb = hslToRgb(hue, saturation, lightness);
  return rgbToHex(rgb.r, rgb.g, rgb.b);
}

// Returns a clean "#RRGGBB" text, or null if the text is not a valid HEX color.
function normalizeHex(value) {
  let hex = value.trim().toUpperCase();
  if (hex.charAt(0) !== '#') {
    hex = '#' + hex;
  }
  if (hex.length !== 7) {
    return null;
  }
  const allowedCharacters = '0123456789ABCDEF';
  for (let i = 1; i < hex.length; i++) {
    if (!allowedCharacters.includes(hex.charAt(i))) {
      return null;
    }
  }
  return hex;
}

// 5. Palette generation
// Each function receives the base HEX and returns 5 colors: { hex, nameKey }.
// The base color is always kept exactly as the user chose it.

function generateComplementary(hex) {
  const base = hexToHsl(hex);
  // The complement is on the opposite side of the wheel: hue + 180 degrees.
  return [
    { hex: hex, nameKey: 'nameBase' },
    { hex: hslToHex(base.h, base.s, base.l + 25), nameKey: 'nameLightBase' },
    { hex: hslToHex(base.h + 180, base.s, base.l), nameKey: 'nameComplement' },
    { hex: hslToHex(base.h + 180, base.s, base.l - 20), nameKey: 'nameDarkComplement' },
    { hex: hslToHex(base.h, base.s, base.l - 25), nameKey: 'nameDarkBase' }
  ];
}

function generateAnalogous(hex) {
  const base = hexToHsl(hex);
  // Neighbor colors: the hue moves -30, -15, +15 and +30 degrees.
  return [
    { hex: hslToHex(base.h - 30, base.s, base.l), nameKey: 'nameHueMinus30' },
    { hex: hslToHex(base.h - 15, base.s, base.l), nameKey: 'nameHueMinus15' },
    { hex: hex, nameKey: 'nameBase' },
    { hex: hslToHex(base.h + 15, base.s, base.l), nameKey: 'nameHuePlus15' },
    { hex: hslToHex(base.h + 30, base.s, base.l), nameKey: 'nameHuePlus30' }
  ];
}

function generateTriadic(hex) {
  const base = hexToHsl(hex);
  // Three colors 120 degrees apart (360 / 3), plus a light and a dark version of the base.
  return [
    { hex: hex, nameKey: 'nameBase' },
    { hex: hslToHex(base.h + 120, base.s, base.l), nameKey: 'nameTriad2' },
    { hex: hslToHex(base.h + 240, base.s, base.l), nameKey: 'nameTriad3' },
    { hex: hslToHex(base.h, base.s, base.l + 25), nameKey: 'nameLightBase' },
    { hex: hslToHex(base.h, base.s, base.l - 25), nameKey: 'nameDarkBase' }
  ];
}

function generateMonochromatic(hex) {
  const base = hexToHsl(hex);
  // Same hue and saturation. Only the lightness changes.
  return [
    { hex: hslToHex(base.h, base.s, base.l - 30), nameKey: 'nameDarkest' },
    { hex: hslToHex(base.h, base.s, base.l - 15), nameKey: 'nameDark' },
    { hex: hex, nameKey: 'nameBase' },
    { hex: hslToHex(base.h, base.s, base.l + 15), nameKey: 'nameLight' },
    { hex: hslToHex(base.h, base.s, base.l + 30), nameKey: 'nameLightest' }
  ];
}

// 6. Automatic contrast (WCAG relative luminance)

// Converts one sRGB channel (0-255) into a linear value.
// Screens use a gamma curve, so it is removed before the calculation.
// 0.04045 is the limit defined by the sRGB standard.
function getLinearChannel(value) {
  const scaled = value / 255;
  if (scaled <= 0.04045) {
    return scaled / 12.92;
  }
  return Math.pow((scaled + 0.055) / 1.055, 2.4);
}

// Relative luminance: how bright the color looks to the human eye (0 = black, 1 = white).
// Green has the biggest weight and blue the smallest.
function getRelativeLuminance(hex) {
  const rgb = hexToRgb(hex);
  return 0.2126 * getLinearChannel(rgb.r) +
         0.7152 * getLinearChannel(rgb.g) +
         0.0722 * getLinearChannel(rgb.b);
}

// Contrast ratio between two colors, from 1 (equal) to 21 (black and white).
function getContrastRatio(hexA, hexB) {
  const luminanceA = getRelativeLuminance(hexA);
  const luminanceB = getRelativeLuminance(hexB);
  const lighter = Math.max(luminanceA, luminanceB);
  const darker = Math.min(luminanceA, luminanceB);
  return (lighter + 0.05) / (darker + 0.05);
}

// Chooses white or black text, whichever has the higher contrast with the background.
function getTextColor(backgroundHex) {
  const whiteRatio = getContrastRatio('#FFFFFF', backgroundHex);
  const blackRatio = getContrastRatio('#000000', backgroundHex);
  if (whiteRatio >= blackRatio) {
    return '#FFFFFF';
  }
  return '#000000';
}

// 7. Functions that update the interface

// Shows a message in a status area. A symbol starts the message,
// so success and error are not shown by color alone.
function showMessage(element, message, type) {
  if (type === 'error') {
    element.textContent = '\u26A0 ' + message;   // warning symbol
  } else {
    element.textContent = '\u2713 ' + message;   // check mark
  }
  element.classList.toggle('is-error', type === 'error');
}

// Creates a <span> with a class and a text.
function createSpan(className, content) {
  const span = document.createElement('span');
  span.className = className;
  span.textContent = content;
  return span;
}

// Returns the role of a swatch in the preview (shown as text, not only color).
// The selected swatch is primary, the next one is secondary and the one after is accent.
function getRoleText(index) {
  // The % keeps the position between 0 and 4 when the list "wraps around"
  const position = (index - selectedIndex + palette.length) % palette.length;
  if (position === 0) {
    return currentText.rolePrimary;
  } else if (position === 1) {
    return currentText.roleSecondary;
  } else if (position === 2) {
    return currentText.roleAccent;
  }
  return currentText.roleNone;
}

// Builds one swatch (<li>) for each color of the palette.
function renderPalette() {
  paletteList.textContent = '';   // removes the old swatches

  palette.forEach(function (color, index) {
    const colorName = currentText[color.nameKey];
    const textColor = getTextColor(color.hex);
    const ratio = getContrastRatio(textColor, color.hex);

    let ratioText = ratio.toFixed(1);
    if (currentLanguage === 'pt') {
      ratioText = ratioText.replace('.', ',');   // Portuguese uses a comma
    }
    let textName = currentText.textBlack;
    if (textColor === '#FFFFFF') {
      textName = currentText.textWhite;
    }

    const item = document.createElement('li');
    item.className = 'swatch';

    // Big button: shows the color and selects it for the preview
    const selectButton = document.createElement('button');
    selectButton.type = 'button';
    selectButton.className = 'swatch-select';
    selectButton.style.backgroundColor = color.hex;
    selectButton.style.color = textColor;
    selectButton.setAttribute('aria-pressed', 'false');
    selectButton.appendChild(createSpan('swatch-label', colorName));
    selectButton.appendChild(createSpan('swatch-hex', color.hex));
    selectButton.appendChild(createSpan('swatch-contrast', textName + ', ' + ratioText + ':1'));
    selectButton.appendChild(createSpan('swatch-role', ''));   // filled by updateSelection()

    selectButton.addEventListener('click', function () {
      selectedIndex = index;
      updateSelection();
      updatePreview();
      showMessage(statusMessage,
        currentText.messageSelected + ' ' + colorName + ' (' + color.hex + ').', 'success');
    });

    // Copy button of this swatch
    const copyButton = document.createElement('button');
    copyButton.type = 'button';
    copyButton.className = 'copy-button';
    copyButton.textContent = currentText.copyHex;
    copyButton.setAttribute('aria-label', currentText.copyHexLabel + ' ' + color.hex);
    copyButton.addEventListener('click', function () {
      copyText(color.hex, statusMessage, currentText.messageCopiedHex + ' ' + color.hex);
    });

    item.appendChild(selectButton);
    item.appendChild(copyButton);
    paletteList.appendChild(item);
  });

  updateSelection();
}

// Marks the selected swatch and writes the role text of each swatch.
// The list is not rebuilt here, so the keyboard focus stays on the clicked button.
function updateSelection() {
  const swatches = paletteList.querySelectorAll('.swatch');
  swatches.forEach(function (swatch, index) {
    const isSelected = (index === selectedIndex);
    swatch.classList.toggle('is-selected', isSelected);
    swatch.querySelector('.swatch-select').setAttribute('aria-pressed', String(isSelected));
    swatch.querySelector('.swatch-role').textContent = getRoleText(index);
  });
}

// Sends the palette colors to the CSS custom properties used by the preview.
function updatePreview() {
  const total = palette.length;
  const primary = palette[selectedIndex].hex;
  const secondary = palette[(selectedIndex + 1) % total].hex;
  const accent = palette[(selectedIndex + 2) % total].hex;

  // Surface, card, text and border colors are made from the hue of the primary color.
  // They are light in the light theme and dark in the dark theme.
  const hsl = hexToHsl(primary);
  const softSaturation = Math.min(hsl.s, 40);
  let surface = '';
  let card = '';
  let ink = '';
  let border = '';

  if (isDarkTheme) {
    surface = hslToHex(hsl.h, softSaturation, 12);
    card = hslToHex(hsl.h, softSaturation, 18);
    ink = hslToHex(hsl.h, softSaturation, 92);
    border = hslToHex(hsl.h, softSaturation, 32);
  } else {
    surface = hslToHex(hsl.h, Math.min(hsl.s, 50), 96);
    card = '#FFFFFF';
    ink = hslToHex(hsl.h, softSaturation, 14);
    border = hslToHex(hsl.h, softSaturation, 85);
  }

  const rootStyle = document.documentElement.style;
  rootStyle.setProperty('--preview-primary', primary);
  rootStyle.setProperty('--preview-primary-text', getTextColor(primary));
  rootStyle.setProperty('--preview-secondary', secondary);
  rootStyle.setProperty('--preview-secondary-text', getTextColor(secondary));
  rootStyle.setProperty('--preview-accent', accent);
  rootStyle.setProperty('--preview-accent-text', getTextColor(accent));
  rootStyle.setProperty('--preview-surface', surface);
  rootStyle.setProperty('--preview-card', card);
  rootStyle.setProperty('--preview-ink', ink);
  rootStyle.setProperty('--preview-border', border);

  // If the CSS was already exported, keep the text in sync with the current palette
  if (cssOutput.value !== '') {
    cssOutput.value = buildCssText();
  }
}

// Generates the palette from the base color and the mode, then updates the screen.
function updateAll() {
  if (currentMode === 'analogous') {
    palette = generateAnalogous(baseHex);
  } else if (currentMode === 'triadic') {
    palette = generateTriadic(baseHex);
  } else if (currentMode === 'monochromatic') {
    palette = generateMonochromatic(baseHex);
  } else {
    palette = generateComplementary(baseHex);
  }

  // <input type="color"> only accepts lowercase HEX
  baseColorInput.value = baseHex.toLowerCase();
  hexTextInput.value = baseHex;
  hexError.textContent = '';
  hexTextInput.removeAttribute('aria-invalid');

  modeButtons.forEach(function (button) {
    button.setAttribute('aria-pressed', String(button.dataset.mode === currentMode));
  });
  modeDescription.textContent = currentText['modeDescription_' + currentMode];

  renderPalette();
  updatePreview();
}

// Light / dark theme: the class "dark-theme" on the body changes the CSS variables.
// The theme button text also depends on the current language.
function applyTheme() {
  document.body.classList.toggle('dark-theme', isDarkTheme);
  if (isDarkTheme) {
    themeIcon.textContent = '\u2600';   // sun
    themeButtonText.textContent = currentText.themeToLight;
  } else {
    themeIcon.textContent = '\u263E';   // moon
    themeButtonText.textContent = currentText.themeToDark;
  }
}

// Writes all the texts of the page in the current language (no page reload).
function applyLanguage() {
  document.documentElement.lang = currentText.htmlLang;

  // Texts that are already in the HTML
  const textElements = document.querySelectorAll('[data-i18n]');
  textElements.forEach(function (element) {
    element.textContent = currentText[element.dataset.i18n];
  });
  const labelElements = document.querySelectorAll('[data-i18n-label]');
  labelElements.forEach(function (element) {
    element.setAttribute('aria-label', currentText[element.dataset.i18nLabel]);
  });
  cssOutput.placeholder = currentText.cssPlaceholder;

  // The language button shows the language you can switch TO
  languageButtonText.textContent = currentText.languageButton;
  languageButtonText.setAttribute('lang', currentText.languageButtonLang);

  applyTheme();
  modeDescription.textContent = currentText['modeDescription_' + currentMode];
  renderPalette();   // swatches are created by JavaScript, so they are created again

  // Old messages are in the previous language, so they are cleared
  statusMessage.textContent = '';
  exportStatus.textContent = '';
  hexError.textContent = '';
  hexTextInput.removeAttribute('aria-invalid');
}

// Builds the CSS custom properties of the current palette.
// The exported code is always in English because it is source code.
function buildCssText() {
  const selectedHex = palette[selectedIndex].hex;
  let css = `/* Color Harmony Studio: ${currentMode} palette from ${baseHex} */\n`;
  css += ':root {\n';
  palette.forEach(function (color, index) {
    css += `  --palette-${index + 1}: ${color.hex}; /* ${translations.en[color.nameKey]} */\n`;
  });
  css += `  --color-primary: ${selectedHex};\n`;
  css += `  --color-primary-text: ${getTextColor(selectedHex)};\n`;
  css += '}';
  return css;
}

// Copies a text. navigator.clipboard returns a Promise: .then() runs if it works
// and .catch() runs if the browser refuses. In that case the fallback is used.
function copyText(textToCopy, statusElement, successMessage) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(textToCopy)
      .then(function () {
        showMessage(statusElement, successMessage, 'success');
      })
      .catch(function () {
        copyWithFallback(textToCopy, statusElement, successMessage);
      });
  } else {
    copyWithFallback(textToCopy, statusElement, successMessage);
  }
}

// Older way to copy: select the text of a temporary textarea and use execCommand.
function copyWithFallback(textToCopy, statusElement, successMessage) {
  const previousFocus = document.activeElement;
  const helper = document.createElement('textarea');
  helper.value = textToCopy;
  helper.style.position = 'fixed';
  helper.style.opacity = '0';
  document.body.appendChild(helper);
  helper.select();

  let worked = false;
  try {
    worked = document.execCommand('copy');
  } catch (error) {
    worked = false;   // the application keeps working even if copying fails
  }

  document.body.removeChild(helper);
  previousFocus.focus();   // gives the keyboard focus back to the button

  if (worked) {
    showMessage(statusElement, successMessage, 'success');
  } else {
    showMessage(statusElement, currentText.messageCopyFailed, 'error');
    if (statusElement === exportStatus) {
      cssOutput.focus();
      cssOutput.select();   // the user can press Ctrl+C
    }
  }
}

// 8. Event listeners

// Color picker: "input" updates the palette while the user chooses the color.
baseColorInput.addEventListener('input', function () {
  baseHex = baseColorInput.value.toUpperCase();
  updateAll();
});

// "change" happens when the user finishes choosing, so the message is shown only once.
baseColorInput.addEventListener('change', function () {
  showMessage(statusMessage, currentText.messageBaseChanged + ' ' + baseHex + '.', 'success');
});

// HEX form: the typed text is validated before it is used.
colorForm.addEventListener('submit', function (event) {
  event.preventDefault();
  const validHex = normalizeHex(hexTextInput.value);

  if (validHex === null) {
    showMessage(hexError, currentText.errorInvalidHex, 'error');
    hexTextInput.setAttribute('aria-invalid', 'true');
    hexTextInput.focus();
    return;
  }

  baseHex = validHex;
  updateAll();
  showMessage(statusMessage, currentText.messageBaseChanged + ' ' + baseHex + '.', 'success');
});

// Harmony mode buttons
modeButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    currentMode = button.dataset.mode;
    updateAll();
    showMessage(statusMessage, currentText.messageMode + ' ' + currentText['mode_' + currentMode] + '.', 'success');
  });
});

// Random color button
randomButton.addEventListener('click', function () {
  const hue = Math.floor(Math.random() * 360);
  const saturation = 55 + Math.floor(Math.random() * 35);   // 55 to 89
  const lightness = 40 + Math.floor(Math.random() * 20);    // 40 to 59
  baseHex = hslToHex(hue, saturation, lightness);
  updateAll();
  showMessage(statusMessage, currentText.messageRandom + ' ' + baseHex + '.', 'success');
});

// Export CSS button
exportButton.addEventListener('click', function () {
  cssOutput.value = buildCssText();
  showMessage(exportStatus, currentText.messageExported, 'success');
});

// Copy CSS button
copyCssButton.addEventListener('click', function () {
  if (cssOutput.value === '') {
    showMessage(exportStatus, currentText.messageNothingToCopy, 'error');
  } else {
    copyText(cssOutput.value, exportStatus, currentText.messageCopiedCss);
  }
});

// Language button: the palette, mode and theme are kept. Only the texts change.
languageButton.addEventListener('click', function () {
  if (currentLanguage === 'en') {
    currentLanguage = 'pt';
  } else {
    currentLanguage = 'en';
  }
  currentText = translations[currentLanguage];
  applyLanguage();
  showMessage(statusMessage, currentText.messageLanguage, 'success');
});

// Theme button
themeButton.addEventListener('click', function () {
  isDarkTheme = !isDarkTheme;
  applyTheme();
  updatePreview();   // the preview uses different surface colors in each theme

  // The theme is remembered. try/catch is needed because some browsers block localStorage.
  try {
    if (isDarkTheme) {
      localStorage.setItem('colorHarmonyTheme', 'dark');
    } else {
      localStorage.setItem('colorHarmonyTheme', 'light');
    }
  } catch (error) {
    // Storage is blocked: the theme just will not be remembered.
  }

  if (isDarkTheme) {
    showMessage(statusMessage, currentText.messageThemeDark, 'success');
  } else {
    showMessage(statusMessage, currentText.messageThemeLight, 'success');
  }
});

// 9. Start the application
// The language always starts in English. Only the theme can be remembered.
try {
  if (localStorage.getItem('colorHarmonyTheme') === 'dark') {
    isDarkTheme = true;
  }
} catch (error) {
  // Storage is blocked: keep the light theme.
}

updateAll();
applyLanguage();
