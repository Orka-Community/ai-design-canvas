import { v4 as uuidv4 } from 'uuid';
import type { DesignElement, BrandProfile, DesignType } from '../interfaces/design.interface.js';

export function extractMainTopic(prompt: string): string {
  const words = prompt.toLowerCase().split(' ');
  const stopWords = ['a', 'an', 'the', 'for', 'to', 'of', 'and', 'in', 'on', 'with', 'create', 'design', 'make'];
  const meaningful = words.filter(w => !stopWords.includes(w) && w.length > 2);
  return meaningful.slice(0, 3).join(' ');
}

export function suggestElements(designType: DesignType): string[] {
  const elementMap: Record<DesignType, string[]> = {
    'slides': ['title', 'subtitle', 'bullet-points', 'image', 'chart'],
    'social': ['headline', 'image', 'cta-button', 'brand-logo'],
    'document': ['header', 'paragraphs', 'sections', 'footer'],
    'diagram': ['nodes', 'connectors', 'labels', 'legend'],
    'ui-design': ['navbar', 'hero', 'cards', 'buttons', 'footer'],
    'research': ['title', 'data-table', 'charts', 'insights'],
    'other': ['title', 'content', 'image', 'cta'],
  };
  return elementMap[designType] || elementMap['other'];
}

export function detectColorMood(prompt: string): string {
  const moodKeywords: Record<string, string[]> = {
    'vibrant': ['exciting', 'bold', 'energetic', 'dynamic', 'fun'],
    'professional': ['business', 'corporate', 'enterprise', 'formal'],
    'minimal': ['clean', 'simple', 'minimal', 'modern'],
    'warm': ['friendly', 'welcoming', 'cozy', 'comfortable'],
    'cool': ['tech', 'digital', 'innovative', 'futuristic'],
  };

  const lowerPrompt = prompt.toLowerCase();
  for (const [mood, keywords] of Object.entries(moodKeywords)) {
    if (keywords.some(k => lowerPrompt.includes(k))) {
      return mood;
    }
  }
  return 'professional';
}

export function suggestLayout(designType: DesignType): string {
  const layoutMap: Record<DesignType, string> = {
    'slides': 'centered-hero',
    'social': 'single-focus',
    'document': 'multi-column',
    'diagram': 'flow-based',
    'ui-design': 'grid-sections',
    'research': 'data-driven',
    'other': 'flexible',
  };
  return layoutMap[designType] || 'flexible';
}

export function extractSections(prompt: string): string[] {
  const sections = ['header'];
  if (prompt.includes('feature') || prompt.includes('benefit')) sections.push('features');
  if (prompt.includes('price') || prompt.includes('plan')) sections.push('pricing');
  if (prompt.includes('team') || prompt.includes('about')) sections.push('about');
  if (prompt.includes('contact') || prompt.includes('cta')) sections.push('cta');
  sections.push('footer');
  return sections;
}

export function getDefaultBrand(): BrandProfile {
  return {
    id: 'default',
    name: 'Default Brand',
    colors: {
      primary: '#6366f1',
      secondary: '#8b5cf6',
      accent: '#ec4899',
      background: '#ffffff',
      text: '#1f2937',
    },
    typography: {
      headingFont: 'Inter',
      bodyFont: 'Inter',
    },
    style: 'modern',
  };
}

export function getColorHex(colorName: string): string {
  const colorMap: Record<string, string> = {
    'purple': '#8b5cf6',
    'indigo': '#6366f1',
    'blue': '#3b82f6',
    'cyan': '#06b6d4',
    'green': '#10b981',
    'yellow': '#f59e0b',
    'orange': '#f97316',
    'red': '#ef4444',
    'pink': '#ec4899',
    'gray': '#6b7280',
    'black': '#1f2937',
    'white': '#ffffff',
  };
  return colorMap[colorName.toLowerCase()] || colorName;
}

export function generateLayoutElements(
  designType: DesignType,
  sections: string[],
  brand: BrandProfile
): DesignElement[] {
  // Route to specialized layout generators
  switch (designType) {
    case 'ui-design':
      return generateDashboardLayout(brand);
    case 'slides':
      return generateSlidesLayout(brand);
    case 'social':
      return generateSocialLayout(brand);
    case 'document':
      return generateDocumentLayout(brand);
    default:
      return generateDefaultLayout(brand, sections);
  }
}

