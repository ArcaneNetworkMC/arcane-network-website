
import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  Check,
  Copy,
  Globe,
  Menu,
  Sparkles,
  X,
  ChevronRight,
} from "lucide-react";
import "./styles.css";

const SERVER_IP = "play.arcane.net";
const SERVER_VERSION = "26.3";

const founders = [
  {
    name: "Cukkyy_",
    role: "FOUNDER",
    skin: "https://mc-heads.net/body/Cukkyy_/180",
  },
  {
    name: "CCaj6ep",
    role: "FOUNDER",
    skin: "https://mc-heads.net/body/CCaj6ep/180",
  },
];

const rules = [
  ["Be respectful", "Treat other players with respect. Harassment, hate speech and targeted abuse are not allowed."],
  ["No cheating", "Hacked clients, unfair advantages, exploits and malicious modifications are prohibited."],
  ["No griefing", "Respect other players' builds, claims and belongings."],
  ["Keep chat appropriate", "No spam, advertising, threats or disruptive behaviour."],
  ["Play fair", "Do not exploit bugs or abuse server mechanics. Report issues to staff."],
];

export default function App() {
  const [copied, setCopied] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const copyIP = async () => {
    try {
      await navigator.clipboard.writeText(SERVER_IP);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt("Copy the server IP:", SERVER_IP);
    }
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
      <div className="site-shell">
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />

        <header className="navbar">
          <div className="nav-inner">
            <button
                className="brand"
                onClick={() => scrollTo("home")}
                aria-label="Arcane Network home"
            >
              <img className="brand-image" src="/images/arcane-icon.png" alt="" />
              <span>ARCANE <b>NETWORK</b></span>
            </button>

            <nav className={mobileOpen ? "nav-links nav-open" : "nav-links"}>
              <button onClick={() => scrollTo("founders")}>FOUNDERS</button>
              <button onClick={() => scrollTo("join")}>JOIN</button>
              <button onClick={() => scrollTo("rules")}>RULES</button>
            </nav>

            <div className="nav-actions">
              <button className="button button-small" onClick={copyIP}>
                {copied ? <Check size={15} /> : <span className="play-triangle">▶</span>}
                {copied ? "COPIED!" : SERVER_IP}
              </button>
            </div>

            <button
                className="mobile-toggle"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle navigation"
            >
              {mobileOpen ? <X /> : <Menu />}
            </button>
          </div>
        </header>

        <main>
          <section className="hero" id="home">
            <div className="hero-stars" />
            <div className="hero-content">
              <div className="hero-emblem">
                <div className="emblem-glow" />
                <img
                    className="hero-logo"
                    src="/images/arcane-icon.png"
                    alt="Arcane Network emblem"
                />
              </div>

              <div className="eyebrow">WELCOME TO THE NETWORK</div>
              <h1>
                ARCANE
                <br />
                <span>NETWORK</span>
              </h1>

              <p className="hero-description" />

              <button className="button hero-button" onClick={copyIP}>
                <span className="play-triangle">▶</span>
                {copied ? "IP COPIED!" : SERVER_IP}
              </button>
              <div className="copy-hint">
                {copied ? "READY TO JOIN!" : "CLICK TO COPY THE SERVER IP"}
              </div>

              <div className="hero-tags">
                <span>SMP</span>
                <span>JAVA + BEDROCK</span>
                <span>VERSION {SERVER_VERSION}</span>
              </div>
            </div>

            <button
                className="scroll-cue"
                onClick={() => scrollTo("founders")}
                aria-label="Scroll to founders section"
            >
              <span>DISCOVER ARCANE</span>
              <ArrowDown size={15} />
            </button>
          </section>

          <section className="intro-section section-pad" id="founders">
            <div className="section-heading">
              <div className="eyebrow">THE PEOPLE BEHIND ARCANE</div>
              <h2>FOUNDERS</h2>
              <p>
                The people who brought Arcane Network to life.
                Meet the founders behind the community.
              </p>
            </div>

            <div className="founder-grid">
              {founders.map((founder) => (
                  <article className="founder-card" key={founder.name}>
                    <div className="founder-skin-wrap">
                      <img
                          className="founder-skin"
                          src={founder.skin}
                          alt={`${founder.name} Minecraft skin`}
                      />
                    </div>
                    <div className="founder-info">
                      <span className="founder-role">{founder.role}</span>
                      <h3>{founder.name}</h3>
                      <span className="founder-server">ARCANE NETWORK</span>
                    </div>
                  </article>
              ))}
            </div>

            <div className="hub-banner">
              <div className="hub-shade" />
              <div className="hub-content">
                <span className="world-label">THE ARCANE NETWORK</span>
                <h3>
                  WELCOME TO
                  <br />
                  <span>THE HUB.</span>
                </h3>
                <p>Your journey into Arcane begins here.</p>
                <button className="text-button" onClick={() => scrollTo("join")}>
                  HOW TO JOIN <ArrowRight size={16} />
                </button>
              </div>
              <span className="hub-coordinate">ARCANE // HUB</span>
            </div>
          </section>

          <section className="join-section section-pad" id="join">
            <div className="join-glow" />
            <div className="section-heading">
              <div className="eyebrow">YOUR ADVENTURE STARTS HERE</div>
              <h2>READY TO JOIN?</h2>
              <p>Bring your friends. Pick your direction. Make the world yours.</p>
            </div>

            <div className="join-card">
              <div className="join-card-top">
                <div className="join-icon">
                  <Globe size={26} />
                </div>
                <div>
                  <span className="eyebrow">SERVER ADDRESS</span>
                  <h3>PLAY WITH US</h3>
                </div>
              </div>

              <div className="ip-copy-box">
                <span>{SERVER_IP}</span>
                <button onClick={copyIP}>
                  {copied ? <Check /> : <Copy />}
                  {copied ? "COPIED" : "COPY IP"}
                </button>
              </div>

              <div className="join-details">
                <div>
                  <span>EDITION</span>
                  <b>Java & Bedrock</b>
                </div>
                <div>
                  <span>VERSION</span>
                  <b>{SERVER_VERSION}</b>
                </div>
                <div>
                  <span>GAMEMODE</span>
                  <b>Survival SMP</b>
                </div>
              </div>

              <p className="join-note">
                Make sure your game is running a supported version before connecting.
              </p>
            </div>
          </section>

          <section className="rules-section section-pad" id="rules">
            <div className="section-heading">
              <div className="eyebrow">KEEP IT FAIR</div>
              <h2>THE RULES</h2>
              <p>A great community starts with players who respect each other.</p>
            </div>

            <div className="rules-list">
              {rules.map(([title, text], index) => (
                  <article className="rule-row" key={title}>
                    <span className="rule-number">0{index + 1}</span>
                    <div>
                      <h3>{title}</h3>
                      <p>{text}</p>
                    </div>
                    <ChevronRight size={18} />
                  </article>
              ))}
            </div>
          </section>

          <section className="community-section">
            <div className="community-inner">
              <Sparkles size={25} />
              <div>
                <div className="eyebrow">THE COMMUNITY</div>
                <h2>YOUR STORY IS WAITING.</h2>
                <p>Find your people. Build your legacy. Welcome to Arcane.</p>
              </div>
              <a
                  className="button community-button"
                  href="https://discord.com"
                  target="_blank"
                  rel="noreferrer"
              >
                JOIN THE COMMUNITY <ArrowRight size={16} />
              </a>
            </div>
          </section>
        </main>

        <footer className="footer">
          <button className="brand footer-brand" onClick={() => scrollTo("home")}>
            <img className="brand-image" src="/images/arcane-icon.png" alt="" />
            <span>ARCANE <b>NETWORK</b></span>
          </button>
          <span className="footer-copy">
          © {new Date().getFullYear()} ARCANE NETWORK. ALL RIGHTS RESERVED.
        </span>
          <button className="back-top" onClick={() => scrollTo("home")}>
            BACK TO TOP ↑
          </button>
        </footer>
      </div>
  );
}
