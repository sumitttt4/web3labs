"use client";
import { motion } from 'framer-motion';
import { useTheme } from 'next-themes';
import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Home() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const fadeLeft = {
    hidden: { opacity: 0, x: -60 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const fadeRight = {
    hidden: { opacity: 0, x: 60 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const popIn = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.8, type: "spring", bounce: 0.3 } }
  };

  const containerStagger = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.2, delayChildren: 0.1 } 
    }
  };

  // Ensure appropriate fill colors for specific icons across themes
  const primaryStroke = mounted && theme === 'dark' ? '#67e8f9' : '#008c9e';

  return (
    <div>
      <div className="page-bg"></div>
      
      {/* Navbar Wrapper */}
      <motion.div 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="nav-wrapper"
      >
        <div className="container">
          <nav className="navbar">
            <div className="navbar-left">
              <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <svg className="navbar-logo" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                  <ellipse cx="100.0" cy="68.0" rx="28.8" ry="25.6" fill="none" stroke={primaryStroke} strokeWidth="3" transform="rotate(0.0, 100.0, 68.0)" />
                  <circle cx="100.0" cy="36.0" r="4" fill={primaryStroke} />
                  <ellipse cx="122.6" cy="77.4" rx="28.8" ry="25.6" fill="none" stroke={primaryStroke} strokeWidth="3" transform="rotate(45.0, 122.6, 77.4)" />
                  <circle cx="145.3" cy="54.7" r="4" fill={primaryStroke} />
                  <ellipse cx="132.0" cy="100.0" rx="28.8" ry="25.6" fill="none" stroke={primaryStroke} strokeWidth="3" transform="rotate(90.0, 132.0, 100.0)" />
                  <circle cx="164.0" cy="100.0" r="4" fill={primaryStroke} />
                  <ellipse cx="122.6" cy="122.6" rx="28.8" ry="25.6" fill="none" stroke={primaryStroke} strokeWidth="3" transform="rotate(135.0, 122.6, 122.6)" />
                  <circle cx="145.3" cy="145.3" r="4" fill={primaryStroke} />
                  <ellipse cx="100.0" cy="132.0" rx="28.8" ry="25.6" fill="none" stroke={primaryStroke} strokeWidth="3" transform="rotate(180.0, 100.0, 132.0)" />
                  <circle cx="100.0" cy="164.0" r="4" fill={primaryStroke} />
                  <ellipse cx="77.4" cy="122.6" rx="28.8" ry="25.6" fill="none" stroke={primaryStroke} strokeWidth="3" transform="rotate(225.0, 77.4, 122.6)" />
                  <circle cx="54.7" cy="145.3" r="4" fill={primaryStroke} />
                  <ellipse cx="68.0" cy="100.0" rx="28.8" ry="25.6" fill="none" stroke={primaryStroke} strokeWidth="3" transform="rotate(270.0, 68.0, 100.0)" />
                  <circle cx="36.0" cy="100.0" r="4" fill={primaryStroke} />
                  <ellipse cx="77.4" cy="77.4" rx="28.8" ry="25.6" fill="none" stroke={primaryStroke} strokeWidth="3" transform="rotate(315.0, 77.4, 77.4)" />
                  <circle cx="54.7" cy="54.7" r="4" fill={primaryStroke} />
                  <circle cx="100" cy="100" r="6" fill={primaryStroke} />
                </svg>
                <span className="navbar-brand">Web3labs</span>
              </a>
            </div>
            <div className="nav-links">
              <a href="#earn" className="nav-link">Earn</a>
              <a href="#staking" className="nav-link">Liquid Staking</a>
              <a href="#community" className="nav-link">Community</a>
              <a href="#docs" className="nav-link">Docs</a>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              {mounted && (
                <button 
                  onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                  className="btn btn-ghost btn-sm"
                  style={{ borderRadius: '50%', padding: '12px', border: 'none', background: 'var(--surface)', boxShadow: 'var(--card-shadow)' }}
                  aria-label="Toggle Theme"
                >
                  {theme === 'dark' ? <Sun size={20} color={primaryStroke} /> : <Moon size={20} color={primaryStroke} />}
                </button>
              )}
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#" 
                className="btn btn-filled btn-sm"
                style={{ padding: '12px 24px', fontSize: '14px' }}
              >
                Get App
              </motion.a>
            </div>
          </nav>
        </div>
      </motion.div>

      {/* Hero Section */}
      <section className="container hero">
        <motion.div 
          variants={containerStagger}
          initial="hidden"
          animate="visible"
          className="hero-content"
        >
          <motion.span variants={fadeLeft} className="pre-heading">OUR TEAM WORKS HARD</motion.span>
          <motion.h1 variants={fadeLeft} className="hero-title brand-font">Trusted <br /><span className="accent-curve">Brand</span> In Crypto</motion.h1>
          <motion.p variants={fadeLeft} className="description">Blockchains Will Enable Us To Create Immutable Digital Identity Which Will Revolutionize How We Interact With Each Other And With Machines.</motion.p>

          <motion.div variants={fadeLeft} className="hero-actions">
            <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} href="#" className="btn btn-filled btn-lg">Launch App</motion.a>
            <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} href="#" className="btn btn-ghost btn-lg">Learn More</motion.a>
          </motion.div>

          <motion.div variants={fadeUp} className="social-proof">
            <div className="social-proof-text">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 12L10 17L20 7" stroke="var(--primary)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Joined Intrusted Brand
            </div>
            <div className="avatars">
              <motion.div whileHover={{ y: -5, zIndex: 10 }} className="avatar" style={{ backgroundImage: "url('https://i.pravatar.cc/100?img=32')" }}></motion.div>
              <motion.div whileHover={{ y: -5, zIndex: 10 }} className="avatar" style={{ backgroundImage: "url('https://i.pravatar.cc/100?img=40')" }}></motion.div>
              <motion.div whileHover={{ y: -5, zIndex: 10 }} className="avatar" style={{ backgroundImage: "url('https://i.pravatar.cc/100?img=53')" }}></motion.div>
              <motion.div whileHover={{ y: -5, zIndex: 10 }} className="avatar" style={{ backgroundImage: "url('https://i.pravatar.cc/100?img=68')" }}></motion.div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 100, scale: 0.8 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="hero-graphic"
        >
          <motion.div 
            animate={{ y: [-15, 15, -15] }}
            transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
            className="crystal-container"
          >
            {/* Fail-proof stunning CSS Art Crystal */}
            <svg style={{ position: 'absolute', top: '10%', left: '-20px', filter: 'drop-shadow(0 10px 15px rgba(0, 140, 158, 0.3))' }} width="60" height="60" viewBox="0 0 40 40">
                <circle cx="20" cy="20" r="18" fill="var(--surface)" stroke="var(--primary)" strokeWidth="3"/>
                <text x="12" y="27" fontFamily="Inter" fontWeight="bold" fontSize="20" fill="var(--primary)">₿</text>
            </svg>
            <svg style={{ position: 'absolute', bottom: '20%', right: '-30px', filter: 'drop-shadow(0 10px 15px rgba(0, 140, 158, 0.3))' }} width="70" height="70" viewBox="0 0 50 50">
                <circle cx="25" cy="25" r="22" fill="var(--surface)" stroke="var(--primary)" strokeWidth="3"/>
                <text x="14" y="32" fontFamily="Inter" fontWeight="bold" fontSize="22" fill="var(--primary)">E</text>
            </svg>
            <svg style={{ position: 'absolute', bottom: '-5%', left: '30%', filter: 'drop-shadow(0 10px 15px rgba(0, 140, 158, 0.3))', transform: 'rotate(15deg)' }} width="50" height="50" viewBox="0 0 40 40">
                <circle cx="20" cy="20" r="18" fill="var(--surface)" stroke="var(--primary)" strokeWidth="3"/>
                <text x="12" y="27" fontFamily="Inter" fontWeight="bold" fontSize="20" fill="var(--primary)">S</text>
            </svg>

            {/* Main Crystal body */}
            <svg width="100%" height="100%" viewBox="0 0 200 300" xmlns="http://www.w3.org/2000/svg">
                <style>{`
                  .cryst { fill: var(--surface); stroke: var(--primary); stroke-width: 3; stroke-linejoin: round; }
                  .cryst-dark { fill: rgba(0, 140, 158, 0.05); stroke: var(--primary); stroke-width: 3; stroke-linejoin: round; }
                  [data-theme="dark"] .cryst-dark { fill: rgba(162, 241, 251, 0.1); }
                `}</style>
                <g>
                  <polygon className="cryst" points="100,0 160,120 100,160 40,120"/>
                  <polygon className="cryst-dark" points="100,0 40,120 100,135"/>
                  <polygon className="cryst" points="40,140 100,280 160,140 100,175"/>
                  <polygon className="cryst" points="100,135 160,120 100,160"/>
                  <polygon className="cryst-dark" points="100,140 100,175 40,140"/>
                </g>
            </svg>
          </motion.div>
        </motion.div>
      </section>

      {/* Features Cards Section */}
      <section className="features-section container">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="text-center"
        >
          <span className="pre-heading">OUR TEAM WORKS HARD</span>
          <h2 className="split-title brand-font text-center"><span className="accent-curve" style={{ marginRight: '16px', fontWeight: 700 }}>Control</span>Of Your Crypto</h2>
          <p className="description" style={{ margin: '0 auto' }}>Blockchains Will Enable Us To Create Immutable Digital Identity Which Will Revolutionize How We Interact With Each Other.</p>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={containerStagger}
          className="cards-grid"
        >
          {/* Card 1 */}
          <motion.div variants={popIn} className="feature-card">
            <div className="card-icon">
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"></path>
                    <path d="M12 18V6"></path>
                </svg>
            </div>
            <div className="card-title">Blockchains Will Enable Us To Create Immutable</div>
          </motion.div>

          {/* Card 2 */}
          <motion.div variants={popIn} className="feature-card">
            <div className="card-icon">
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                    <polyline points="3.29 7 12 12 20.71 7"></polyline>
                    <line x1="12" y1="22" x2="12" y2="12"></line>
                </svg>
            </div>
            <div className="card-title">Fiat And Central Bank Create The Industrial Military</div>
          </motion.div>

          {/* Card 3 */}
          <motion.div variants={popIn} className="feature-card">
            <div className="card-icon">
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="12" y1="20" x2="12" y2="10"></line>
                    <line x1="18" y1="20" x2="18" y2="4"></line>
                    <line x1="6" y1="20" x2="6" y2="16"></line>
                </svg>
            </div>
            <div className="card-title">Investing Has The Best Results When You Learn</div>
          </motion.div>
        </motion.div>
      </section>

      {/* Network Section 1 */}
      <section className="split-section container">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeLeft}
          className="split-text"
        >
          <span className="pre-heading">DIGITAL SYSTEM FOR CRYPTO</span>
          <h2 className="split-title brand-font">Peer-To-Peer <span className="accent-curve">Digital</span><br />Currency</h2>
          <p className="description">Our Team Works Hard To Help You Piece Ideas Together Getting Started On Advertising Aspect Of The Project You&apos;re Working On. Whether It Be For School, A Charity Organization.</p>
          <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} href="#" className="btn btn-filled btn-lg">Learn More</motion.a>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeRight}
          className="split-graphic"
        >
            <div className="network-hex">
                <svg className="connection-lines" viewBox="0 0 400 400">
                    <g stroke="var(--border-main)" strokeWidth="3" strokeDasharray="8 8" fill="none">
                        <line x1="200" y1="200" x2="200" y2="40" />
                        <line x1="200" y1="200" x2="360" y2="120" />
                        <line x1="200" y1="200" x2="360" y2="280" />
                        <line x1="200" y1="200" x2="200" y2="360" />
                        <line x1="200" y1="200" x2="40" y2="280" />
                        <line x1="200" y1="200" x2="40" y2="120" />
                    </g>
                </svg>
                <div className="hex-node node-top">💻</div>
                <div className="hex-node node-top-right">📱</div>
                <div className="hex-node node-bottom-right">💻</div>
                <div className="hex-node node-bottom">📱</div>
                <div className="hex-node node-bottom-left">💻</div>
                <div className="hex-node node-top-left">📱</div>

                <div className="hex-center">
                    <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"></path>
                        <path d="M3 5v14a2 2 0 0 0 2 2h16v-5"></path>
                        <path d="M18 12a2 2 0 0 0 0 4h4v-4Z"></path>
                    </svg>
                </div>
            </div>
        </motion.div>
      </section>

      {/* Network Section 2 (Reversed) */}
      <section className="split-section container reverse">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeRight}
          className="split-text"
        >
          <span className="pre-heading">BEST SECURED IN THE WORLD</span>
          <h2 className="split-title brand-font">The Most <span className="accent-curve">Secured</span><br />Ever Currency</h2>
          <p className="description">Our Team Works Hard To Help You Piece Ideas Together Getting Started On Advertising Aspect Of The Project You&apos;re Working On. Whether It Be For School, A Charity Organization.</p>
          <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} href="#" className="btn btn-filled btn-lg">Learn More</motion.a>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeLeft}
          className="split-graphic"
        >
            <div className="network-hex">
                <svg className="connection-lines" viewBox="0 0 400 400">
                    <g stroke="var(--border-main)" strokeWidth="3" strokeDasharray="8 8" fill="none">
                        <line x1="200" y1="200" x2="200" y2="40" />
                        <line x1="200" y1="200" x2="360" y2="120" />
                        <line x1="200" y1="200" x2="360" y2="280" />
                        <line x1="200" y1="200" x2="200" y2="360" />
                        <line x1="200" y1="200" x2="40" y2="280" />
                        <line x1="200" y1="200" x2="40" y2="120" />
                    </g>
                </svg>
                <div className="hex-node node-top"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg></div>
                <div className="hex-node node-top-right"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg></div>
                <div className="hex-node node-bottom-right"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg></div>
                <div className="hex-node node-bottom"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg></div>
                <div className="hex-node node-bottom-left"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg></div>
                <div className="hex-node node-top-left"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg></div>

                <div className="hex-center">
                    <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                        <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                    </svg>
                </div>
            </div>
        </motion.div>
      </section>

      {/* Ticker Section */}
      <section className="ticker-section container">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="text-center"
        >
          <span className="pre-heading">SECURED DIGITAL MONEY</span>
          <h2 className="split-title brand-font text-center">Use <span className="accent-curve">Money</span> With Confidence</h2>
          <p className="description" style={{ margin: '0 auto' }}>Some Twins Create Their Own Language Known As &quot;Cryptophasis&quot; That Only They Can Understand! Cryptocurrency And Blockchain</p>
        </motion.div>

        {/* Ticker Grid */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={containerStagger}
          className="ticker-grid"
        >
          {/* Avalanche Card */}
          <motion.div variants={fadeUp} whileHover={{ y: -5, scale: 1.03 }} className="ticker-card">
            <div className="ticker-top">
              <div className="ticker-icon" style={{ background: 'rgba(239,68,68,0.15)', color: '#ef4444' }}>A</div>
              <div className="ticker-info">
                <h4>Avalanche</h4>
                <div className="ticker-symbol">AVAX <span className="ticker-change change-up">↑ 1.24 %</span></div>
              </div>
            </div>
            <div className="ticker-bottom">
              <div className="ticker-supply-label">Total Supply</div>
              <div className="ticker-price">$567,1427</div>
            </div>
          </motion.div>

          {/* Bitcoin Card */}
          <motion.div variants={fadeUp} whileHover={{ y: -5, scale: 1.03 }} className="ticker-card">
            <div className="ticker-top">
              <div className="ticker-icon" style={{ background: 'rgba(245,158,11,0.15)', color: '#f59e0b' }}>₿</div>
              <div className="ticker-info">
                <h4>Bitcoin</h4>
                <div className="ticker-symbol">BTC <span className="ticker-change change-up">↑ 3.86 %</span></div>
              </div>
            </div>
            <div className="ticker-bottom">
              <div className="ticker-supply-label">Total Supply</div>
              <div className="ticker-price">$300,1455</div>
            </div>
          </motion.div>

          {/* Ethereum Card */}
          <motion.div variants={fadeUp} whileHover={{ y: -5, scale: 1.03 }} className="ticker-card">
            <div className="ticker-top">
              <div className="ticker-icon" style={{ background: 'rgba(59,130,246,0.15)', color: '#3b82f6' }}>⟠</div>
              <div className="ticker-info">
                <h4>Ethereum</h4>
                <div className="ticker-symbol">ETH <span className="ticker-change change-down">↓ 1.72 %</span></div>
              </div>
            </div>
            <div className="ticker-bottom">
              <div className="ticker-supply-label">Total Supply</div>
              <div className="ticker-price">$286,9213</div>
            </div>
          </motion.div>

          {/* Tether Card */}
          <motion.div variants={fadeUp} whileHover={{ y: -5, scale: 1.03 }} className="ticker-card">
            <div className="ticker-top">
              <div className="ticker-icon" style={{ background: 'rgba(16,185,129,0.15)', color: '#10b981' }}>₮</div>
              <div className="ticker-info">
                <h4>Tether</h4>
                <div className="ticker-symbol">USDT <span className="ticker-change change-up">↑ 0.43 %</span></div>
              </div>
            </div>
            <div className="ticker-bottom">
              <div className="ticker-supply-label">Total Supply</div>
              <div className="ticker-price">$273,5874</div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="footer-modern">
        <div className="container footer-grid">
          {/* Col 1 */}
          <div className="footer-col">
            <div className="footer-logo">
              <svg width="24" height="24" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                <ellipse cx="100.0" cy="68.0" rx="28.8" ry="25.6" fill="none" stroke={primaryStroke} strokeWidth="3" />
                <circle cx="100.0" cy="36.0" r="4" fill={primaryStroke} />
                <circle cx="100" cy="100" r="6" fill={primaryStroke} />
              </svg>
              <span className="navbar-brand">Web3labs</span>
            </div>
            <p className="footer-desc">Every Tree In The Forest Knows About Creating Value And Reciprocity And About Stewardship.</p>
          </div>

          {/* Col 2 */}
          <div className="footer-col">
            <h5>Resources</h5>
            <a href="#" className="footer-link">Discord</a>
            <a href="#" className="footer-link">Telegram</a>
            <a href="#" className="footer-link">Twitter</a>
            <a href="#" className="footer-link">YouTube</a>
          </div>

          {/* Col 3 */}
          <div className="footer-col">
            <h5>Company</h5>
            <a href="#" className="footer-link">Docs</a>
            <a href="#" className="footer-link">GitHub</a>
            <a href="#" className="footer-link">Legal Disclaimer</a>
            <a href="#" className="footer-link">Logos & Guidelines</a>
          </div>

          {/* Col 4 */}
          <div className="footer-col" style={{ maxWidth: '300px' }}>
            <h5>Subscribe To Our Newsletter</h5>
            <div className="footer-subscribe">
              <input type="email" placeholder="Enter your email" />
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="btn btn-filled btn-sm">Send</motion.button>
            </div>
            <div className="footer-socials">
              <motion.div whileHover={{ scale: 1.1, y: -2 }} className="social-icon">f</motion.div>
              <motion.div whileHover={{ scale: 1.1, y: -2 }} className="social-icon">t</motion.div>
              <motion.div whileHover={{ scale: 1.1, y: -2 }} className="social-icon">in</motion.div>
              <motion.div whileHover={{ scale: 1.1, y: -2 }} className="social-icon">X</motion.div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