function generateDashboardLayout(brand: BrandProfile): DesignElement[] {
  const elements: DesignElement[] = [];

  // Top navigation bar
  elements.push({
    id: uuidv4(),
    type: 'shape',
    x: 0,
    y: 0,
    width: 800,
    height: 60,
    style: {
      backgroundColor: '#ffffff',
      borderRadius: 0,
    },
  });

  // Logo/Title
  elements.push({
    id: uuidv4(),
    type: 'text',
    x: 24,
    y: 18,
    width: 200,
    height: 24,
    content: 'Dashboard',
    style: {
      fontSize: 20,
      fontFamily: brand.typography.headingFont,
      fontWeight: 'bold',
      color: brand.colors.text,
    },
  });

  // Sidebar
  elements.push({
    id: uuidv4(),
    type: 'shape',
    x: 0,
    y: 60,
    width: 240,
    height: 540,
    style: {
      backgroundColor: '#f8fafc',
      borderRadius: 0,
    },
  });

  // Sidebar menu items
  const menuItems = ['Overview', 'Analytics', 'Reports', 'Settings'];
  menuItems.forEach((item, i) => {
    elements.push({
      id: uuidv4(),
      type: 'container',
      x: 16,
      y: 80 + (i * 48),
      width: 208,
      height: 40,
      content: item,
      style: {
        backgroundColor: i === 0 ? brand.colors.primary : 'transparent',
        color: i === 0 ? '#ffffff' : brand.colors.text,
        borderRadius: 8,
        fontSize: 14,
        fontWeight: i === 0 ? 'bold' : 'normal',
        padding: 12,
      },
    });
  });

  // Main content area - Stats cards
  const stats = [
    { label: 'Total Users', value: '2,543' },
    { label: 'Revenue', value: '$45.2K' },
    { label: 'Growth', value: '+12.5%' },
  ];

  stats.forEach((stat, i) => {
    // Card background
    elements.push({
      id: uuidv4(),
      type: 'shape',
      x: 264 + (i * 172),
      y: 80,
      width: 160,
      height: 100,
      style: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        opacity: 1,
      },
    });

    // Stat value
    elements.push({
      id: uuidv4(),
      type: 'text',
      x: 280 + (i * 172),
      y: 95,
      width: 128,
      height: 32,
      content: stat.value,
      style: {
        fontSize: 28,
        fontFamily: brand.typography.headingFont,
        fontWeight: 'bold',
        color: brand.colors.primary,
      },
    });

    // Stat label
    elements.push({
      id: uuidv4(),
      type: 'text',
      x: 280 + (i * 172),
      y: 135,
      width: 128,
      height: 20,
      content: stat.label,
      style: {
        fontSize: 12,
        fontFamily: brand.typography.bodyFont,
        color: brand.colors.text,
        opacity: 0.6,
      },
    });
  });

  // Chart area
  elements.push({
    id: uuidv4(),
    type: 'shape',
    x: 264,
    y: 200,
    width: 520,
    height: 280,
    style: {
      backgroundColor: '#ffffff',
      borderRadius: 12,
    },
  });

  // Chart title
  elements.push({
    id: uuidv4(),
    type: 'text',
    x: 280,
    y: 216,
    width: 200,
    height: 24,
    content: 'Activity Overview',
    style: {
      fontSize: 16,
      fontFamily: brand.typography.headingFont,
      fontWeight: 'bold',
      color: brand.colors.text,
    },
  });

  // Simulated chart bars
  const barHeights = [80, 120, 90, 150, 110, 140];
  barHeights.forEach((height, i) => {
    elements.push({
      id: uuidv4(),
      type: 'shape',
      x: 290 + (i * 80),
      y: 460 - height,
      width: 50,
      height: height,
      style: {
        backgroundColor: brand.colors.primary,
        borderRadius: 4,
        opacity: 0.8,
      },
    });
  });

  // Recent activity section
  elements.push({
    id: uuidv4(),
    type: 'shape',
    x: 264,
    y: 500,
    width: 520,
    height: 80,
    style: {
      backgroundColor: '#ffffff',
      borderRadius: 12,
    },
  });

  elements.push({
    id: uuidv4(),
    type: 'text',
    x: 280,
    y: 516,
    width: 200,
    height: 20,
    content: 'Recent Activity',
    style: {
      fontSize: 14,
      fontFamily: brand.typography.headingFont,
      fontWeight: 'bold',
      color: brand.colors.text,
    },
  });

  return elements;
}

