import React, { useState, useEffect } from 'react'
import useSmoothScroll from '../hooks/useSmoothScroll'
import { useReveal } from '../hooks/useReveal'

const PRESETS = {
  salary: { label: 'Salary Earner', balance: 450000, bills: 180000, savings: 90000, days: 18 },
  freelancer: { label: 'Freelancer', balance: 750000, bills: 250000, savings: 200000, days: 20 },
  student: { label: 'Student', balance: 120000, bills: 45000, savings: 20000, days: 15 }
}

/**
 * Modern About page built with live interactive Safe-to-Spend and Daily Pacing components,
 * replacing static mockups and stock photos while maintaining the Sovra palette and responsiveness.
 */
export default function AboutPage({
  onNavigateLanding,
  onGetStarted,
  onSignIn,
  onOpenContact,
  isAuthenticated,
  user,
  onGoToDashboard
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activePreset, setActivePreset] = useState('salary')
  const [simBalance, setSimBalance] = useState(PRESETS.salary.balance)
  const [simBills, setSimBills] = useState(PRESETS.salary.bills)
  const [simSavings, setSimSavings] = useState(PRESETS.salary.savings)
  const [simDays, setSimDays] = useState(PRESETS.salary.days)

  useSmoothScroll()
  useReveal()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  function scrollToTop() {
    setMobileMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleLandingSection(sectionId) {
    setMobileMenuOpen(false)
    if (onNavigateLanding) {
      onNavigateLanding(sectionId)
    }
  }

  function applyPreset(key) {
    const p = PRESETS[key]
    if (!p) return
    setActivePreset(key)
    setSimBalance(p.balance)
    setSimBills(p.bills)
    setSimSavings(p.savings)
    setSimDays(p.days)
  }

  const totalShielded = simBills + simSavings
  const safeToSpend = simBalance - totalShielded
  const hasShortfall = safeToSpend < 0
  const dailyPace = Math.max(0, Math.round(safeToSpend / Math.max(1, simDays)))
  const shieldedRatio = simBalance > 0 ? Math.min(100, Math.round((totalShielded / simBalance) * 100)) : 100

  function formatNaira(amount) {
    return '₦' + Math.abs(Math.round(amount)).toLocaleString('en-NG')
  }

  return (
    <div style={{
      width: '100%',
      minHeight: '100vh',
      background: '#FFFFFF',
      color: '#0F172A',
      fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    }}>
      {/* =========================================================================
          1. TOP NAVIGATION BAR (About Active)
      ========================================================================= */}
      <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: 'rgba(4, 11, 34, 0.92)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
      }}>
        <div style={{
          maxWidth: '1240px',
          margin: '0 auto',
          padding: '16px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div
            onClick={() => handleLandingSection(null)}
            style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}
          >
            <img
              src="/sovra-logo.png"
              alt="Sovra"
              style={{
                width: '36px',
                height: '36px',
                objectFit: 'contain',
                filter: 'drop-shadow(0 2px 10px rgba(0, 98, 255, 0.45))'
              }}
            />
            <span style={{ fontSize: '22px', fontWeight: '800', color: '#FFFFFF', letterSpacing: '-0.02em' }}>
              Sovra
            </span>
          </div>

          <nav className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
            <button onClick={() => handleLandingSection(null)} style={navLinkStyle}>Home</button>
            <button onClick={() => handleLandingSection('features')} style={navLinkStyle}>Features</button>
            <button onClick={() => handleLandingSection('how-it-works')} style={navLinkStyle}>How It Works</button>
            <button onClick={scrollToTop} style={navLinkStyleActive}>About</button>
            <button onClick={() => handleLandingSection('faq')} style={navLinkStyle}>FAQ</button>
          </nav>

          <div className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            {isAuthenticated ? (
              <button
                className="sovra-btn-primary"
                onClick={onGoToDashboard || onGetStarted}
                style={{
                  background: '#0062FF',
                  border: 'none',
                  color: '#FFFFFF',
                  borderRadius: '9999px',
                  padding: '10px 24px',
                  fontSize: '13px',
                  fontWeight: '700',
                  cursor: 'pointer',
                  boxShadow: '0 4px 16px rgba(0, 98, 255, 0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                Go to Dashboard ({user?.firstName || 'Vault'}) <span style={{ fontSize: '15px' }}>→</span>
              </button>
            ) : (
              <>
                <button
                  className="sovra-btn-secondary"
                  onClick={onSignIn}
                  style={{
                    background: 'transparent',
                    border: '1px solid rgba(255, 255, 255, 0.35)',
                    color: '#FFFFFF',
                    borderRadius: '9999px',
                    padding: '9px 22px',
                    fontSize: '13px',
                    fontWeight: '700',
                    cursor: 'pointer'
                  }}
                >
                  Sign In
                </button>
                <button
                  className="sovra-btn-primary"
                  onClick={onGetStarted}
                  style={{
                    background: '#0062FF',
                    border: 'none',
                    color: '#FFFFFF',
                    borderRadius: '9999px',
                    padding: '10px 24px',
                    fontSize: '13px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    boxShadow: '0 4px 16px rgba(0, 98, 255, 0.4)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  Get Started <span style={{ fontSize: '15px' }}>→</span>
                </button>
              </>
            )}
          </div>

          <button
            className="mobile-burger-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            style={{
              background: 'transparent',
              border: 'none',
              color: '#FFFFFF',
              cursor: 'pointer',
              padding: '6px'
            }}
          >
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {mobileMenuOpen && (
          <div style={{
            background: '#040B22',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            padding: '20px 24px 28px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px'
          }}>
            <button onClick={() => handleLandingSection(null)} style={mobileNavLinkStyle}>Home</button>
            <button onClick={() => handleLandingSection('features')} style={mobileNavLinkStyle}>Features</button>
            <button onClick={() => handleLandingSection('how-it-works')} style={mobileNavLinkStyle}>How It Works</button>
            <button onClick={scrollToTop} style={{ ...mobileNavLinkStyle, color: '#38BDF8' }}>About</button>
            <button onClick={() => handleLandingSection('faq')} style={mobileNavLinkStyle}>FAQ</button>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', paddingTop: '10px', borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}>
              {isAuthenticated ? (
                <button
                  onClick={() => { setMobileMenuOpen(false); (onGoToDashboard || onGetStarted)() }}
                  style={{
                    background: '#0062FF',
                    border: 'none',
                    color: '#FFFFFF',
                    borderRadius: '12px',
                    padding: '12px',
                    fontSize: '14px',
                    fontWeight: '700',
                    cursor: 'pointer'
                  }}
                >
                  Go to Dashboard ({user?.firstName || 'Vault'}) →
                </button>
              ) : (
                <>
                  <button
                    onClick={() => { setMobileMenuOpen(false); onSignIn() }}
                    style={{
                      background: 'transparent',
                      border: '1px solid rgba(255, 255, 255, 0.35)',
                      color: '#FFFFFF',
                      borderRadius: '12px',
                      padding: '12px',
                      fontSize: '14px',
                      fontWeight: '700',
                      cursor: 'pointer'
                    }}
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => { setMobileMenuOpen(false); onGetStarted() }}
                    style={{
                      background: '#0062FF',
                      border: 'none',
                      color: '#FFFFFF',
                      borderRadius: '12px',
                      padding: '12px',
                      fontSize: '14px',
                      fontWeight: '700',
                      cursor: 'pointer'
                    }}
                  >
                    Get Started Free →
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      {/* =========================================================================
          2. MODERN HERO SECTION (Problem Statement + Live Safe-to-Spend Architecture Card)
      ========================================================================= */}
      <section className="hero-section" style={{
        background: 'radial-gradient(ellipse at 85% 20%, rgba(0, 98, 255, 0.28) 0%, transparent 60%), linear-gradient(180deg, #040B22 0%, #071336 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Subtle Modern Dot Grid Overlay */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          opacity: 0.45,
          pointerEvents: 'none'
        }} />

        <div className="hero-grid" style={{
          maxWidth: '1240px',
          margin: '0 auto',
          width: '100%',
          position: 'relative',
          zIndex: 1
        }}>
          {/* Left Column */}
          <div className="hero-text-col reveal-left">
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(0, 98, 255, 0.2)',
              color: '#93C5FD',
              border: '1px solid rgba(56, 189, 248, 0.3)',
              borderRadius: '9999px',
              padding: '6px 14px',
              fontSize: '12px',
              fontWeight: '700',
              marginBottom: '18px'
            }}>
              <span className="sovra-pulse-dot" style={{ width: '6px', height: '6px' }} />
              Why Sovra Exists
            </div>

            <h1 className="hero-h1" style={{
              fontWeight: '900',
              color: '#FFFFFF',
              letterSpacing: '-0.03em',
              marginBottom: '18px'
            }}>
              Money clarity,{' '}
              <span style={{
                background: 'linear-gradient(90deg, #0095FF 0%, #38BDF8 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                display: 'inline-block'
              }}>
                every single day.
              </span>
            </h1>

            <p style={{
              fontSize: '16px',
              lineHeight: '1.65',
              color: 'rgba(255, 255, 255, 0.78)',
              maxWidth: '500px',
              marginBottom: '24px'
            }}>
              Most bank apps only show your total balance, hiding what is already tied up in rent, bills, and savings. Sovra separates what is spoken for from what you can safely spend today, so you never run short mid-month.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'inherit' }}>
              {['Daily Pacing Engine', 'Bill Shielding', 'Shortfall Alerts'].map((tag) => (
                <span key={tag} style={{
                  fontSize: '12px',
                  fontWeight: '700',
                  color: '#E2E8F0',
                  background: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(255, 255, 255, 0.14)',
                  borderRadius: '9999px',
                  padding: '6px 14px'
                }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: Clean Interactive-Style Breakdown Card (No Fake Device Bezels) */}
          <div className="reveal-right" style={{ width: '100%', maxWidth: '470px', margin: '0 auto' }}>
            <div style={{
              background: 'rgba(15, 23, 42, 0.78)',
              backdropFilter: 'blur(20px)',
              borderRadius: '22px',
              padding: '24px',
              border: '1px solid rgba(56, 189, 248, 0.25)',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.55), 0 0 40px rgba(0, 98, 255, 0.2)',
              textAlign: 'left'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
                <div>
                  <div style={{ fontSize: '11px', fontWeight: '700', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    How Sovra Reads Your Balance
                  </div>
                  <div style={{ fontSize: '24px', fontWeight: '900', color: '#FFFFFF', marginTop: '4px' }}>
                    ₦450,000.00
                  </div>
                </div>
                <span style={{
                  background: 'rgba(16, 185, 129, 0.16)',
                  color: '#34D399',
                  border: '1px solid rgba(52, 211, 153, 0.3)',
                  fontSize: '11px',
                  fontWeight: '700',
                  padding: '5px 10px',
                  borderRadius: '9999px'
                }}>
                  Protected
                </span>
              </div>

              {/* Shield Rows */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '18px' }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '10px 12px',
                  borderRadius: '12px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.08)'
                }}>
                  <span style={{ fontSize: '13px', color: '#CBD5E1', fontWeight: '600' }}>Committed Bills (Rent & Power)</span>
                  <span style={{ fontSize: '13px', color: '#F87171', fontWeight: '800' }}>-₦180,000</span>
                </div>

                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '10px 12px',
                  borderRadius: '12px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.08)'
                }}>
                  <span style={{ fontSize: '13px', color: '#CBD5E1', fontWeight: '600' }}>Locked Savings Goals</span>
                  <span style={{ fontSize: '13px', color: '#60A5FA', fontWeight: '800' }}>-₦90,000</span>
                </div>
              </div>

              {/* Safe-to-Spend Result */}
              <div style={{
                background: 'linear-gradient(135deg, #0062FF 0%, #0284C7 100%)',
                borderRadius: '14px',
                padding: '16px',
                color: '#FFFFFF',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '12px'
              }}>
                <div>
                  <div style={{ fontSize: '11px', fontWeight: '700', color: 'rgba(255,255,255,0.85)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    True Safe-to-Spend
                  </div>
                  <div style={{ fontSize: '22px', fontWeight: '900', marginTop: '2px' }}>
                    ₦180,000
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.85)', fontWeight: '600' }}>Daily Pace (18 days)</div>
                  <div style={{ fontSize: '16px', fontWeight: '900', color: '#FFFFFF', marginTop: '2px' }}>₦10,000 / day</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Wave Divider */}
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '100%',
          overflow: 'hidden',
          lineHeight: 0
        }}>
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none" fill="none" style={{ width: '100%', height: '36px', display: 'block' }}>
            <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="#FFFFFF" />
          </svg>
        </div>
      </section>

      {/* =========================================================================
          3. WHO WE ARE + INTERACTIVE DAILY PACING SANDBOX
      ========================================================================= */}
      <section className="about-who-section" style={{ maxWidth: '1240px', margin: '0 auto' }}>
        <div className="about-who-grid">
          <div className="reveal-left">
            <div style={accentBarStyle} />
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 38px)', fontWeight: '900', color: '#0F172A', letterSpacing: '-0.03em', marginBottom: '14px' }}>
              See how your daily pace works before you sign up.
            </h2>
            <p style={{ fontSize: '15px', color: '#475569', lineHeight: '1.7', marginBottom: '16px', maxWidth: '480px' }}>
              Instead of waiting until the end of the month to find out you overspent, Sovra recalculates what is safe to spend every day based on your real obligations.
            </p>
            <p style={{ fontSize: '14px', color: '#64748B', lineHeight: '1.65', marginBottom: '26px', maxWidth: '480px' }}>
              Adjust the numbers on the right to test how locking bills and savings protects you from running short.
            </p>
            <button
              className="sovra-btn-primary"
              onClick={onGetStarted}
              style={{
                background: '#0062FF',
                border: 'none',
                color: '#FFFFFF',
                borderRadius: '9999px',
                padding: '13px 28px',
                fontSize: '14px',
                fontWeight: '700',
                cursor: 'pointer',
                boxShadow: '0 6px 20px rgba(0, 98, 255, 0.35)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              Start Tracking Free <span>→</span>
            </button>
          </div>

          {/* Interactive Live Calculator Widget */}
          <div className="reveal-right" style={{ width: '100%' }}>
            <div style={{
              background: '#F8FAFC',
              borderRadius: '22px',
              padding: '24px',
              border: '1px solid #E2E8F0',
              boxShadow: '0 18px 40px rgba(15, 23, 42, 0.06)'
            }}>
              {/* Preset Switcher */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}>
                {Object.entries(PRESETS).map(([key, item]) => {
                  const active = activePreset === key
                  return (
                    <button
                      key={key}
                      onClick={() => applyPreset(key)}
                      style={{
                        padding: '7px 14px',
                        borderRadius: '9999px',
                        fontSize: '12px',
                        fontWeight: '700',
                        cursor: 'pointer',
                        border: active ? '1px solid #0062FF' : '1px solid #CBD5E1',
                        background: active ? '#0062FF' : '#FFFFFF',
                        color: active ? '#FFFFFF' : '#334155',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      {item.label}
                    </button>
                  )
                })}
              </div>

              {/* Sliders */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '20px' }}>
                <div>
                  <div style={sliderLabelRow}>
                    <span>Current Balance</span>
                    <strong>{formatNaira(simBalance)}</strong>
                  </div>
                  <input
                    type="range"
                    min={20000}
                    max={1500000}
                    step={10000}
                    value={simBalance}
                    onChange={(e) => { setActivePreset('custom'); setSimBalance(Number(e.target.value)) }}
                    style={rangeInputStyle}
                  />
                </div>

                <div>
                  <div style={sliderLabelRow}>
                    <span>Upcoming Bills & Rent</span>
                    <strong>{formatNaira(simBills)}</strong>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={800000}
                    step={5000}
                    value={simBills}
                    onChange={(e) => { setActivePreset('custom'); setSimBills(Number(e.target.value)) }}
                    style={rangeInputStyle}
                  />
                </div>

                <div>
                  <div style={sliderLabelRow}>
                    <span>Savings Target</span>
                    <strong>{formatNaira(simSavings)}</strong>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={500000}
                    step={5000}
                    value={simSavings}
                    onChange={(e) => { setActivePreset('custom'); setSimSavings(Number(e.target.value)) }}
                    style={rangeInputStyle}
                  />
                </div>

                <div>
                  <div style={sliderLabelRow}>
                    <span>Days Until Next Income</span>
                    <strong>{simDays} days</strong>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={31}
                    step={1}
                    value={simDays}
                    onChange={(e) => { setActivePreset('custom'); setSimDays(Number(e.target.value)) }}
                    style={rangeInputStyle}
                  />
                </div>
              </div>

              {/* Result Box */}
              <div style={{
                background: hasShortfall ? '#7F1D1D' : '#040B22',
                borderRadius: '16px',
                padding: '18px',
                color: '#FFFFFF',
                transition: 'background 0.25s ease'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '12px' }}>
                  <div>
                    <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.7)', fontWeight: '700', textTransform: 'uppercase' }}>
                      {hasShortfall ? 'Shortfall Detected' : 'Safe-to-Spend'}
                    </div>
                    <div style={{ fontSize: '22px', fontWeight: '900', color: hasShortfall ? '#FCA5A5' : '#FFFFFF' }}>
                      {hasShortfall ? `-${formatNaira(safeToSpend)}` : formatNaira(safeToSpend)}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.7)', fontWeight: '700', textTransform: 'uppercase' }}>
                      Your Daily Pace
                    </div>
                    <div style={{ fontSize: '20px', fontWeight: '900', color: hasShortfall ? '#FCA5A5' : '#38BDF8' }}>
                      {formatNaira(dailyPace)} / day
                    </div>
                  </div>
                </div>

                {/* Bar */}
                <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.14)', borderRadius: '9999px', overflow: 'hidden', marginBottom: '10px' }}>
                  <div style={{
                    width: `${shieldedRatio}%`,
                    height: '100%',
                    background: hasShortfall ? '#EF4444' : '#0062FF',
                    transition: 'width 0.2s ease'
                  }} />
                </div>

                <div style={{ fontSize: '12px', color: hasShortfall ? '#FECACA' : '#CBD5E1', lineHeight: '1.5' }}>
                  {hasShortfall
                    ? `Warning: Your bills and savings exceed your balance by ${formatNaira(safeToSpend)}. Adjust commitments or hold non-essential spending.`
                    : `Stay under ${formatNaira(dailyPace)} per day for the next ${simDays} days and your bills stay 100% protected.`}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. OUR PURPOSE & VISION BANNER
      ========================================================================= */}
      <section className="about-purpose-section reveal" style={{ maxWidth: '1240px', margin: '0 auto' }}>
        <div className="about-purpose-banner" style={{
          background: '#EBF3FE',
          border: '1px solid #DBEAFE'
        }}>
          <div>
            <h2 style={{ fontSize: 'clamp(22px, 3vw, 28px)', fontWeight: '900', color: '#0F172A', letterSpacing: '-0.02em', marginBottom: '8px' }}>
              Our Purpose & Vision
            </h2>
            <p style={{ fontSize: '14px', color: '#334155', lineHeight: '1.6' }}>
              We exist to replace financial guesswork with real-time daily pacing so anyone can manage money without mid-month stress.
            </p>
          </div>

          <div className="about-purpose-divider" />

          <div>
            <p style={{ fontSize: '15px', color: '#1E293B', lineHeight: '1.65', fontWeight: '500' }}>
              Knowing whether you can afford a purchase today should take one second, not a spreadsheet or anxiety.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. TRADITIONAL BANKING VS THE SOVRA WAY (Clean Comparison)
      ========================================================================= */}
      <section className="about-reallife-section reveal" style={{ maxWidth: '1240px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', maxWidth: '620px', margin: '0 auto 36px' }}>
          <div style={{ ...accentBarStyle, margin: '0 auto 12px' }} />
          <h2 style={{ fontSize: 'clamp(26px, 4vw, 36px)', fontWeight: '900', color: '#0F172A', letterSpacing: '-0.03em', marginBottom: '10px' }}>
            Built for real-life cash flow.
          </h2>
          <p style={{ fontSize: '15px', color: '#64748B', lineHeight: '1.6' }}>
            Standard trackers look backward after your money is gone. Sovra looks forward to keep your commitments intact.
          </p>
        </div>

        <div className="about-compare-grid">
          {/* Traditional Apps */}
          <div style={{
            background: '#F8FAFC',
            borderRadius: '20px',
            padding: '28px',
            border: '1px solid #E2E8F0'
          }}>
            <div style={{ fontSize: '12px', fontWeight: '800', color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>
              Traditional Finance Apps
            </div>
            <h3 style={{ fontSize: '20px', fontWeight: '800', color: '#0F172A', marginBottom: '18px' }}>
              Guesswork after you spend
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                'Displays only one gross account balance',
                'Mixes rent and bill money with spending cash',
                'Only tells you at month-end that you overspent',
                'Rigid budgets that break the moment life changes'
              ].map((item) => (
                <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '14px', color: '#475569' }}>
                  <span style={{ color: '#94A3B8', fontWeight: '800' }}>✕</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Sovra Way */}
          <div style={{
            background: 'linear-gradient(135deg, #040B22 0%, #0A1B44 100%)',
            borderRadius: '20px',
            padding: '28px',
            color: '#FFFFFF',
            boxShadow: '0 20px 45px rgba(4, 11, 34, 0.25)',
            border: '1px solid rgba(56, 189, 248, 0.25)'
          }}>
            <div style={{ fontSize: '12px', fontWeight: '800', color: '#38BDF8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>
              The Sovra Approach
            </div>
            <h3 style={{ fontSize: '20px', fontWeight: '800', color: '#FFFFFF', marginBottom: '18px' }}>
              Clarity before you spend
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                'Separates committed bills and goals automatically',
                'Calculates your live Safe-to-Spend daily limit',
                'Alerts you immediately if an expense risks a shortfall',
                'Rebalances tomorrow automatically if you spend less or more today'
              ].map((item) => (
                <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '14px', color: '#E2E8F0' }}>
                  <span style={{ color: '#38BDF8', fontWeight: '900' }}>✓</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. WHY CHOOSE SOVRA (3 Principles)
      ========================================================================= */}
      <section className="about-why-choose-section reveal" style={{ maxWidth: '1240px', margin: '0 auto' }}>
        <div className="about-why-choose-grid">
          <div>
            <div style={accentBarStyle} />
            <h2 style={{ fontSize: 'clamp(26px, 3.5vw, 34px)', fontWeight: '900', color: '#0F172A', letterSpacing: '-0.02em', marginBottom: '8px' }}>
              Why Choose Sovra?
            </h2>
            <p style={{ fontSize: '14px', color: '#475569', lineHeight: '1.6' }}>
              Simple. Honest. Built for everyday control.
            </p>
          </div>

          <div className="about-why-cards-grid">
            <div className="sovra-interactive-card" style={compactFeatureCardStyle}>
              <div style={compactIconBoxStyle}>
                <svg width="20" height="20" fill="#0062FF" viewBox="0 0 24 24">
                  <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
                </svg>
              </div>
              <h3 style={{ fontSize: '16px', fontWeight: '800', color: '#0F172A', marginBottom: '6px' }}>Fast Daily Logging</h3>
              <p style={{ fontSize: '13px', color: '#64748B', lineHeight: '1.5' }}>
                Record an expense in seconds and see your updated pace right away.
              </p>
            </div>

            <div className="sovra-interactive-card" style={compactFeatureCardStyle}>
              <div style={compactIconBoxStyle}>
                <svg width="20" height="20" fill="none" stroke="#0062FF" strokeWidth="2.2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 style={{ fontSize: '16px', fontWeight: '800', color: '#0F172A', marginBottom: '6px' }}>Adaptive Pacing</h3>
              <p style={{ fontSize: '13px', color: '#64748B', lineHeight: '1.5' }}>
                Works whether your income arrives weekly, monthly, or freelance.
              </p>
            </div>

            <div className="sovra-interactive-card" style={compactFeatureCardStyle}>
              <div style={compactIconBoxStyle}>
                <svg width="20" height="20" fill="none" stroke="#0062FF" strokeWidth="2.4" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 style={{ fontSize: '16px', fontWeight: '800', color: '#0F172A', marginBottom: '6px' }}>Private & Secure</h3>
              <p style={{ fontSize: '13px', color: '#64748B', lineHeight: '1.5' }}>
                256-bit encryption keeps your numbers private and strictly yours.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          7. READY TO TAKE CONTROL BANNER
      ========================================================================= */}
      <section className="cta-section reveal" style={{ maxWidth: '1240px', margin: '0 auto' }}>
        <div className="cta-banner" style={{
          background: 'linear-gradient(135deg, #040B22 0%, #0A1B44 100%)',
          color: '#FFFFFF',
          boxShadow: '0 16px 40px rgba(4, 11, 34, 0.3)'
        }}>
          <div>
            <h3 style={{ fontSize: 'clamp(20px, 3vw, 28px)', fontWeight: '900', color: '#FFFFFF', marginBottom: '6px' }}>
              Ready to take control of your daily spending?
            </h3>
            <p style={{ fontSize: '14px', color: 'rgba(255, 255, 255, 0.72)' }}>
              Create your free Sovra account and see your true Safe-to-Spend in under a minute.
            </p>
          </div>

          <button
            className="sovra-btn-primary cta-btn"
            onClick={onGetStarted}
            style={{
              background: '#0062FF',
              border: 'none',
              color: '#FFFFFF',
              borderRadius: '9999px',
              padding: '13px 28px',
              fontSize: '14px',
              fontWeight: '700',
              cursor: 'pointer',
              boxShadow: '0 6px 20px rgba(0, 98, 255, 0.45)',
              whiteSpace: 'nowrap'
            }}
          >
            Get Started Free →
          </button>
        </div>
      </section>

      {/* =========================================================================
          8. FOOTER
      ========================================================================= */}
      <footer className="footer-wrapper" style={{
        background: '#040B22',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        color: 'rgba(255, 255, 255, 0.6)',
        fontSize: '12px'
      }}>
        <div className="footer-inner" style={{
          maxWidth: '1240px',
          margin: '0 auto'
        }}>
          <div onClick={() => handleLandingSection(null)} style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
            <img
              src="/sovra-logo.png"
              alt="Sovra"
              style={{
                width: '26px',
                height: '26px',
                objectFit: 'contain',
                filter: 'drop-shadow(0 2px 6px rgba(0, 98, 255, 0.4))'
              }}
            />
            <span style={{ fontSize: '18px', fontWeight: '800', color: '#FFFFFF' }}>Sovra</span>
          </div>

          <div className="footer-links-row">
            <button onClick={() => handleLandingSection(null)} style={footerLinkStyle}>Home</button>
            <button onClick={() => handleLandingSection('features')} style={footerLinkStyle}>Features</button>
            <button onClick={() => handleLandingSection('how-it-works')} style={footerLinkStyle}>How It Works</button>
            <button onClick={scrollToTop} style={{ ...footerLinkStyle, color: '#FFFFFF', fontWeight: '700' }}>About</button>
            <button onClick={() => handleLandingSection('faq')} style={footerLinkStyle}>FAQ</button>
            <button onClick={onOpenContact ? onOpenContact : () => handleLandingSection('faq')} style={footerLinkStyle}>Contact</button>
          </div>

          <div className="footer-legal-row">
            <span>© 2026 Sovra. All rights reserved.</span>
            <div style={{ display: 'flex', gap: '12px' }}>
              <span style={{ cursor: 'pointer', textDecoration: 'underline' }}>Privacy Policy</span>
              <span style={{ cursor: 'pointer', textDecoration: 'underline' }}>Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

