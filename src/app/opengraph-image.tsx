import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px',
          background: 'linear-gradient(135deg, #050B18 0%, #0B1628 55%, #071936 100%)',
          color: '#FFFFFF',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: '14px',
              height: '14px',
              borderRadius: '999px',
              background: '#00D9FF',
            }}
          />
          <span style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.02em' }}>
            Kaamanti <span style={{ color: '#00D9FF' }}>Enterprises</span>
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '900px' }}>
          <div
            style={{
              fontSize: 58,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
            }}
          >
            Engineering Digital Solutions. Empowering Businesses.
          </div>
          <div style={{ fontSize: 24, color: '#94A3B8', lineHeight: 1.4 }}>
            Custom Software • Websites & 3D Web • InvenPro Inventory • Business Automation
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid rgba(255,255,255,0.14)',
            paddingTop: '24px',
            fontSize: 20,
            color: '#94A3B8',
          }}
        >
          <span>Panvel • Navi Mumbai • Mumbai • India</span>
          <span style={{ color: '#00D9FF', fontWeight: 600 }}>contact@kaamantienterprises.in</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