function generateSlidesLayout(brand: BrandProfile): DesignElement[] {
  const elements: DesignElement[] = [];

  // Background gradient
  elements.push({
    id: uuidv4(),
    type: 'shape',
    x: 0,
    y: 0,
    width: 800,
    height: 600,
    style: {
      backgroundColor: brand.colors.background,
      borderRadius: 0,
    },
  });

  // Accent shape - top right
  elements.push({
    id: uuidv4(),
    type: 'shape',
    x: 600,
    y: -50,
    width: 300,
    height: 300,
    style: {
      backgroundColor: brand.colors.primary,
      borderRadius: 150,
      opacity: 0.1,
    },
  });

  // Main title
  elements.push({
    id: uuidv4(),
    type: 'text',
    x: 80,
    y: 180,
    width: 640,
    height: 100,
    content: 'Your Presentation Title',
    style: {
      fontSize: 56,
      fontFamily: brand.typography.headingFont,
      fontWeight: 'bold',
      color: brand.colors.text,
    },
  });

  // Subtitle
  elements.push({
    id: uuidv4(),
    type: 'text',
    x: 80,
    y: 300,
    width: 600,
    height: 60,
    content: 'A compelling subtitle that captures attention',
    style: {
      fontSize: 24,
      fontFamily: brand.typography.bodyFont,
      color: brand.colors.text,
      opacity: 0.7,
    },
  });

  // Decorative line
  elements.push({
    id: uuidv4(),
    type: 'shape',
    x: 80,
    y: 380,
    width: 120,
    height: 4,
    style: {
      backgroundColor: brand.colors.primary,
      borderRadius: 2,
    },
  });

  // Footer info
  elements.push({
    id: uuidv4(),
    type: 'text',
    x: 80,
    y: 520,
    width: 300,
    height: 24,
    content: 'Presented by Your Company',
    style: {
      fontSize: 14,
      fontFamily: brand.typography.bodyFont,
      color: brand.colors.text,
      opacity: 0.5,
    },
  });

  return elements;
}

function generateSocialLayout(brand: BrandProfile): DesignElement[] {
  const elements: DesignElement[] = [];

  // Background
  elements.push({
    id: uuidv4(),
    type: 'shape',
    x: 0,
    y: 0,
    width: 800,
    height: 600,
    style: {
      backgroundColor: brand.colors.primary,
      borderRadius: 0,
    },
  });

  // Content card
  elements.push({
    id: uuidv4(),
    type: 'shape',
    x: 100,
    y: 100,
    width: 600,
    height: 400,
    style: {
      backgroundColor: '#ffffff',
      borderRadius: 24,
    },
  });

  // Main headline
  elements.push({
    id: uuidv4(),
    type: 'text',
    x: 140,
    y: 180,
    width: 520,
    height: 120,
    content: 'Eye-Catching Social Post',
    style: {
      fontSize: 48,
      fontFamily: brand.typography.headingFont,
      fontWeight: 'bold',
      color: brand.colors.text,
    },
  });

  // Description
  elements.push({
    id: uuidv4(),
    type: 'text',
    x: 140,
    y: 320,
    width: 520,
    height: 60,
    content: 'Engage your audience with compelling content',
    style: {
      fontSize: 20,
      fontFamily: brand.typography.bodyFont,
      color: brand.colors.text,
      opacity: 0.7,
    },
  });

  // CTA Button
  elements.push({
    id: uuidv4(),
    type: 'container',
    x: 140,
    y: 410,
    width: 180,
    height: 50,
    content: 'Learn More',
    style: {
      backgroundColor: brand.colors.primary,
      color: '#ffffff',
      borderRadius: 25,
      fontSize: 16,
      fontWeight: 'bold',
      padding: 16,
    },
  });

  return elements;
}

function generateDocumentLayout(brand: BrandProfile): DesignElement[] {
  const elements: DesignElement[] = [];

  // Header
  elements.push({
    id: uuidv4(),
    type: 'text',
    x: 60,
    y: 60,
    width: 680,
    height: 60,
    content: 'Professional Document',
    style: {
      fontSize: 36,
      fontFamily: brand.typography.headingFont,
      fontWeight: 'bold',
      color: brand.colors.text,
    },
  });

  // Subtitle
  elements.push({
    id: uuidv4(),
    type: 'text',
    x: 60,
    y: 130,
    width: 680,
    height: 30,
    content: 'A comprehensive overview',
    style: {
      fontSize: 18,
      fontFamily: brand.typography.bodyFont,
      color: brand.colors.text,
      opacity: 0.6,
    },
  });

  // Divider
  elements.push({
    id: uuidv4(),
    type: 'shape',
    x: 60,
    y: 180,
    width: 680,
    height: 2,
    style: {
      backgroundColor: brand.colors.primary,
      borderRadius: 1,
      opacity: 0.3,
    },
  });

  // Content sections
  const sections = ['Introduction', 'Key Points', 'Conclusion'];
  sections.forEach((section, i) => {
    elements.push({
      id: uuidv4(),
      type: 'text',
      x: 60,
      y: 220 + (i * 100),
      width: 680,
      height: 30,
      content: section,
      style: {
        fontSize: 20,
        fontFamily: brand.typography.headingFont,
        fontWeight: 'bold',
        color: brand.colors.text,
      },
    });

    elements.push({
      id: uuidv4(),
      type: 'text',
      x: 60,
      y: 255 + (i * 100),
      width: 680,
      height: 50,
      content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      style: {
        fontSize: 14,
        fontFamily: brand.typography.bodyFont,
        color: brand.colors.text,
        opacity: 0.8,
      },
    });
  });

  return elements;
}

