export interface RgbColor {
  r: number;
  g: number;
  b: number;
}

export function parseHexColor(hex: string): RgbColor {
  const normalized = hex.trim().replace(/^#/, '');
  if (!/^[0-9a-fA-F]{6}$/.test(normalized)) {
    throw new Error(`Invalid 6-digit hex color: ${hex}`);
  }
  return {
    r: parseInt(normalized.slice(0, 2), 16),
    g: parseInt(normalized.slice(2, 4), 16),
    b: parseInt(normalized.slice(4, 6), 16),
  };
}

export function relativeLuminance(hex: string): number {
  const { r, g, b } = parseHexColor(hex);
  const toLinear = (channel: number): number => {
    const srgb = channel / 255;
    return srgb <= 0.03928 ? srgb / 12.92 : Math.pow((srgb + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

export function contrastRatio(hexA: string, hexB: string): number {
  const lumA = relativeLuminance(hexA);
  const lumB = relativeLuminance(hexB);
  const lighter = Math.max(lumA, lumB);
  const darker = Math.min(lumA, lumB);
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
}

export function getInkRecommendation(backgroundHex: string): {
  inkName: 'Deep Umber' | 'Off-White';
  inkHex: '#3D342E' | '#FAF9F6';
  ratio: number;
} {
  const umberRatio = contrastRatio(backgroundHex, '#3D342E');
  const offWhiteRatio = contrastRatio(backgroundHex, '#FAF9F6');
  if (umberRatio >= offWhiteRatio) {
    return { inkName: 'Deep Umber', inkHex: '#3D342E', ratio: umberRatio };
  }
  return { inkName: 'Off-White', inkHex: '#FAF9F6', ratio: offWhiteRatio };
}

export function formatRgbTriplet(hex: string): string {
  const { r, g, b } = parseHexColor(hex);
  return `${r} · ${g} · ${b}`;
}
