import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'ElBoni Tech';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Og() {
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
          background: 'linear-gradient(135deg, #0b1020 0%, #111c33 100%)',
          color: '#ffffff',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ fontSize: 72, fontWeight: 700 }}>ElBoni Tech</div>
        <div style={{ fontSize: 28, color: '#7dd3fc', marginTop: 16 }}>
          Custom WordPress &amp; WooCommerce Engineering
        </div>
      </div>
    ),
    { ...size }
  );
}
