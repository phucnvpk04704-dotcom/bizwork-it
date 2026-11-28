import { Building2, Globe2, MessageCircle, ShieldCheck, ArrowDownRight, MapPin } from "lucide-react";
import ContactForm from "../components/ContactForm";

export default function ContactPage({ t, lang }) {
  return (
    <main className="inner-page contact-redesign">
      <section className="contact-masthead">
        <div className="contact-masthead-watermark" aria-hidden="true">04</div>
        <div className="contact-masthead-copy">
          <div className="contact-chapter-meta">
            <span className="section-index">04 / GET IN TOUCH</span>
            <span className="chapter-divider" />
            <span className="chapter-region">SINGAPORE</span>
          </div>
          <span className="eyebrow-pill">{t.contact.eyebrow}</span>
          <h1>{t.contact.title}</h1>
          <p className="page-lead">{t.contact.lead}</p>
          <div className="contact-trust">
            <span><ShieldCheck size={16}/> {lang === "vi" ? "Trao đổi theo nhu cầu thực tế" : "Needs-led consultation"}</span>
            <span><Globe2 size={16}/> Singapore</span>
            <span><MessageCircle size={16}/> {lang === "vi" ? "Phản hồi trong 24h" : "Response within 24h"}</span>
          </div>
        </div>

        <div className="contact-masthead-hub">
          <div className="contact-hub-card">
            <div className="hub-card-top">
              <span className="hub-card-tag">01 / SEND ENQUIRY</span>
              <span className="hub-status"><i className="status-dot"/> {lang === "vi" ? "SẴN SÀNG HỖ TRỢ" : "READY TO CONNECT"}</span>
            </div>
            <div className="hub-card-body">
              <div className="hub-title-row">
                <div className="hub-title-text">
                  <span>LET'S</span>
                  <b>CONNECT</b>
                </div>
                <ArrowDownRight className="hub-arrow" size={38}/>
              </div>
              <p className="hub-desc">
                {lang === "vi"
                  ? "Đội ngũ BIZWORK-IT luôn sẵn sàng lắng nghe và tư vấn giải pháp phù hợp nhất cho doanh nghiệp."
                  : "Our team is ready to understand your challenges and recommend practical IT solutions."}
              </p>
            </div>
            <div className="hub-card-perks">
              <div><small>{lang === "vi" ? "Thời gian phản hồi" : "Response time"}</small><strong>&lt; 24 giờ</strong></div>
              <div><small>{lang === "vi" ? "Hình thức trao đổi" : "Format"}</small><strong>Online / Trực tiếp</strong></div>
            </div>
            <a href="#contact-form-section" className="hub-action-btn">
              {lang === "vi" ? "Gửi yêu cầu tư vấn ngay" : "Start consultation enquiry"} <ArrowDownRight size={15}/>
            </a>
          </div>
        </div>
      </section>

      <section className="contact-main section-block">
        <aside className="contact-sidebar">
          <div className="contact-info-card">
            <span className="icon-tile"><Building2/></span>
            <span className="contact-card-index">BIZWORK-IT / COMPANY</span>
            <h3>{t.contact.companyTitle}</h3>
            <div><small>{t.contact.legalName}</small><strong>{t.contact.legalValue}</strong></div>
            <div><small>{t.contact.location}</small><strong><MapPin size={14}/>{t.contact.locationValue}</strong></div>
            <div><small>{t.contact.channels}</small><p>{t.contact.channelsValue}</p></div>
          </div>
          <div className="contact-chat-card">
            <span className="icon-tile"><MessageCircle/></span>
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
          <ContactForm t={t}/>
        </div>
      </section>
    </main>
  );
}
