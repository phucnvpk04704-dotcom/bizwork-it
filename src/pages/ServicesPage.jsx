import { useState } from "react";
import { ArrowUpRight, ArrowDownRight, Check, ChevronDown, Database, Monitor, Network, Server, ShieldCheck, Wifi, Wrench, Cloud, Activity, Cpu } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading";

function ServicesEcosystemScene({ lang }) {
  return (
    <div className="srv-stage" aria-label="3D Services & IT Capabilities Scene">
      <div className="srv-floor-grid" />
      <div className="srv-glow-aura" />
      <div className="srv-orbit-ring ring-outer" />
      <div className="srv-orbit-ring ring-inner" />

      {/* 3D Isometric Central Matrix Core */}
      <div className="srv-isometric-core">
        <div className="srv-core-cube">
          <div className="srv-cube-top">
            <span className="srv-top-led" />
            <span className="srv-top-tag">SERVICE MATRIX // 04</span>
          </div>
          <div className="srv-cube-icon-grid">
            <div className="srv-mini-tile tile-os"><Monitor size={20} /></div>
            <div className="srv-mini-tile tile-net"><Network size={20} /></div>
            <div className="srv-mini-tile tile-data"><Database size={20} /></div>
            <div className="srv-mini-tile tile-ops"><Wrench size={20} /></div>
          </div>
          <b className="srv-core-title">BIZWORK-IT</b>
          <small className="srv-core-sub">CAPABILITY SUITE</small>
          <div className="srv-core-bars">
            <span className="active" /><span className="active" /><span className="active" /><span className="active" />
          </div>
        </div>
      </div>

      {/* Floating 3D Service Domain Nodes */}
      <div className="srv-3d-node node-endpoints">
        <Monitor size={16} />
        <div>
          <b>ENDPOINTS & OS</b>
          <small>Windows · Linux</small>
        </div>
      </div>

      <div className="srv-3d-node node-network">
        <Network size={16} />
        <div>
          <b>CONNECTIVITY</b>
          <small>LAN · Wi-Fi · VPN</small>
        </div>
      </div>

      <div className="srv-3d-node node-data">
        <Database size={16} />
        <div>
          <b>DATA SYSTEMS</b>
          <small>Backup · Recovery</small>
        </div>
      </div>

      {/* Live Operational Capability Badge */}
      <div className="srv-status-badge">
        <i className="status-pulse-dot" />
        <span>{lang === "vi" ? "SẴN SÀNG TRIỂN KHAI CHO SMBs" : "READY FOR SMB DEPLOYMENT"}</span>
      </div>
    </div>
  );
}

const icons = [Monitor, Network, Database, Wrench];
const labels = ["01 / ENDPOINTS", "02 / CONNECTIVITY", "03 / DATA SYSTEMS", "04 / IT OPERATIONS"];

