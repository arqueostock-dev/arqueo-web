// Imagen que aparece al compartir la página (WhatsApp, Facebook, etc.): 1200 × 630
import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

export const alt = 'Arqueo — Stock y contabilidad sencilla'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Imagen() {
  const logo = await readFile(join(process.cwd(), 'public/arqueo-logo.png'))
  const src = `data:image/png;base64,${logo.toString('base64')}`
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', background: '#FBF7EC', padding: 80, gap: 60 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={360} height={284} alt="" />
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 110, fontWeight: 800, color: '#1B2A4E', letterSpacing: -2 }}>ARQUEO</div>
          <div style={{ fontSize: 44, color: '#2B3550', marginTop: 8 }}>Stock y contabilidad sencilla</div>
          <div style={{ fontSize: 32, color: '#8E5530', marginTop: 28 }}>Empieza gratis · para tu tienda</div>
        </div>
      </div>
    ),
    size
  )
}
