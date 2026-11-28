import { Building2, Globe2, MessageCircle, ShieldCheck, ArrowDownRight, MapPin, Clock, Send } from "lucide-react";
import ContactForm from "../components/ContactForm";

function CommunicationGatewayScene({ lang }) {
  return (
    <div className="gw-stage" aria-label="3D Communications & Consultation Gateway">
      <div className="gw-floor-radar" />
      <div className="gw-ambient-pulse" />
      <div className="gw-wave wave-1" />
      <div className="gw-wave wave-2" />

      {/* 3D Interactive Console Core */}
      <div className="gw-console-core">
        <div className="gw-console-top">
          <span className="gw-indicator"><i className="pulse-green" /> ONLINE</span>
          <span className="gw-desk-tag">DESK // 04</span>
        </div>
        <div className="gw-console-screen">
          <div className="gw-screen-icon-ring">
            <MessageCircle size={32} />
          </div>
          <b>LET'S CONNECT</b>
          <p>{lang === "vi" ? "Kênh Tiếp Nhận Nhu Cầu IT" : "Direct IT Consultation Desk"}</p>
        </div>
        <div className="gw-console-stats">
          <div><small>SLA</small><strong>&lt; 24H</strong></div>
          <div><small>ADVICE</small><strong>1-ON-1</strong></div>
          <div><small>SECURITY</small><strong>100%</strong></div>
        </div>
      </div>

      {/* Floating 3D Channel Nodes */}
      <div className="gw-channel-node node-chat">
        <MessageCircle size={16} />
        <div>
          <b>LIVE CHAT 24/7</b>
          <small>{lang === "vi" ? "Trợ lý góc màn hình" : "Corner assistant"}</small>
        </div>
      </div>

      <div className="gw-channel-node node-form">
        <Send size={16} />
        <div>
          <b>ONLINE ENQUIRY</b>
          <small>{lang === "vi" ? "Tiếp nhận 24/7" : "24/7 Intake"}</small>
        </div>
      </div>

      <div className="gw-channel-node node-hq">
        <MapPin size={16} />
        <div>
          <b>SINGAPORE DESK</b>
          <small>{lang === "vi" ? "Tư vấn thực tế" : "Practical advice"}</small>
        </div>
      </div>

      {/* Status pill */}
      <div className="gw-status-pill">
        <i className="pulse-cyan" />
        <span>{lang === "vi" ? "SẴN SÀNG TIẾP NHẬN YÊU CẦU TƯ VẤN" : "READY FOR CLIENT CONSULTATION"}</span>
      </div>
    </div>
  );
}

export default function ContactPage({ t, lang }) {
  return (
    <main className="inner-page contact-redesign">
      <section className="contact-hero-3d">
        <div className="contact-hero-grid-bg" />
        <div className="contact-hero-inner">
          <div className="contact-hero-copy">
            <div className="contact-hero-meta">
              <span className="section-index">04 / GET IN TOUCH</span>
              <span className="chapter-divider" />
              <span className="chapter-region">SINGAPORE</span>
            </div>
            <span className="hero-eyebrow">
              <i className="pulse-dot" /> {t.contact.eyebrow}
            </span>
            <h1 className="contact-hero-title">{t.contact.title}</h1>
            <p className="contact-hero-lead">{t.contact.lead}</p>

            {/* 3D Trust / Channel Badges */}
            <div className="contact-hero-badges">
              <div className="contact-hero-badge-pill">
                <ShieldCheck size={16} />
                <span>{lang === "vi" ? "Trao đổi theo nhu cầu thực tế" : "Needs-led consultation"}</span>
              </div>
              <div className="contact-hero-badge-pill">
                <Globe2 size={16} />
                <span>Singapore HQ</span>
              </div>
              <div className="contact-hero-badge-pill">
                <Clock size={16} />
                <span>{lang === "vi" ? "Phản hồi trong 24 giờ" : "Response within 24h"}</span>
              </div>
            </div>

            <div className="contact-hero-actions">
              <a href="#contact-workspace" className="button button-primary">
                {lang === "vi" ? "Điền biểu mẫu tư vấn ngay" : "Complete enquiry form"}
                <ArrowDownRight size={16} />
              </a>
            </div>
          </div>

          <div className="contact-hero-visual">
            <CommunicationGatewayScene lang={lang} />
          </div>
        </div>

        <div className="contact-hero-bottom">
          <span>CONTACT & CONSULTATION HUB</span>
          <span>SCROLL TO SEND ENQUIRY ↓</span>
        </div>
      </section>

      <section className="contact-main section-block" id="contact-workspace">
        <aside className="contact-sidebar">
          <div className="contact-info-card">
            <span className="icon-tile"><Building2 /></span>
            <span className="contact-card-index">BIZWORK-IT / COMPANY</span>
            <h3>{t.contact.companyTitle}</h3>
            <div><small>{t.contact.legalName}</small><strong>{t.contact.legalValue}</strong></div>
            <div><small>{t.contact.location}</small><strong><MapPin size={14} />{t.contact.locationValue}</strong></div>
            <div><small>{t.contact.channels}</small><p>{t.contact.channelsValue}</p></div>
          </div>
          <div className="contact-chat-card">
            <span className="icon-tile"><MessageCircle /></span>
            <span className="contact-card-index">DIRECT CONVERSATION</span>
            <h3>{t.contact.chatTitle}</h3>
            <p>{t.contact.chatBody}</p>
            <small>{lang === "vi" ? "Mở trợ lý BIZWORK-IT ở góc dưới màn hình." : "Open the BIZWORK-IT assistant at the bottom corner."}</small>
          </div>
          <div className="contact-note">{lang === "vi" ? "Chia sẻ vừa đủ về môi trường công nghệ và vấn đề bạn muốn giải quyết." : "Share a little about your IT environment and the challenge you want to solve."}</div>
        </aside>
        <div className="contact-form-column" id="contact-form-section">
          <div className="contact-form-heading">
            <span className="section-index">01 / SEND AN ENQUIRY</span>
            <h2>{lang === "vi" ? "Bắt đầu cuộc trao đổi" : "Start a conversation"}</h2>
            <p>{lang === "vi" ? "Điền thông tin bên dưới. Các trường có dấu * là bắt buộc." : "Complete the form below. Fields marked * are required."}</p>
          </div>
          <ContactForm t={t} />
        </div>
      </section>
    </main>
  );
}
