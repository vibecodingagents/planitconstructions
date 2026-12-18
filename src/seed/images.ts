import { readFile } from 'fs/promises'
import path from 'path'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

/**
 * Generates original abstract placeholder artwork (no third-party photos), so the seeded
 * site has realistic image sizes and aspect ratios. Replace with real project photos.
 */

const palettes = [
  { sky: ['#f2f2f0', '#d6d6d3'], walls: ['#ffffff', '#e4e4e1', '#1a1a1a'], ground: '#6d7563', accent: '#bdbdb8' },
  { sky: ['#e8ebee', '#b9c0c6'], walls: ['#fafafa', '#d9d9d6', '#2b2b2b'], ground: '#5f6a58', accent: '#a9a9a4' },
  { sky: ['#efefec', '#c9c9c4'], walls: ['#ffffff', '#ececea', '#3a3a3a'], ground: '#727a66', accent: '#d0d0cb' },
  { sky: ['#e4e4e2', '#a9a9a6'], walls: ['#f7f7f5', '#d2d2ce', '#111111'], ground: '#59624f', accent: '#bfbfba' },
]

/** Small deterministic PRNG so the seed produces the same images every run. */
const rng = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647
  return (seed - 1) / 2147483646
}

const windows = (x: number, y: number, w: number, h: number, cols: number, rows: number, fill: string) => {
  const gw = w / cols
  const gh = h / rows
  let out = ''
  for (let c = 0; c < cols; c++)
    for (let r = 0; r < rows; r++)
      out += `<rect x="${x + c * gw + gw * 0.18}" y="${y + r * gh + gh * 0.2}" width="${gw * 0.64}" height="${gh * 0.55}" fill="${fill}" opacity="0.85"/>`
  return out
}

const exterior = (seed: number, W: number, H: number): string => {
  const rand = rng(seed + 11)
  const p = palettes[seed % palettes.length]
  const groundY = H * (0.74 + rand() * 0.06)
  const bx = W * (0.14 + rand() * 0.14)
  const bw = W * (0.5 + rand() * 0.16)
  const lowerH = H * (0.24 + rand() * 0.06)
  const upperH = H * (0.18 + rand() * 0.06)
  const upperX = bx + bw * (0.12 + rand() * 0.2)
  const upperW = bw * (0.55 + rand() * 0.2)
  const trees = Array.from({ length: 4 }, (_, i) => {
    const tx = i < 2 ? W * (0.03 + rand() * 0.08) + i * 60 : W * (0.82 + rand() * 0.12)
    const r = H * (0.05 + rand() * 0.04)
    return `<circle cx="${tx}" cy="${groundY - r * 1.2}" r="${r}" fill="${p.ground}" opacity="0.9"/><rect x="${tx - 4}" y="${groundY - r * 0.4}" width="8" height="${r * 0.5}" fill="#4a4036"/>`
  }).join('')

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.sky[0]}"/><stop offset="1" stop-color="${p.sky[1]}"/></linearGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#s)"/>
  <circle cx="${W * (0.7 + rand() * 0.2)}" cy="${H * 0.22}" r="${H * 0.08}" fill="${p.accent}" opacity="0.55"/>
  <rect x="0" y="${groundY}" width="${W}" height="${H - groundY}" fill="${p.ground}"/>
  <rect x="0" y="${groundY}" width="${W}" height="${H * 0.025}" fill="#000" opacity="0.08"/>
  <rect x="${bx}" y="${groundY - lowerH}" width="${bw}" height="${lowerH}" fill="${p.walls[0]}"/>
  <rect x="${bx + bw * 0.62}" y="${groundY - lowerH}" width="${bw * 0.38}" height="${lowerH}" fill="${p.walls[1]}"/>
  ${windows(bx + bw * 0.05, groundY - lowerH * 0.92, bw * 0.5, lowerH * 0.8, 3, 1, p.walls[2])}
  <rect x="${upperX}" y="${groundY - lowerH - upperH}" width="${upperW}" height="${upperH}" fill="${p.walls[1]}"/>
  ${windows(upperX + upperW * 0.05, groundY - lowerH - upperH * 0.9, upperW * 0.9, upperH * 0.75, 4, 1, p.walls[2])}
  <rect x="${upperX - bw * 0.06}" y="${groundY - lowerH - upperH - H * 0.02}" width="${upperW + bw * 0.12}" height="${H * 0.02}" fill="${p.walls[2]}"/>
  <rect x="${bx - bw * 0.04}" y="${groundY - lowerH - H * 0.015}" width="${bw * 1.08}" height="${H * 0.015}" fill="${p.walls[2]}"/>
  ${trees}
