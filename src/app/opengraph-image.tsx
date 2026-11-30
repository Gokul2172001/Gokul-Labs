import { ImageResponse } from 'next/og'

export const alt = 'Gokul E, SDET and QA Automation Engineer'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '0 96px',
          background: '#101828',
          color: '#F8FAFC',
          borderLeft: '16px solid #14B8A6',
        }}
      >
        <div style={{ fontSize: 112, fontWeight: 700, letterSpacing: -3 }}>Gokul E</div>
        <div style={{ marginTop: 16, fontSize: 40, color: '#F8FAFC' }}>Software Development Engineer in Test</div>
        <div style={{ marginTop: 28, fontSize: 28, color: '#94A3B8' }}>
          Playwright, TypeScript and Cucumber (BDD)
        </div>
      </div>
    ),
    { ...size },
  )
}
