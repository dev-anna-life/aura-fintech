import React, { useState, useEffect } from 'react'
import useSmoothScroll from '../hooks/useSmoothScroll'
import { useReveal } from '../hooks/useReveal'

/**
 * Public About page matching 02_about_page.png with responsive mobile-first layout,
 * Lenis smooth scrolling, and Deep Midnight Navy / Royal Cobalt color palette.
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
          {/* Logo */}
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

          {/* Desktop Nav Links */}
          <nav className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
            <button onClick={() => handleLandingSection(null)} style={navLinkStyle}>Home</button>
            <button onClick={() => handleLandingSection('features')} style={navLinkStyle}>Features</button>
            <button onClick={() => handleLandingSection('how-it-works')} style={navLinkStyle}>How It Works</button>
            <button onClick={scrollToTop} style={navLinkStyleActive}>About</button>
            <button onClick={() => handleLandingSection('faq')} style={navLinkStyle}>FAQ</button>
          </nav>

          {/* Auth Actions */}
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

          {/* Mobile Hamburger Button */}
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

        {/* Mobile Dropdown Menu */}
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
          2. ABOUT HERO SECTION (Dark Midnight Navy with Tilted 3D Laptop Preview)
      ========================================================================= */}
      <section className="hero-section" style={{
        background: 'radial-gradient(ellipse at 80% 25%, rgba(0, 98, 255, 0.25) 0%, transparent 60%), #040B22',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div className="hero-grid" style={{
          maxWidth: '1240px',
          margin: '0 auto',
          width: '100%'
        }}>
          {/* Left Text */}
          <div className="hero-text-col reveal-left">
            <div style={{
              display: 'inline-block',
              background: 'rgba(0, 98, 255, 0.22)',
              color: '#93C5FD',
              border: '1px solid rgba(56, 189, 248, 0.28)',
              borderRadius: '9999px',
              padding: '6px 16px',
              fontSize: '12px',
              fontWeight: '700',
              marginBottom: '18px'
            }}>
              About Sovra
            </div>

            <h1 className="hero-h1" style={{
              fontWeight: '900',
              color: '#FFFFFF',
              letterSpacing: '-0.03em',
              marginBottom: '18px'
            }}>
              A smarter way <br />to manage{' '}
              <span style={{
                background: 'linear-gradient(90deg, #0095FF 0%, #38BDF8 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                display: 'inline-block'
              }}>
                your money.
              </span>
            </h1>

            <p style={{
              fontSize: '16px',
              lineHeight: '1.65',
              color: 'rgba(255, 255, 255, 0.75)',
              maxWidth: '460px'
            }}>
              Sovra is built to make financial management simple, practical and stress-free.
            </p>
          </div>

          {/* Right 3D Laptop Mockup */}
          <div className="laptop-mockup-wrapper reveal-right" style={{
            position: 'relative',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
          }}>
            <div className="sovra-glow-pulse" style={{
              position: 'absolute',
              width: '85%',
              height: '85%',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(0, 98, 255, 0.4) 0%, transparent 70%)',
              filter: 'blur(40px)',
              pointerEvents: 'none'
            }} />

            <div className="sovra-float-laptop" style={{
              position: 'relative',
              width: '100%',
              maxWidth: '500px',
              borderRadius: '20px',
              padding: '10px 10px 0',
              background: 'linear-gradient(180deg, #1E293B 0%, #0F172A 100%)',
              boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.8), 0 0 35px rgba(0, 98, 255, 0.28)',
              border: '1px solid rgba(255, 255, 255, 0.15)'
            }}>
              <div style={{
                borderRadius: '12px 12px 4px 4px',
                background: '#FFFFFF',
                overflow: 'hidden',
                border: '1px solid #334155'
              }}>
                <div style={{ display: 'flex', minHeight: '240px' }}>
                  {/* Mini Sidebar */}
                  <div className="laptop-sidebar" style={{
                    width: '108px',
                    background: '#040B22',
                    padding: '14px 10px',
                    flexDirection: 'column',
                    gap: '12px',
                    borderRight: '1px solid rgba(255, 255, 255, 0.08)'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
                      <img src="/sovra-logo.png" alt="Sovra" style={{ width: '18px', height: '18px', objectFit: 'contain' }} />
                      <span style={{ color: '#fff', fontSize: '12px', fontWeight: '800' }}>Sovra</span>
                    </div>

                    <div style={{ background: '#0062FF', borderRadius: '6px', padding: '6px 8px', color: '#fff', fontSize: '10px', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <span>▦</span> Dashboard
                    </div>
                    <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '10px', fontWeight: '600', padding: '4px 8px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <span>⇄</span> Transactions
                    </div>
                    <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '10px', fontWeight: '600', padding: '4px 8px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <span>⚑</span> Savings
                    </div>
                    <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '10px', fontWeight: '600', padding: '4px 8px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <span>⚙</span> Settings
                    </div>
                  </div>

                  {/* Screen Body */}
                  <div style={{ flex: 1, background: '#F8FAFC', padding: '14px 16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span className="sovra-pulse-dot" title="Live Sync Active" />
                        <div style={{ fontSize: '12px', fontWeight: '800', color: '#0F172A' }}>Good morning, Anna 👋</div>
                      </div>
                      <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: '#0062FF', color: '#fff', fontSize: '10px', fontWeight: '700', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        UA
                      </div>
                    </div>

                    <div style={{
                      background: 'linear-gradient(135deg, #040B22 0%, #0A1B44 100%)',
                      borderRadius: '12px',
                      padding: '14px',
                      color: '#fff',
                      marginBottom: '12px',
                      boxShadow: '0 6px 18px rgba(4, 11, 34, 0.25)'
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                        <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.7)', fontWeight: '600' }}>Total Balance</span>
                        <span style={{ fontSize: '10px', color: '#38BDF8', fontWeight: '700' }}>↑ 12%</span>
                      </div>
                      <div style={{ fontSize: '20px', fontWeight: '900', letterSpacing: '-0.02em', marginBottom: '8px' }}>
                        ₦520,000.00
                      </div>
                      <svg width="100%" height="24" viewBox="0 0 200 30" fill="none">
                        <path d="M0 25 C40 10 70 28 110 12 C140 2 170 18 200 8" stroke="#0062FF" strokeWidth="2.5" strokeLinecap="round" />
                      </svg>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                      <div style={{ background: '#FFFFFF', borderRadius: '8px', height: '28px', border: '1px solid #E2E8F0' }} />
                      <div style={{ background: '#FFFFFF', borderRadius: '8px', height: '28px', border: '1px solid #E2E8F0' }} />
                    </div>
                  </div>
                </div>
              </div>

              <div style={{
                height: '14px',
                background: 'linear-gradient(180deg, #334155 0%, #1E293B 100%)',
                borderRadius: '0 0 16px 16px',
                borderTop: '1px solid rgba(255, 255, 255, 0.1)'
              }} />
            </div>
          </div>
        </div>

        {/* Bottom Curved Wave Divider */}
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
          3. WHO WE ARE SECTION (Text Left + Editorial Photo Right)
      ========================================================================= */}
      <section className="about-who-section" style={{ maxWidth: '1240px', margin: '0 auto' }}>
        <div className="about-who-grid">
          <div className="reveal-left">
            <div style={accentBarStyle} />
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: '900', color: '#0F172A', letterSpacing: '-0.03em', marginBottom: '14px' }}>
              Who we are
            </h2>
            <p style={{ fontSize: '15px', color: '#475569', lineHeight: '1.7', marginBottom: '26px', maxWidth: '470px' }}>
              Sovra is a modern financial companion, designed for individuals who want to take control of their money. With Sovra, you can track spending, save consistently and plan ahead - all in one place.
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
              Get Started Free <span>→</span>
            </button>
          </div>

          <div className="reveal-right" style={{ width: '100%' }}>
            <div style={{
              borderRadius: '22px',
              overflow: 'hidden',
              boxShadow: '0 20px 45px rgba(15, 23, 42, 0.12)',
              border: '1px solid #E2E8F0',
              background: '#F1F5F9'
            }}>
              <img
                src="/about-lifestyle.jpg"
                alt="Young woman smiling while managing her finances on Sovra"
                style={{
                  width: '100%',
                  aspectRatio: '16 / 10',
                  objectFit: 'cover',
                  objectPosition: 'center top',
                  display: 'block'
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. OUR PURPOSE & VISION BANNER (Soft Ice Blue Card)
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
              We exist to help people manage their money easily and build a more secure financial future.
            </p>
          </div>

          <div className="about-purpose-divider" />

          <div>
            <p style={{ fontSize: '15px', color: '#1E293B', lineHeight: '1.65', fontWeight: '500' }}>
              Our vision is a world where everyone can achieve their financial goals with confidence.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. WHY CHOOSE SOVRA SECTION (Title Left + 3 Compact Feature Cards Right)
      ========================================================================= */}
      <section className="about-why-choose-section reveal" style={{ maxWidth: '1240px', margin: '0 auto' }}>
        <div className="about-why-choose-grid">
          <div>
            <div style={accentBarStyle} />
            <h2 style={{ fontSize: 'clamp(26px, 3.5vw, 34px)', fontWeight: '900', color: '#0F172A', letterSpacing: '-0.02em', marginBottom: '8px' }}>
              Why Choose Sovra?
            </h2>
            <p style={{ fontSize: '14px', color: '#475569', lineHeight: '1.6' }}>
              Simple. Reliable. Built for you.
            </p>
          </div>

          <div className="about-why-cards-grid">
            {/* Easy to Use */}
            <div className="sovra-interactive-card" style={compactFeatureCardStyle}>
              <div style={compactIconBoxStyle}>
                <svg width="20" height="20" fill="#0062FF" viewBox="0 0 24 24">
                  <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
                </svg>
              </div>
              <h3 style={{ fontSize: '16px', fontWeight: '800', color: '#0F172A', marginBottom: '6px' }}>Easy to Use</h3>
              <p style={{ fontSize: '13px', color: '#64748B', lineHeight: '1.5' }}>
                Manage your money with a clean and simple dashboard.
              </p>
            </div>

            {/* Plan Ahead */}
            <div className="sovra-interactive-card" style={compactFeatureCardStyle}>
              <div style={compactIconBoxStyle}>
                <svg width="20" height="20" fill="none" stroke="#0062FF" strokeWidth="2.2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 style={{ fontSize: '16px', fontWeight: '800', color: '#0F172A', marginBottom: '6px' }}>Plan Ahead</h3>
              <p style={{ fontSize: '13px', color: '#64748B', lineHeight: '1.5' }}>
                Set goals and save for what matters.
              </p>
            </div>

            {/* Full Control */}
            <div className="sovra-interactive-card" style={compactFeatureCardStyle}>
              <div style={compactIconBoxStyle}>
                <svg width="20" height="20" fill="none" stroke="#0062FF" strokeWidth="2.4" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M18 20V10M12 20V4M6 20v-6" />
                </svg>
              </div>
              <h3 style={{ fontSize: '16px', fontWeight: '800', color: '#0F172A', marginBottom: '6px' }}>Full Control</h3>
              <p style={{ fontSize: '13px', color: '#64748B', lineHeight: '1.5' }}>
                Know where your money goes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. BUILT FOR REAL LIFE SECTION (Phone Mockup Left + Copy Right)
      ========================================================================= */}
      <section className="about-reallife-section" style={{ maxWidth: '1240px', margin: '0 auto' }}>
        <div className="about-reallife-grid">
          {/* Left Phone Mockup with Royal Cobalt Aura Circle */}
          <div className="reveal-left" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative', padding: '16px 0' }}>
            <div style={{
              position: 'absolute',
              width: '280px',
              height: '280px',
              borderRadius: '50%',
              background: 'radial-gradient(circle at 35% 35%, #60A5FA 0%, #2563EB 58%, rgba(37, 99, 235, 0.1) 100%)',
              opacity: 0.85,
              filter: 'blur(2px)',
              zIndex: 0
            }} />

            <div className="sovra-float-phone" style={{
              position: 'relative',
              zIndex: 1,
              width: '245px',
              maxWidth: '100%',
              borderRadius: '32px',
              padding: '9px',
              background: '#0F172A',
              border: '2px solid rgba(148, 163, 184, 0.35)',
              boxShadow: '0 24px 50px rgba(4, 11, 34, 0.32)'
            }}>
              <div style={{
                borderRadius: '24px',
                background: '#FFFFFF',
                padding: '14px 12px',
                color: '#0F172A'
              }}>
                {/* Phone Status Bar */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', padding: '0 4px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <img src="/sovra-logo.png" alt="Sovra" style={{ width: '15px', height: '15px', objectFit: 'contain' }} />
                    <span style={{ fontSize: '12px', fontWeight: '800', color: '#0F172A' }}>Sovra</span>
                  </div>
                  <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: '#0062FF', color: '#fff', fontSize: '9px', fontWeight: '700', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    UA
                  </div>
                </div>

                {/* Balance Card */}
                <div style={{
                  background: 'linear-gradient(135deg, #040B22 0%, #0A1B44 100%)',
                  borderRadius: '14px',
                  padding: '12px',
                  color: '#fff',
                  marginBottom: '12px'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                    <span style={{ fontSize: '9px', color: '#94A3B8', fontWeight: '600' }}>Total Balance</span>
                    <span style={{ fontSize: '9px', color: '#38BDF8', fontWeight: '700' }}>↑ 12%</span>
                  </div>
                  <div style={{ fontSize: '17px', fontWeight: '900', marginBottom: '6px' }}>₦520,000.00</div>
                  <svg width="100%" height="20" viewBox="0 0 180 24" fill="none">
                    <path d="M0 20 C35 8 65 22 105 10 C135 2 155 15 180 6" stroke="#38BDF8" strokeWidth="2.2" strokeLinecap="round" />
                  </svg>
                </div>

                {/* Activity */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontSize: '10px', fontWeight: '800', color: '#0F172A' }}>Recent Activity</span>
                  <span style={{ fontSize: '9px', fontWeight: '700', color: '#0062FF' }}>See all →</span>
                </div>

                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '8px 10px',
                  borderRadius: '10px',
                  background: '#F8FAFC',
                  border: '1px solid #E2E8F0'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                    <div style={{ width: '18px', height: '18px', borderRadius: '5px', background: '#EF4444', color: '#fff', fontSize: '9px', fontWeight: '900', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>N</div>
                    <div>
                      <div style={{ fontSize: '10px', fontWeight: '700', color: '#0F172A' }}>Netflix</div>
                      <div style={{ fontSize: '8px', color: '#64748B' }}>Today, 8:24 AM</div>
                    </div>
                  </div>
                  <span style={{ fontSize: '10px', fontWeight: '800', color: '#0F172A' }}>-₦15.99</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Copy */}
          <div className="about-reallife-text reveal-right">
            <div style={accentBarStyle} />
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 38px)', fontWeight: '900', color: '#0F172A', letterSpacing: '-0.03em', marginBottom: '12px' }}>
              Built for Real Life
            </h2>
            <p style={{ fontSize: '15px', color: '#475569', lineHeight: '1.7', marginBottom: '26px', maxWidth: '430px' }}>
              From daily spending to long-term goals, Sovra gives you the tools to stay in control, without the stress.
            </p>
            <button
              className="sovra-btn-primary"
              onClick={() => handleLandingSection('features')}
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
              Explore Features <span>→</span>
            </button>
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
              Ready to take control of your money?
            </h3>
            <p style={{ fontSize: '14px', color: 'rgba(255, 255, 255, 0.72)' }}>
              Join Sovra today and start your journey towards a better financial future.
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
