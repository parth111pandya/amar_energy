import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import path from 'node:path'

export const dynamic = 'force-static'
export const alt = 'Nitin Fultariya — Amar Energy Industries Digital Business Card'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

const PERSON_NAME = 'NITIN FULTARIYA'
const PHONE = '+91 98252 18572'
const EMAIL = 'morbi_solar@yahoo.com'
const LOCATION_LINE = 'Shakt Sanal, Morbi – 363 641, Gujarat, India'

export default async function Image() {
  const logoBuffer = await readFile(
    path.join(process.cwd(), 'public', 'amar-solar-logo.png')
  )
  const logoSrc = `data:image/png;base64,${logoBuffer.toString('base64')}`

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #f4f6fa 0%, #e9eef6 100%)',
          padding: '44px',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Main Business Card */}
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            background: '#ffffff',
            borderRadius: '32px',
            border: '2px solid #e2e8f0',
            boxShadow: '0 24px 60px rgba(20, 30, 48, 0.14)',
            padding: '56px 64px 44px 64px',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Subtle top-right red accent */}
          <div
            style={{
              position: 'absolute',
              top: '-90px',
              right: '-90px',
              width: '260px',
              height: '260px',
              borderRadius: '999px',
              background: 'rgba(220, 38, 38, 0.06)',
              display: 'flex',
            }}
          />

          {/* Main Content Row */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flex: 1,
              width: '100%',
              gap: '48px',
            }}
          >
            {/* Left Side: AMAR Logo + Badge */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                width: '410px',
                paddingRight: '40px',
                borderRight: '2px solid #eef2f7',
                height: '320px',
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={logoSrc}
                alt="AMAR Solar Water Heating Systems"
                width={340}
                height={151}
                style={{ objectFit: 'contain' }}
              />
              <div
                style={{
                  marginTop: '28px',
                  display: 'flex',
                  alignItems: 'center',
                  background: '#fef2f2',
                  border: '1.5px solid #fecaca',
                  borderRadius: '999px',
                  padding: '8px 22px',
                  color: '#dc2626',
                  fontSize: '18px',
                  fontWeight: 700,
                  letterSpacing: '2px',
                }}
              >
                DIGITAL BUSINESS CARD
              </div>
              <div
                style={{
                  marginTop: '14px',
                  display: 'flex',
                  color: '#64748b',
                  fontSize: '18px',
                  fontWeight: 500,
                }}
              >
                10+ Years of Solar Expertise
              </div>
            </div>

            {/* Right Side: Identity & Contact Info */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-end',
                justifyContent: 'center',
                flex: 1,
                textAlign: 'right',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  fontSize: '48px',
                  fontWeight: 900,
                  color: '#111827',
                  letterSpacing: '1.5px',
                  lineHeight: 1.1,
                }}
              >
                {PERSON_NAME}
              </div>
              <div
                style={{
                  display: 'flex',
                  fontSize: '26px',
                  fontWeight: 600,
                  color: '#475569',
                  marginTop: '10px',
                }}
              >
                Amar Energy Industries
              </div>
              <div
                style={{
                  display: 'flex',
                  width: '180px',
                  height: '6px',
                  borderRadius: '999px',
                  background: '#dc2626',
                  marginTop: '18px',
                  marginBottom: '34px',
                }}
              />

              {/* Phone */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '18px',
                  marginBottom: '18px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    fontSize: '28px',
                    fontWeight: 700,
                    color: '#141e30',
                  }}
                >
                  {PHONE}
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    background: '#dc2626',
                  }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"
                      stroke="#ffffff"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>

              {/* Email */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '18px',
                  marginBottom: '18px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    fontSize: '24px',
                    fontWeight: 600,
                    color: '#334155',
                  }}
                >
                  {EMAIL}
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    background: '#dc2626',
                  }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <rect
                      x="2"
                      y="4"
                      width="20"
                      height="16"
                      rx="2"
                      stroke="#ffffff"
                      strokeWidth="2.2"
                    />
                    <path
                      d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"
                      stroke="#ffffff"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>

              {/* Location */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '18px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    fontSize: '21px',
                    fontWeight: 500,
                    color: '#475569',
                  }}
                >
                  {LOCATION_LINE}
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    background: '#dc2626',
                  }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"
                      stroke="#ffffff"
                      strokeWidth="2.2"
                    />
                    <circle
                      cx="12"
                      cy="10"
                      r="3"
                      stroke="#ffffff"
                      strokeWidth="2.2"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Signature Bottom Dual-Color Bar */}
          <div
            style={{
              display: 'flex',
              alignItems: 'stretch',
              width: '100%',
              height: '20px',
              marginTop: '28px',
              gap: '12px',
            }}
          >
            <div
              style={{
                display: 'flex',
                flex: 1.35,
                background: '#141e30',
                borderRadius: '4px',
              }}
            />
            <div
              style={{
                display: 'flex',
                flex: 1,
                background: '#dc2626',
                borderRadius: '4px',
              }}
            />
          </div>
        </div>
      </div>
    ),
    { ...size }
  )
}