export default function ServicesPage({ t, lang }) {
  const [active, setActive] = useState(0);
  const selected = t.services.cards[active];
  const ActiveIcon = icons[active];

  return (
    <main className="inner-page services-redesign">
      <section className="services-hero-3d">
        <div className="services-hero-grid-bg" />
        <div className="services-hero-inner">
          <div className="services-hero-copy">
            <div className="services-hero-meta">
              <span className="section-index">03 / CAPABILITIES & SERVICES</span>
              <span className="chapter-divider" />
              <span className="chapter-region">4 CORE PILLARS</span>
            </div>
            <span className="hero-eyebrow">
              <i className="pulse-dot" /> {t.services.eyebrow}
            </span>
            <h1 className="services-hero-title">{t.services.title}</h1>
            <p className="services-hero-lead">{t.services.lead}</p>

            {/* 3D Capability / Domain Metric Chips */}
            <div className="services-hero-metrics">
              <div className="hero-metric-chip">
                <strong>01</strong>
                <span>{lang === "vi" ? "Thiết bị & Hệ điều hành" : "Endpoints & OS"}</span>
              </div>
              <div className="hero-metric-chip">
                <strong>02</strong>
                <span>{lang === "vi" ? "Mạng & Kết nối nội bộ" : "Network & Connectivity"}</span>
              </div>
              <div className="hero-metric-chip">
                <strong>03</strong>
                <span>{lang === "vi" ? "Dữ liệu & Sao lưu" : "Data & Backup"}</span>
              </div>
              <div className="hero-metric-chip">
                <strong>04</strong>
                <span>{lang === "vi" ? "Quản trị IT vận hành" : "Managed IT Operations"}</span>
              </div>
            </div>

            <div className="services-hero-actions">
              <a href="#service-explorer" className="button button-primary">
                {lang === "vi" ? "Khám phá chi tiết năng lực" : "Explore capabilities"}
                <ArrowDownRight size={16} />
              </a>
              <Link to={`/${lang}/contact`} className="button button-secondary">
                {t.nav.cta}
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>

          <div className="services-hero-visual">
            <ServicesEcosystemScene lang={lang} />
          </div>
        </div>

        <div className="services-hero-bottom">
          <span>CAPABILITY INDEX / 04</span>
          <span>WINDOWS · LINUX · NETWORK · DATA · MANAGED IT</span>
        </div>
      </section>

      <section className="service-explorer" id="service-explorer">
        <div className="service-explorer-heading">
          <span className="section-index">SELECT A CAPABILITY</span>
          <h2>{lang === "vi" ? "Khám phá phạm vi hỗ trợ" : "Explore our support capabilities"}</h2>
          <p>{lang === "vi" ? "Chọn một nhóm dịch vụ để xem phạm vi hỗ trợ và các công việc trọng tâm." : "Choose a service area to review its scope and key support activities."}</p>
        </div>
        <div className="service-explorer-layout">
          <div className="service-selector" role="tablist" aria-label={lang === "vi" ? "Nhóm dịch vụ" : "Service areas"}>
            {t.services.cards.map((card, i) => {
              const Icon = icons[i];
              return (
                <button
                  key={card.title}
                  role="tab"
                  aria-selected={active === i}
                  className={`service-tab ${active === i ? "active" : ""}`}
                  onClick={() => setActive(i)}
                >
                  <span className="service-tab-number">0{i + 1}</span>
                  <Icon />
                  <span className="service-tab-copy">
                    <b>{card.title}</b>
                    <small>{labels[i]}</small>
                  </span>
                  <ArrowUpRight />
                </button>
              );
            })}
          </div>
          <article className="service-detail" role="tabpanel">
            <div className="service-detail-top">
              <span>{selected.tag}</span>
              <span>0{active + 1} / 04</span>
            </div>
            <div className="service-detail-icon"><ActiveIcon size={32} /></div>
            <h3>{selected.title}</h3>
            <p className="service-detail-intro">{selected.body}</p>
            <div className="service-detail-scope">
              <b>{lang === "vi" ? "PHẠM VI HỖ TRỢ TRỌNG TÂM" : "KEY SUPPORT SCOPE"}</b>
              <ul>{selected.bullets.map(item => <li key={item}><Check size={16} />{item}</li>)}</ul>
            </div>
            <Link className="button button-primary" to={`/${lang}/contact`}>
              {lang === "vi" ? "Trao đổi về dịch vụ này" : "Discuss this service"}
              <ArrowUpRight size={16} />
            </Link>
            <div className="service-detail-watermark">BIZWORK</div>
          </article>
        </div>
      </section>

      <section className="roi-section service-roi">
        <div className="roi-layout">
          <div className="roi-copy">
            <span className="eyebrow-pill">{lang === "vi" ? "GIẢI PHÁP — VẬN HÀNH QUẢN TRỊ" : "SOLUTION — IT OPERATIONS"}</span>
            <h2>{t.services.roiTitle}</h2>
            <h3>{t.services.roiSubtitle}</h3>
            <blockquote>{t.services.roiQuote}</blockquote>
            <p>{t.services.roiBody}</p>
            <Link className="button button-primary" to={`/${lang}/contact`}>{t.common.contact}<ArrowUpRight size={16} /></Link>
          </div>
          <div className="roi-points">
            {t.services.roiPoints.map((p, i) => (
              <article key={p}>
                <span>0{i + 1}</span>
                <div>
                  <h4>{p}</h4>
                  <p>{t.home.roiBody}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block process-section">
        <SectionHeading eyebrow={lang === "vi" ? "CÁCH THỨC PHỐI HỢP" : "HOW WE WORK"} title={t.services.processTitle} align="center" />
        <div className="process-grid">
          {t.services.process.map(([n, h, b]) => (
            <article key={n}>
              <span>{n}</span>
              <h3>{h}</h3>
              <p>{b}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block faq-section">
        <SectionHeading eyebrow="FAQ" title={t.services.faqTitle} align="center" />
        <div className="faq-list">
          {t.services.faqs.map((f, i) => (
            <details key={f[0]} open={i === 0}>
              <summary>{f[0]}<ChevronDown size={17} /></summary>
              <p>{f[1]}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="closing-cta">
        <h2>{t.home.ctaTitle}</h2>
        <p>{t.home.ctaBody}</p>
        <Link className="button button-primary" to={`/${lang}/contact`}>{t.nav.cta}<ArrowUpRight size={16} /></Link>
      </section>
    </main>
  );
}