function generateDefaultLayout(brand: BrandProfile, sections: string[]): DesignElement[] {
  const elements: DesignElement[] = [];
  let yOffset = 40;

  elements.push({
    id: uuidv4(),
    type: 'text',
    x: 40,
    y: yOffset,
    width: 720,
    height: 80,
    content: 'Your Headline Here',
    style: {
      fontSize: 48,
      fontFamily: brand.typography.headingFont,
      fontWeight: 'bold',
      color: brand.colors.text,
    },
  });
  yOffset += 100;

  elements.push({
    id: uuidv4(),
    type: 'text',
    x: 40,
    y: yOffset,
    width: 720,
    height: 40,
    content: 'A compelling subtitle that explains your value proposition',
    style: {
      fontSize: 20,
      fontFamily: brand.typography.bodyFont,
      color: brand.colors.text,
      opacity: 0.7,
    },
  });

  return elements;
}

export function applyBrandToElement(element: DesignElement, brand: BrandProfile): DesignElement {
  const styled = { ...element, style: { ...element.style } };

  if (element.type === 'text') {
    styled.style.fontFamily = element.style.fontSize && element.style.fontSize > 24
      ? brand.typography.headingFont
      : brand.typography.bodyFont;
    styled.style.color = brand.colors.text;
  }

  if (element.type === 'container' && element.content) {
    styled.style.backgroundColor = brand.colors.primary;
    styled.style.color = '#ffffff';
  }

  if (element.type === 'shape') {
    styled.style.backgroundColor = brand.colors.secondary;
  }

  return styled;
}

export function analyzeAndSuggest(elements: DesignElement[], designType: DesignType) {
  const suggestions = [];

  const hasHeading = elements.some(el => el.type === 'text' && el.style.fontSize && el.style.fontSize > 30);
  if (!hasHeading) {
    suggestions.push({
      id: uuidv4(),
      type: 'typography',
      description: 'Add a prominent heading to establish visual hierarchy',
      priority: 'high',
    });
  }

  const hasCTA = elements.some(el => el.type === 'container');
  if (!hasCTA && ['social', 'slides', 'ui-design'].includes(designType)) {
    suggestions.push({
      id: uuidv4(),
      type: 'content',
      description: 'Add a call-to-action button to drive engagement',
      priority: 'high',
    });
  }

  const colors = new Set(elements.map(el => el.style.backgroundColor).filter(Boolean));
  if (colors.size > 4) {
    suggestions.push({
      id: uuidv4(),
      type: 'color',
      description: 'Consider reducing the color palette for better visual cohesion',
      priority: 'medium',
    });
  }

  return suggestions;
}

export function generateTextContent(elementType: string, context: string, tone: string): string {
  const templates: Record<string, Record<string, string>> = {
    heading: {
      professional: `Transform Your ${context}`,
      casual: `Let's Talk About ${context}`,
      bold: `The Future of ${context} is Here`,
      minimal: context,
    },
    subheading: {
      professional: `Discover how our solution can help you achieve better results`,
      casual: `Here's what you need to know`,
      bold: `Don't miss out on this opportunity`,
      minimal: `Simple. Effective. Powerful.`,
    },
    body: {
      professional: `Our comprehensive approach to ${context} ensures optimal outcomes for your organization.`,
      casual: `We've made ${context} easier than ever before.`,
      bold: `Revolutionary ${context} that changes everything you know.`,
      minimal: `${context}. Simplified.`,
    },
    cta: {
      professional: 'Get Started Today',
      casual: 'Try It Free',
      bold: 'Join the Revolution',
      minimal: 'Start',
    },
  };

  return templates[elementType]?.[tone] || templates[elementType]?.['professional'] || context;
}

export function parseJsonSafe<T>(input: unknown, fallback: T): T {
  if (typeof input === 'object' && input !== null) {
    return input as T;
  }
  if (typeof input === 'string') {
    try {
      return JSON.parse(input) as T;
    } catch {
      return fallback;
    }
  }
  return fallback;
}
