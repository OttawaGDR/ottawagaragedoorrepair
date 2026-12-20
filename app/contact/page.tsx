import { PHONE, PHONE_HREF, SMS_HREF, EMAIL, services, areas, BUSINESS_NAME } from '../../lib/data';
import ContactCallbackForm from '../components/ContactCallbackForm';

import { buildPageMetadata, META_AREA_LIST, META_CTA } from '../../lib/seo';

export const metadata = buildPageMetadata({
  title: 'Contact Us',
  description: `Garage door repair in ${META_AREA_LIST} & all Ottawa — springs, openers, cables & new installs. Call, text, or request a callback. ${META_CTA}`,
  path: '/contact',
});

const expectSteps = [
  { title: 'Tell us what the door is doing', desc: 'Won’t open, stuck halfway, loud bang, opener clicking — a short description is enough.' },
  { title: 'Get a free phone estimate', desc: 'We give you a realistic price range before anyone drives out.' },
  { title: 'Pick a time that suits you', desc: 'Same-day visits are available across Ottawa, and we confirm before we arrive.' },
];

export default function ContactPage() {
  return (
    <div className="ogdr-page contact-page">
      {/* HERO */}
      <section className="ogdr-hero">
        <div className="container">
          <nav className="ogdr-breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span aria-hidden="true">›</span>
            <span className="ogdr-breadcrumb-current">Contact</span>
          </nav>
          <div className="ogdr-hero-grid">
            <div className="ogdr-hero-copy">
              <span className="section-label">Get in Touch</span>
              <h1 className="display-xl ogdr-hero-title">
                CONTACT <span className="text-gradient">{BUSINESS_NAME.toUpperCase()}</span>
              </h1>
              <p className="ogdr-hero-lead">
                Need <a href="/services">garage door repair</a> or a free quote? Call or text us anytime — we answer 24/7. Or <a href="/booking">book a visit</a> (Mon–Fri 9–5) and we&apos;ll call to confirm. Serving <a href="/areas">all Ottawa areas</a>.
              </p>
              <div className="ogdr-hero-actions">
                <a href={PHONE_HREF} className="btn-primary">📞 Call {PHONE}</a>
                <a href={SMS_HREF} className="btn-secondary">💬 Text us</a>
                <a href="#callback" className="btn-secondary">Request a callback</a>
              </div>
            </div>
            <ul className="ogdr-hero-points">
              <li>
                <span className="ogdr-point-icon" aria-hidden="true">⚡</span>
                <div><strong>Same-day service</strong><span>We arrive in under 90 minutes across Ottawa and the region.</span></div>
              </li>
              <li>
                <span className="ogdr-point-icon" aria-hidden="true">💬</span>
                <div><strong>Free phone estimate</strong><span>Describe the issue and we&apos;ll give you a realistic price range before we come.</span></div>
              </li>
              <li>
                <span className="ogdr-point-icon" aria-hidden="true">🚨</span>
                <div><strong>24/7 emergency</strong><span>Stuck door or broken spring? We answer and dispatch around the clock.</span></div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* FORM + CONTACT DETAILS */}
      <section className="ogdr-band" id="callback">
        <div className="container">
          <div className="contact-layout">
            <div className="ogdr-card contact-form-card">
              <ContactCallbackForm services={services} areas={areas} />
            </div>

            <aside className="contact-side" aria-label="Contact details">
              <div className="ogdr-card contact-info-card contact-info-card--phone">
                <span className="contact-info-icon contact-info-icon--accent" aria-hidden="true">📞</span>
                <div className="contact-info-body">
                  <div className="contact-info-label">Call us 24/7</div>
                  <a href={PHONE_HREF} className="contact-info-value contact-info-value--lg">{PHONE}</a>
                  <p className="contact-info-note">Emergency? We answer and dispatch within 90 min.</p>
                </div>
              </div>

              <div className="contact-info-row">
                <div className="ogdr-card contact-info-card">
                  <span className="contact-info-icon" aria-hidden="true">✉️</span>
                  <div className="contact-info-body">
                    <div className="contact-info-label">Email</div>
                    <a href={`mailto:${EMAIL}`} className="contact-info-value">{EMAIL}</a>
                    <p className="contact-info-note">We reply within a few hours on weekdays.</p>
                  </div>
                </div>
                <div className="ogdr-card contact-info-card">
                  <span className="contact-info-icon" aria-hidden="true">🕐</span>
                  <div className="contact-info-body">
                    <div className="contact-info-label">Hours</div>
                    <p className="contact-info-line"><strong>Regular service:</strong> 9AM – 9PM, 7 days</p>
                    <p className="contact-info-line"><strong>24/7 emergency:</strong> Always available</p>
                  </div>
                </div>
              </div>

              <div className="ogdr-card contact-info-card">
                <span className="contact-info-icon" aria-hidden="true">📍</span>
                <div className="contact-info-body">
                  <div className="contact-info-label">Service area</div>
                  <p className="contact-info-line">Ottawa, Ontario, Canada</p>
                  <p className="contact-info-note">Serving <a href="/areas">Kanata, Nepean, Barrhaven, Orleans, Stittsville, Gloucester</a> &amp; all <a href="/areas">Ottawa neighbourhoods</a>.</p>
                </div>
              </div>

              <div className="ogdr-card contact-expect-card">
                <div className="contact-info-label">What to expect when you call</div>
                <ol className="contact-expect-list">
                  {expectSteps.map((s, i) => (
                    <li key={s.title}>
                      <span className="contact-expect-num" aria-hidden="true">{i + 1}</span>
                      <div><strong>{s.title}</strong><span>{s.desc}</span></div>
                    </li>
                  ))}
                </ol>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* EMERGENCY */}
      <section className="ogdr-cta-band">
        <div className="container ogdr-cta-inner">
          <div>
            <h2 className="ogdr-cta-title">Garage door emergency?</h2>
            <p className="ogdr-cta-text">
              Door stuck, spring broken, or off the track? Call now — our technicians are dispatched within 90 minutes anywhere in Ottawa.
            </p>
          </div>
          <a href={PHONE_HREF} className="btn-primary ogdr-cta-btn">🚨 Call {PHONE}</a>
        </div>
      </section>
    </div>
  );
}