</svg>`
}

const interior = (seed: number, W: number, H: number): string => {
  const rand = rng(seed + 29)
  const p = palettes[seed % palettes.length]
  const floorY = H * 0.72
  const sofaX = W * (0.18 + rand() * 0.12)
  const sofaW = W * 0.42
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${floorY}" fill="${p.walls[0]}"/>
  <rect x="${W * 0.62}" y="0" width="${W * 0.38}" height="${floorY}" fill="${p.walls[1]}"/>
  <rect x="${W * 0.66}" y="${H * 0.12}" width="${W * 0.26}" height="${H * 0.46}" fill="${p.sky[0]}"/>
  <rect x="${W * 0.66}" y="${H * 0.12}" width="${W * 0.26}" height="${H * 0.46}" fill="none" stroke="${p.walls[2]}" stroke-width="10"/>
  <line x1="${W * 0.79}" y1="${H * 0.12}" x2="${W * 0.79}" y2="${H * 0.58}" stroke="${p.walls[2]}" stroke-width="6"/>
  <rect x="0" y="${floorY}" width="${W}" height="${H - floorY}" fill="${p.sky[1]}"/>
  <rect x="${sofaX - W * 0.05}" y="${floorY + H * 0.06}" width="${sofaW + W * 0.1}" height="${H * 0.1}" rx="20" fill="${p.accent}" opacity="0.5"/>
  <rect x="${sofaX}" y="${floorY - H * 0.2}" width="${sofaW}" height="${H * 0.12}" rx="18" fill="${p.walls[2]}"/>
  <rect x="${sofaX - 20}" y="${floorY - H * 0.1}" width="${sofaW + 40}" height="${H * 0.1}" rx="18" fill="${p.walls[2]}" opacity="0.9"/>
  <rect x="${sofaX + sofaW * 0.1}" y="${floorY - H * 0.36}" width="${sofaW * 0.8}" height="${H * 0.12}" fill="${p.accent}" opacity="0.7"/>
  <line x1="${W * 0.1}" y1="${floorY}" x2="${W * 0.1}" y2="${H * 0.3}" stroke="${p.walls[2]}" stroke-width="5"/>
  <path d="M ${W * 0.07} ${H * 0.3} L ${W * 0.13} ${H * 0.3} L ${W * 0.12} ${H * 0.22} L ${W * 0.08} ${H * 0.22} Z" fill="${p.accent}"/>
  <circle cx="${W * 0.56}" cy="${floorY - H * 0.06}" r="${H * 0.06}" fill="${p.ground}"/>
</svg>`
}

const label = (W: number, H: number) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><text x="${W - 24}" y="${H - 24}" text-anchor="end" font-family="Arial, sans-serif" font-size="${Math.round(H / 45)}" fill="#000" opacity="0.35">Placeholder image</text></svg>`

export type PlaceholderKind = 'exterior' | 'interior'

/** Returns a JPEG buffer of an original placeholder illustration. */
export const placeholderImage = async (kind: PlaceholderKind, seed: number, W = 1920, H = 1280): Promise<Buffer> => {
  const svg = kind === 'interior' ? interior(seed, W, H) : exterior(seed, W, H)
  return sharp(Buffer.from(svg))
    .composite([{ input: Buffer.from(label(W, H)) }])
    .jpeg({ quality: 82, mozjpeg: true })
    .toBuffer()
}

const LOGO_PATH = path.resolve(path.dirname(fileURLToPath(import.meta.url)), 'assets/planit-logo.jpg')

/**
 * The client's logo, cropped to its artwork with a small margin. Pixels and colours are
 * left exactly as supplied (lossless PNG output).
 */
export const logoImage = (): Promise<Buffer> =>
  sharp(LOGO_PATH).extract({ left: 13, top: 12, width: 126, height: 112 }).png().toBuffer()

/** The logo file exactly as supplied, used as the favicon. */
export const logoOriginal = (): Promise<Buffer> => readFile(LOGO_PATH)

/** A minimal one-page PDF, standing in for the client's brochure. */
export const placeholderPdf = (): Buffer => {
  const text = 'Planit Constructions - placeholder brochure. Replace in Site Settings.'
  const stream = `BT /F1 18 Tf 72 720 Td (${text}) Tj ET`
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>',
    `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
  ]
  let body = '%PDF-1.4\n'
  const offsets: number[] = []
  objects.forEach((obj, i) => {
    offsets.push(body.length)
    body += `${i + 1} 0 obj\n${obj}\nendobj\n`
  })
  const xref = body.length
  body += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n${offsets.map((o) => `${String(o).padStart(10, '0')} 00000 n \n`).join('')}`
  body += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`
  return Buffer.from(body)
}
