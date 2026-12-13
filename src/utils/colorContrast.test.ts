import test from 'node:test';
import assert from 'node:assert/strict';
import {
  contrastRatio,
  formatRgbTriplet,
  getInkRecommendation,
  parseHexColor,
} from './colorContrast';
import {
  BRAND_IDENTITY,
  BUSINESS_CARDS,
  CAPSULE_INSERTS,
  COLOR_PALETTE,
  EDITORIAL_POSTCARDS,
  MATERIAL_CALLOUTS,
  TYPE_PAIRING_GUIDELINES,
} from '../data/brandSystem';

test('parseHexColor parses brand palette hex codes accurately', () => {
  assert.deepEqual(parseHexColor('#F6F3EB'), { r: 246, g: 243, b: 235 });
  assert.deepEqual(parseHexColor('#3D342E'), { r: 61, g: 52, b: 46 });
  assert.throws(() => parseHexColor('#123'), /Invalid 6-digit hex color/);
});

test('Deep Umber on Warm Ecru meets WCAG AAA contrast', () => {
  const ratio = contrastRatio('#F6F3EB', '#3D342E');
  assert.ok(ratio > 10, `Expected contrast > 10, got ${ratio}`);
});

test('getInkRecommendation picks high-contrast ink for every capsule swatch', () => {
  for (const swatch of COLOR_PALETTE) {
    const rec = getInkRecommendation(swatch.hex);
    assert.ok(
      rec.ratio >= 3.3,
      `Expected readable contrast for ${swatch.name}, got ${rec.ratio}`
    );
  }
  assert.equal(getInkRecommendation('#3D342E').inkHex, '#FAF9F6');
  assert.equal(getInkRecommendation('#F6F3EB').inkHex, '#3D342E');
});

test('formatRgbTriplet formats clean architectural RGB strings', () => {
  assert.equal(formatRgbTriplet('#C48F75'), '196 · 143 · 117');
});

test('brandSystem exports all 6 exact swatches and 4 material callouts', () => {
  assert.equal(BRAND_IDENTITY.brandName, 'STUDIO NÉO');
  assert.equal(BRAND_IDENTITY.subtitle, 'ATELIER DE PAPIER • COLLECTION 01');
  assert.equal(COLOR_PALETTE.length, 6);
  assert.deepEqual(
    COLOR_PALETTE.map((c) => c.hex),
    ['#F6F3EB', '#E7E0D3', '#C48F75', '#8A8574', '#3D342E', '#FAF9F6']
  );
  assert.equal(TYPE_PAIRING_GUIDELINES.length, 3);
  assert.equal(MATERIAL_CALLOUTS.length, 4);
});

test('editorial postcards export exact required copy and 4x6 geometry', () => {
  assert.equal(EDITORIAL_POSTCARDS.left.brandHeader, 'STUDIO NÉO');
  assert.equal(EDITORIAL_POSTCARDS.left.title, 'THE ART OF SLOW LIVING');
  assert.equal(
    EDITORIAL_POSTCARDS.left.captionItalic,
    '01 / OBSERVATIONS ON LIGHT & STILLNESS'
  );
  assert.equal(
    EDITORIAL_POSTCARDS.left.footerSans,
    'COLLECTION DE PAPIER — N° 01'
  );
  assert.equal(EDITORIAL_POSTCARDS.right.title, 'NOTES ON BEING');
  assert.equal(
    EDITORIAL_POSTCARDS.right.headlineUpper,
    'TO NOTICE THE QUIET HOURS'
  );
  assert.deepEqual(EDITORIAL_POSTCARDS.right.stanzaLines, [
    'The subtle warmth of morning light',
    'shifting across linen, paper, and stone.',
  ]);
  assert.equal(
    EDITORIAL_POSTCARDS.right.footerSans,
    'STUDIO NÉO • ATELIER DE PAPIER • EDITORIAL POSTCARD 02'
  );
});

test('business cards export exact front/back copy and readable Sandstone contrast', () => {
  assert.equal(BUSINESS_CARDS.front.brandName, 'STUDIO NÉO');
  assert.equal(BUSINESS_CARDS.front.subtitle, 'ATELIER DE PAPIER');
  assert.equal(
    BUSINESS_CARDS.front.cornerCaption,
    'COLLECTION 01 — OBJECTS & PRINT'
  );
  assert.equal(BUSINESS_CARDS.back.paperHex, '#E7E0D3');
  assert.equal(BUSINESS_CARDS.back.brandName, 'STUDIO NÉO');
  assert.equal(BUSINESS_CARDS.back.subheader, 'DESIGN & CURATION');
  assert.equal(
    BUSINESS_CARDS.back.personLine,
    'CLARA VANCE / CREATIVE DIRECTOR'
  );
  assert.deepEqual(BUSINESS_CARDS.back.contactLines, [
    'INFO@STUDIONEO.COM',
    'WWW.STUDIONEO.COM',
    '+33 (0)1 42 77 88 00',
    'PARIS — TOKYO',
  ]);
  assert.equal(BUSINESS_CARDS.back.gridCoordinate, 'EDITION 01 / 2026');
  assert.ok(contrastRatio('#E7E0D3', '#5E564C') >= 4.5);
});

test('capsule inserts pieces 5 and 6 export exact copy and colors', () => {
  assert.equal(CAPSULE_INSERTS.thankYou.brandHeader, 'STUDIO NÉO');
  assert.equal(
    CAPSULE_INSERTS.thankYou.subLine,
    'THANK YOU FOR SEEKING THE QUIET THINGS'
  );
  assert.equal(
    CAPSULE_INSERTS.thankYou.footerLine,
    'HANDCRAFTED IN LIMITED EDITIONS • N° ___ OF 250 • PARIS — TOKYO'
  );
  assert.equal(CAPSULE_INSERTS.thankYou.paperHex, '#F6F3EB');
  assert.equal(
    CAPSULE_INSERTS.careInsert.header,
    'ATELIER DE PAPIER / CARE & PROVENANCE'
  );
  assert.equal(CAPSULE_INSERTS.careInsert.points.length, 3);
  assert.equal(CAPSULE_INSERTS.careInsert.paperHex, '#C48F75');
  assert.equal(CAPSULE_INSERTS.careInsert.inkHex, '#3D342E');
});
