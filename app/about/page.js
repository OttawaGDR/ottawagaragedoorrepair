import { PHONE, PHONE_HREF, aboutStats, areas, JOBS_TOTAL, BUSINESS_NAME } from '../../lib/data';
import { aboutStoryCards } from '../../lib/siteCopy';

import { buildPageMetadata, META_AREA_LIST, META_CTA } from '../../lib/seo';

export const metadata = buildPageMetadata({
  title: 'About Us',
  description: `Local Ottawa garage door crew since 2020 — springs, openers, cables & new installs in ${META_AREA_LIST} & all neighbourhoods. Written quotes before work. ${META_CTA}`,
  path: '/about',
});

const values = [
  { icon: '🤝', title: 'Honesty First', desc: 'You see the full price in writing before work starts. If a repair beats a replacement, we say so — even when it means a smaller bill.' },
  { icon: '⚡', title: 'Fast Response', desc: 'Same-day service 7 days a week. Emergency calls answered within 90 minutes across all Ottawa — no overtime premium.' },
  { icon: '🏆', title: 'Premium Parts Only', desc: 'Every truck carries LiftMaster, Chamberlain, Garaga, and Clopay parts. We never substitute cheap hardware.' },
  { icon: '❄️', title: 'Ottawa Climate Experts', desc: 'Specializing in how Ottawa extreme temperature swings affect every component of a garage door system.' },
  { icon: '🏘️', title: 'True Local Business', desc: 'Not a franchise or call centre. A real Ottawa family that lives here, hires local, and genuinely cares about this community.' },
  { icon: '💯', title: 'We Stand Behind Our Work', desc: 'All labour guaranteed 90 days minimum. If something is not right after we leave, we come back and fix it — no questions asked.' },
];

export default function AboutPage() {
  return (
    <div className="ogdr-page about-page">
      {/* HERO */}
      <section className="ogdr-hero about-hero">
        <div className="container">
          <nav className="ogdr-breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span aria-hidden="true">›</span>
            <span className="ogdr-breadcrumb-current">About</span>
          </nav>
          <div className="about-hero-grid">
            <div className="ogdr-hero-copy">
              <span className="section-label">Ottawa Family Business Since 2020</span>
              <h1 className="display-xl ogdr-hero-title">
                NOT JUST A<br />COMPANY —<br /><span className="text-gradient">YOUR NEIGHBOURS</span>
              </h1>
              <p className="ogdr-hero-lead">
                {BUSINESS_NAME} is a local garage door crew — repairs, openers, and installs across <a href="/areas">every Ottawa neighbourhood</a>. Clear pricing before work starts. Repair when it makes sense; replace only when it should.
              </p>
              <div className="ogdr-hero-actions">
                <a href={PHONE_HREF} className="btn-primary">📞 Call {PHONE}</a>
                <a href="/contact" className="btn-secondary">Contact Us →</a>
                <a href="#story" className="btn-secondary">Our Story →</a>
              </div>
            </div>
            <div className="about-stats-grid">
              {aboutStats.map(stat => (
                <div key={stat.label} className="ogdr-card about-stat-card">
                  <div className="about-stat-icon" aria-hidden="true">{stat.icon}</div>
                  <div className="about-stat-number">{stat.num}</div>
                  <div className="about-stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STORY */}
      <section id="story" className="ogdr-band about-story">
        <div className="container">
          <div className="about-story-grid">
            <div className="about-story-copy">
              <span className="section-label">Our Story</span>
              <h2 className="display-lg about-h2">FOUNDED ON <span className="text-gradient">FRUSTRATION</span></h2>
              <p>{BUSINESS_NAME} started in 2020 when our founders kept hearing the same stories — surprise bills after the work began, full door replacements pushed for a $250 spring fix, and no-shows from companies that never called back.</p>
              <p>We built a small team around three rules: arrive when we say we will, quote the real number before a wrench turns, and leave the door balanced and safe before we drive away.</p>
              <p>Five years and {JOBS_TOTAL} jobs across Ottawa later, repeat customers and word of mouth tell us those rules still matter to the people who call us.</p>
              <blockquote className="about-quote">
                &ldquo;We fix doors — but what people remember is knowing the price upfront, the door actually working, and someone local picking up the phone.&rdquo;
              </blockquote>
            </div>
            <div className="about-credentials">
              <div className="about-credentials-head">
                <span className="ogdr-card-kicker">Why homeowners trust us</span>
                <h3 className="ogdr-card-title">Local Ottawa credentials</h3>
              </div>
              <ul className="about-credentials-list">
                {aboutStoryCards.map(item => (
                  <li key={item.title} className="about-credential">
                    <span className="about-credential-icon" aria-hidden="true">{item.icon}</span>
                    <div>
                      <div className="about-credential-title">{item.title}</div>
                      <div className="about-credential-desc">{item.desc}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="ogdr-band ogdr-band--alt about-values">
        <div className="container">
          <div className="ogdr-section-head">
            <span className="section-label">What Drives Us</span>
            <h2 className="display-lg about-h2">OUR CORE <span className="text-gradient">VALUES</span></h2>
          </div>
          <div className="about-values-grid">
            {values.map((v) => (
              <div key={v.title} className="ogdr-card about-value-card">
                <div className="about-value-icon" aria-hidden="true">{v.icon}</div>
                <h3 className="about-value-title">{v.title}</h3>
                <p className="about-value-desc">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICE AREA */}
      <section className="ogdr-band about-areas">
        <div className="container">
          <div className="about-areas-grid">
            <div>
              <span className="section-label">Where We Work</span>
              <h2 className="display-lg about-h2">SERVING OTTAWA &amp; SURROUNDING COMMUNITIES</h2>
              <p className="about-areas-text">
                From the west end to the east end and the communities beyond, our vans cover Ottawa and {aboutStats.find(s => s.label === 'Areas Served')?.num || '37'} service areas. Same-day repairs, opener fixes, and new installs — with the same upfront pricing everywhere we go.
              </p>
              <a href="/areas" className="btn-secondary">See all service areas →</a>
            </div>
            <ul className="about-area-list">
              {areas.map(a => (
                <li key={a.slug}><a href={`/areas/${a.slug}`}>{a.name}</a></li>
              ))}
              <li className="about-area-more"><a href="/areas">+ more areas</a></li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="ogdr-cta-band ogdr-cta-band--orange">
        <div className="container ogdr-cta-inner">
          <div>
            <h2 className="ogdr-cta-title">EXPERIENCE THE {BUSINESS_NAME.toUpperCase()} DIFFERENCE</h2>
            <p className="ogdr-cta-text">
              Join {JOBS_TOTAL} Ottawa neighbours who trust {BUSINESS_NAME} for honest, reliable garage door service.
            </p>
          </div>
          <div className="ogdr-cta-actions">
            <a href={PHONE_HREF} className="btn-primary ogdr-cta-btn">📞 {PHONE}</a>
            <a href="/booking" className="ogdr-cta-outline">Book a visit →</a>
          </div>
        </div>
      </section>
    </div>
  );
}
