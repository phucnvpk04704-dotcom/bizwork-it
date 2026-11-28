import { ArrowUpRight, Building2, CheckCircle2, Globe2, ShieldCheck, Compass, Layers3, Cpu, Server, Activity } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading";

function SingaporeEnterpriseScene({ lang }) {
  return (
    <div className="sg-stage" aria-label="3D Singapore Enterprise IT Architecture Scene">
      <div className="sg-floor-grid" />
      <div className="sg-glow-aura" />
      <div className="sg-orbit-ring ring-outer" />
      <div className="sg-orbit-ring ring-inner" />

      {/* 3D Isometric Headquarters Hub */}
      <div className="sg-isometric-hub">
        <div className="sg-core-tower">
          <div className="sg-tower-head">
            <span className="sg-head-led" />
            <span className="sg-head-label">BIZWORK-IT // CORE</span>
          </div>
          <div className="sg-tower-icon-box">
            <Building2 size={38} />
          </div>
          <b className="sg-tower-name">BIZWORK</b>
          <small className="sg-tower-sub">SINGAPORE PTE LTD</small>
          <div className="sg-tower-matrix">
            <span className="active" /><span className="active" /><span className="active" /><span />
          </div>
        </div>
      </div>

      {/* Floating 3D Holographic Nodes */}
      <div className="sg-3d-node node-sg">
        <Globe2 size={16} />
        <div>
          <b>SINGAPORE HQ</b>
          <small>1°17' N / 103°50' E</small>
        </div>
      </div>

      <div className="sg-3d-node node-smb">
        <ShieldCheck size={16} />
        <div>
          <b>100% SMB TAILORED</b>
          <small>{lang === "vi" ? "Độc lập công nghệ" : "Vendor Independent"}</small>
        </div>
      </div>

      <div className="sg-3d-node node-cloud">
        <Layers3 size={16} />
        <div>
          <b>HYBRID & INFRA</b>
          <small>{lang === "vi" ? "Hạ tầng ổn định" : "Stable Infrastructure"}</small>
        </div>
      </div>

      {/* Live Operational Status */}
      <div className="sg-status-badge">
        <i className="status-pulse-dot" />
        <span>{lang === "vi" ? "ĐANG VẬN HÀNH TẠI SINGAPORE" : "ACTIVE OPERATING IN SINGAPORE"}</span>
      </div>
    </div>
  );
}

