import { cn } from "@/lib/utils"

// The Kratos wordmark, written in block drawing characters.
//
// Rendering this as text depends on the device having a font that covers
// U+2580 (▀), U+2584 (▄), U+2588 (█) and U+2590 (▐) *at the same advance
// width* as the rest of the monospace font. Phones frequently fall back to a
// different font for those glyphs, which breaks alignment and overflows the
// line. Tracing each block into an SVG path removes the font dependency
// completely, so the logo looks identical everywhere and scales without
// clipping.
const ascii = `   ▄█   ▄█▄    ▄████████    ▄████████     ███      ▄██████▄     ▄████████
  ███ ▄███▀   ███    ███   ███    ███ ▀█████████▄ ███    ███   ███    ███
  ███▐██▀     ███    ███   ███    ███    ▀███▀▀██ ███    ███   ███    █▀ 
 ▄█████▀     ▄███▄▄▄▄██▀   ███    ███     ███   ▀ ███    ███   ███       
▀▀█████▄    ▀▀███▀▀▀▀▀   ▀███████████     ███     ███    ███ ▀███████████
  ███▐██▄   ▀███████████   ███    ███     ███     ███    ███          ███
  ███ ▀███▄   ███    ███   ███    ███     ███     ███    ███    ▄█    ███
  ███   ▀█▀   ███    ███   ███    █▀     ▄████▀    ▀██████▀   ▄████████▀ 
  ▀           ███    ███                                                 `

// Cell size keeps the same ~0.6 width/height ratio as a monospace character.
const CELL_W = 12
const CELL_H = 20

const rows = ascii.split("\n")
const cols = Math.max(...rows.map(row => row.length))
const width = cols * CELL_W
const height = rows.length * CELL_H

function blockPath(char: string, col: number, row: number) {
  const x = col * CELL_W
  const y = row * CELL_H

  switch (char) {
    case "█": // full block
      return `M${x} ${y}h${CELL_W}v${CELL_H}h-${CELL_W}z`
    case "▀": // upper half
      return `M${x} ${y}h${CELL_W}v${CELL_H / 2}h-${CELL_W}z`
    case "▄": // lower half
      return `M${x} ${y + CELL_H / 2}h${CELL_W}v${CELL_H / 2}h-${CELL_W}z`
    case "▐": // right half
      return `M${x + CELL_W / 2} ${y}h${CELL_W / 2}v${CELL_H}h-${CELL_W / 2}z`
    default:
      return ""
  }
}

const path = rows
  .map((row, rowIndex) =>
    Array.from(row)
      .map((char, colIndex) => blockPath(char, colIndex, rowIndex))
      .join(""),
  )
  .join("")

export function KratosAscii({ className }: { className?: string }) {
  return (
    <svg
      role="img"
      aria-label="Kratos"
      viewBox={`-24 -24 ${width + 48} ${height + 48}`}
      className={cn("h-auto w-full", className)}
    >
      <path
        d={path}
        fill="currentColor"
        opacity={0.35}
        transform="translate(-18 18)"
      />
      <path d={path} fill="currentColor" />
    </svg>
  )
}
