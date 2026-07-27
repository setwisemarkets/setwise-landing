"use client";

import { useEffect, useState } from "react";

const assets = [
  { ticker: "GOLD", name: "Tokenized gold", weight: "34%", color: "#75ddff" },
  { ticker: "SPY", name: "S&P 500", weight: "27%", color: "#bdd9e6" },
  { ticker: "OIL", name: "Crude oil", weight: "21%", color: "#708895" },
  { ticker: "USDC", name: "Cash reserve", weight: "18%", color: "#40515b" },
];

function Mark({ small = false }: { small?: boolean }) {
  return (
    <span className={small ? "mark mark-small" : "mark"} aria-hidden="true">
      <i>{"{"}</i><b>s</b><i>{"}"}</i>
    </span>
  );
}

export default function Home() {
  const [navOpen, setNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main>
      <header className={scrolled ? "site-header is-scrolled" : "site-header"}>
        <a className="brand" href="#top" aria-label="Setwise home">
          <Mark small />
          <span>setwise</span>
        </a>
        <button
          className="menu-button"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={navOpen}
          onClick={() => setNavOpen(!navOpen)}
        >
          <span />
          <span />
        </button>
        <nav className={navOpen ? "nav-links open" : "nav-links"}>
          <a href="#how" onClick={() => setNavOpen(false)}>How it works</a>
          <a href="#portfolios" onClick={() => setNavOpen(false)}>Portfolios</a>
          <a href="#why" onClick={() => setNavOpen(false)}>Why Setwise</a>
          <a className="nav-cta" href="#access" onClick={() => setNavOpen(false)}>
            Get early access <span>↗</span>
          </a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-glow" />
        <div className="eyebrow"><span /> TOKENIZED PORTFOLIOS, ONCHAIN</div>
        <h1>One token.<br /><em>A world of assets.</em></h1>
        <p className="hero-copy">
          Build, buy and trade self-rebalancing portfolios of tokenized stocks,
          commodities and crypto—all in a single transaction.
        </p>
        <div className="hero-actions">
          <a className="button primary" href="#access">Join the waitlist <span>↗</span></a>
          <a className="text-link" href="#how">See how it works <span>↓</span></a>
        </div>

        <div className="portfolio-wrap" aria-label="Example balanced portfolio">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="portfolio-card">
            <div className="card-top">
              <div>
                <span className="micro-label">SETWISE PORTFOLIO</span>
                <h2>Global Balance</h2>
              </div>
              <span className="live-pill"><i /> LIVE</span>
            </div>
            <div className="card-value">
              <div><span>SWGB</span><strong>$104.82</strong></div>
              <span className="positive">+8.42%</span>
            </div>
            <div className="allocation-bar">
              {assets.map((asset) => (
                <i key={asset.ticker} style={{ width: asset.weight, background: asset.color }} />
              ))}
            </div>
            <div className="asset-list">
              {assets.map((asset) => (
                <div className="asset-row" key={asset.ticker}>
                  <span className="asset-dot" style={{ background: asset.color }} />
                  <strong>{asset.ticker}</strong>
                  <span>{asset.name}</span>
                  <b>{asset.weight}</b>
                </div>
              ))}
            </div>
            <div className="card-foot">
              <span>Auto-rebalances monthly</span>
              <span>4 assets</span>
            </div>
          </div>
          <div className="float-chip chip-one"><span>↻</span> REBALANCED</div>
          <div className="float-chip chip-two"><span>+</span> 1 TOKEN</div>
        </div>
        <div className="scroll-cue"><span>SCROLL TO EXPLORE</span><i /></div>
      </section>

      <section className="manifesto">
        <span className="section-no">01 / THE IDEA</span>
        <p>
          The best portfolios shouldn&apos;t require ten trades, constant
          monitoring, or a spreadsheet. <strong>Setwise turns an entire
          strategy into one liquid token.</strong>
        </p>
      </section>

      <section className="how section-shell" id="how">
        <div className="section-heading">
          <span className="section-no">02 / HOW IT WORKS</span>
          <h2>From an idea to a<br />portfolio in minutes.</h2>
        </div>
        <div className="steps">
          <article>
            <span className="step-number">01</span>
            <div className="step-icon">
              <i /><i /><i />
            </div>
            <h3>Choose your exposure</h3>
            <p>Select a ready-made portfolio or combine tokenized stocks, commodities and crypto into your own set.</p>
          </article>
          <article>
            <span className="step-number">02</span>
            <div className="step-icon rings"><i /><i /><i /></div>
            <h3>Buy one token</h3>
            <p>Enter with USDC or any supported asset. Setwise handles the underlying trades in a single transaction.</p>
          </article>
          <article>
            <span className="step-number">03</span>
            <div className="step-icon rebalance"><i>↻</i></div>
            <h3>Stay in balance</h3>
            <p>Your token keeps its target allocation automatically, so your strategy stays on track without manual trades.</p>
          </article>
        </div>
      </section>

      <section className="portfolio-section section-shell" id="portfolios">
        <div className="section-heading row-heading">
          <div>
            <span className="section-no">03 / SAMPLE PORTFOLIOS</span>
            <h2>Built for the way<br />you see the world.</h2>
          </div>
          <p>Curated strategies spanning real-world assets and digital markets. Transparent, liquid and always onchain.</p>
        </div>
        <div className="portfolio-grid">
          <PortfolioTile
            code="SWGB"
            title="Global Balance"
            description="A resilient, all-weather mix of stocks, gold, oil and cash."
            returnValue="+8.42%"
            colors={["#67dcff", "#bedce8", "#718a96", "#40515b"]}
            mix="34 / 27 / 21 / 18"
          />
          <PortfolioTile
            code="SWTK"
            title="Future Tech"
            description="Focused exposure to semiconductors, AI and digital infrastructure."
            returnValue="+16.08%"
            colors={["#67dcff", "#7caec1", "#526e7a"]}
            mix="45 / 35 / 20"
          />
          <PortfolioTile
            code="SWHR"
            title="Hard Assets"
            description="A real-asset hedge built from gold, silver and energy."
            returnValue="+11.76%"
            colors={["#d6e9ee", "#91b8c7", "#486876"]}
            mix="40 / 30 / 30"
          />
        </div>
        <p className="disclaimer">Illustrative portfolios and performance only. Not investment advice.</p>
      </section>

      <section className="why section-shell" id="why">
        <div className="why-visual" aria-hidden="true">
          <div className="big-mark"><Mark /></div>
          <div className="axis axis-x" /><div className="axis axis-y" />
          <span className="axis-label label-a">DIVERSIFIED</span>
          <span className="axis-label label-b">LIQUID</span>
          <span className="axis-label label-c">ONCHAIN</span>
        </div>
        <div className="why-copy">
          <span className="section-no">04 / WHY SETWISE</span>
          <h2>More portfolio.<br />Less friction.</h2>
          <div className="benefit">
            <b>01</b><div><h3>Trade the whole idea</h3><p>Buy or sell complete portfolios without managing every underlying asset yourself.</p></div>
          </div>
          <div className="benefit">
            <b>02</b><div><h3>Liquidity, unified</h3><p>One interface connects fragmented tokenized asset markets into portfolios people can actually use.</p></div>
          </div>
          <div className="benefit">
            <b>03</b><div><h3>Transparent by design</h3><p>Holdings, weights and rebalances are visible onchain. No black boxes, no hidden composition.</p></div>
          </div>
        </div>
      </section>

      <section className="access" id="access">
        <span className="section-no">EARLY ACCESS</span>
        <h2>The next generation of<br /><em>portfolio investing.</em></h2>
        <p>Be first to know when Setwise goes live.</p>
        {submitted ? (
          <div className="success-message"><span>✓</span> You&apos;re on the early access list.</div>
        ) : (
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (email) setSubmitted(true);
            }}
          >
            <label className="sr-only" htmlFor="email">Email address</label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your email address"
            />
            <button type="submit">Join the waitlist <span>↗</span></button>
          </form>
        )}
        <span className="form-note">Product updates only. No noise.</span>
      </section>

      <footer>
        <a className="brand" href="#top"><Mark small /><span>setwise</span></a>
        <p>Tokenized portfolios, made simple.</p>
        <div><a href="#how">How it works</a><a href="#portfolios">Portfolios</a><a href="#access">Early access</a></div>
        <span>© 2026 Setwise</span>
      </footer>
    </main>
  );
}

function PortfolioTile({
  code, title, description, returnValue, colors, mix,
}: {
  code: string;
  title: string;
  description: string;
  returnValue: string;
  colors: string[];
  mix: string;
}) {
  return (
    <article className="portfolio-tile">
      <div className="tile-top"><span>{code}</span><b>{returnValue}</b></div>
      <div className="tile-chart">
        {colors.map((color, index) => (
          <i key={color} style={{ background: color, height: `${42 + index * 18}%` }} />
        ))}
        <span className="chart-line" />
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="tile-foot"><span>ALLOCATION</span><b>{mix}</b></div>
    </article>
  );
}