const navLinkStyle = {
  background: 'none',
  border: 'none',
  color: 'rgba(255, 255, 255, 0.72)',
  fontSize: '14px',
  fontWeight: '600',
  cursor: 'pointer',
  transition: 'color 0.2s ease',
  padding: '4px 0'
}

const navLinkStyleActive = {
  ...navLinkStyle,
  color: '#FFFFFF',
  fontWeight: '800',
  borderBottom: '2px solid #0062FF'
}

const mobileNavLinkStyle = {
  background: 'none',
  border: 'none',
  color: '#FFFFFF',
  fontSize: '15px',
  fontWeight: '700',
  textAlign: 'left',
  cursor: 'pointer',
  padding: '6px 0'
}

const footerLinkStyle = {
  background: 'none',
  border: 'none',
  color: 'rgba(255, 255, 255, 0.6)',
  fontSize: '12px',
  fontWeight: '600',
  cursor: 'pointer'
}

const accentBarStyle = {
  width: '32px',
  height: '3px',
  borderRadius: '9999px',
  background: '#0062FF',
  marginBottom: '12px'
}

const compactFeatureCardStyle = {
  background: '#F8FAFC',
  borderRadius: '16px',
  padding: '20px 18px',
  border: '1px solid #E2E8F0',
  boxShadow: '0 4px 14px rgba(0, 0, 0, 0.02)',
  transition: 'transform 0.2s ease, box-shadow 0.2s ease'
}

const compactIconBoxStyle = {
  width: '40px',
  height: '40px',
  borderRadius: '10px',
  background: '#EBF3FE',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: '12px'
}

const sliderLabelRow = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  fontSize: '13px',
  color: '#334155',
  marginBottom: '6px'
}

const rangeInputStyle = {
  width: '100%',
  accentColor: '#0062FF',
  cursor: 'pointer'
}
