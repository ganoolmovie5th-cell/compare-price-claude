import { ImageResponse } from 'next/og'

export const alt = 'Compare Price — Bandingkan harga di 5 marketplace Indonesia'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(180deg, #1C1917 0%, #292524 100%)',
          color: '#ffffff',
          fontFamily: 'sans-serif',
          padding: '80px',
        }}
      >
        <div style={{ display: 'flex', fontSize: 110, fontWeight: 800, letterSpacing: -3 }}>
          <span>Compare&nbsp;</span>
          <span style={{ color: '#16A34A' }}>Price</span>
        </div>
        <div style={{ fontSize: 38, marginTop: 24, color: 'rgba(255,255,255,0.65)', textAlign: 'center', maxWidth: 900 }}>
          Bandingkan harga produk yang sama di 5 marketplace Indonesia
        </div>
        <div style={{ display: 'flex', gap: 16, marginTop: 48 }}>
          {[
            ['Tokopedia', '#42B549'],
            ['Shopee', '#EE4D2D'],
            ['TikTok Shop', '#010101'],
            ['Lazada', '#0F146D'],
            ['Blibli', '#0095DA'],
          ].map(([n, c]) => (
            <div key={n} style={{ display: 'flex', padding: '10px 24px', borderRadius: 999, background: c, fontSize: 26, fontWeight: 700 }}>
              {n}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  )
}