export default function AboutPage({ t, lang }) {
  return (
    <main className="inner-page about-redesign">
      <section className="about-hero-3d">
        <div className="about-hero-grid-bg" />
        <div className="about-hero-inner">
          <div className="about-hero-copy">
            <div className="about-hero-meta">
              <span className="section-index">02 / ABOUT US</span>
              <span className="chapter-divider" />
              <span className="chapter-region">SINGAPORE</span>
            </div>
            <span className="hero-eyebrow">
              <i className="pulse-dot" /> {t.about.eyebrow}
            </span>
            <h1 className="about-hero-title">{t.about.title}</h1>
            <p className="about-hero-lead">{t.about.lead}</p>

            {/* 3D Value / Metric Chips */}
            <div className="about-hero-metrics">
              <div className="hero-metric-chip">
                <strong>100%</strong>
                <span>{lang === "vi" ? "May đo theo nhu cầu SMB" : "Tailored for SMB needs"}</span>
              </div>
              <div className="hero-metric-chip">
                <strong>24/7</strong>
                <span>{lang === "vi" ? "Sẵn sàng hỗ trợ & tư vấn" : "Ready support & intake"}</span>
              </div>
              <div className="hero-metric-chip">
                <strong>Zero</strong>
                <span>{lang === "vi" ? "Không ràng buộc nền tảng" : "Zero vendor lock-in"}</span>
              </div>
            </div>

            <div className="about-hero-actions">
              <a href="#about-story-section" className="button button-primary">
                {lang === "vi" ? "Tìm hiểu câu chuyện của chúng tôi" : "Explore our story"}
                <ArrowUpRight size={16} />
              </a>
              <Link to={`/${lang}/contact`} className="button button-secondary">
                {t.nav.cta}
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>

          <div className="about-hero-visual">
            <SingaporeEnterpriseScene lang={lang} />
          </div>
        </div>

        <div className="about-hero-bottom">
          <span>OUR COMPANY / OUR APPROACH</span>
          <span>SCROLL TO DISCOVER ↓</span>
        </div>
      </section>

      <section className="about-story section-block" id="about-story-section">
        <div className="story-aside">
          <span className="section-index">A PRACTICAL APPROACH</span>
          <div className="story-aside-line" />
          <p>{lang === "vi" ? "Công nghệ có giá trị khi giải quyết đúng vấn đề và phù hợp với cách doanh nghiệp vận hành." : "Technology matters when it solves real problems and fits the way a business operates."}</p>
        </div>
        <div className="story-copy">
          <span className="eyebrow-pill">{lang === "vi" ? "CÂU CHUYỆN DOANH NGHIỆP" : "OUR APPROACH"}</span>
          <h2>{lang === "vi" ? "Công nghệ đáng tin cậy, dễ tiếp cận và phù hợp thực tế." : "Reliable, accessible technology shaped around real needs."}</h2>
          {t.about.paragraphs.map(p => <p key={p}>{p}</p>)}
        </div>
        <aside className="entity-card">
          <div className="entity-card-head">
            <span><Building2 /><b>{t.about.entityTitle}</b></span>
            <small><i />{lang === "vi" ? "Thông tin tham khảo" : "Reference details"}</small>
          </div>
          {t.about.entityFields.map(([k, v]) => (
            <div className="entity-row" key={k}>
              <small>{k}</small>
              <strong>{v}</strong>
            </div>
          ))}
          <Link to={`/${lang}/contact`} className="entity-link">{t.common.contact}<ArrowUpRight size={15} /></Link>
        </aside>
      </section>

      <section className="about-principles">
        <div className="principles-heading">
          <span className="section-index">OUR PRINCIPLES / 03</span>
          <h2>{t.about.valuesTitle}</h2>
          <p>{lang === "vi" ? "Những nguyên tắc định hình cách tiếp cận, tư vấn và phối hợp trong từng nhu cầu công nghệ." : "Principles that shape how we approach, advise and collaborate on technology needs."}</p>
        </div>
        <div className="principles-list">
          {t.about.values.map(([title, body], i) => {
            const Icon = [Compass, ShieldCheck, Layers3, CheckCircle2][i];
            return (
              <article className="principle-row" key={title}>
                <span className="principle-number">0{i + 1}</span>
                <Icon />
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
                <ArrowUpRight className="principle-arrow" />
              </article>
            );
          })}
        </div>
      </section>

      <section className="promise-section">
        <SectionHeading eyebrow={lang === "vi" ? "CAM KẾT KHÁCH HÀNG" : "CUSTOMER COMMITMENT"} title={t.about.promiseTitle} body={t.about.promiseLead} align="center" />
        <div className="promise-panel">
          <div className="promise-shield"><ShieldCheck size={76} /></div>
          <div>
            <span className="eyebrow-pill">{lang === "vi" ? "LỜI HỨA & CAM KẾT DỊCH VỤ" : "SERVICE COMMITMENT"}</span>
            <blockquote>“{t.about.promiseQuote}”</blockquote>
            <small>— BIZWORK-IT</small>
          </div>
          <div className="promise-cards">
            {t.about.promiseCards.map((x, i) => <div key={x}><b>0{i + 1}</b><strong>{x}</strong></div>)}
          </div>
        </div>
      </section>

      <section className="closing-cta compact-cta">
        <h2>{lang === "vi" ? "Cùng trao đổi về nhu cầu công nghệ của doanh nghiệp bạn." : "Let's discuss your business technology needs."}</h2>
        <Link className="button button-primary" to={`/${lang}/contact`}>{t.nav.cta}<ArrowUpRight size={16} /></Link>
      </section>
    </main>
  );
}
