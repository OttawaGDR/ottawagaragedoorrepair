import { services, areas, faqs, blogPosts, PHONE, PHONE_HREF, homepageStats } from '../lib/data';
import {
  META_TITLE_HOME,
  META_DESCRIPTION_HOME,
  OG_SITE_NAME,
  SITE_ALTERNATE_NAMES,
  SITE_NAME,
  SITE_URL,
  WEBSITE_ID,
  siteOgImage,
} from '../lib/seo';
import {
  howItWorksSteps,
  howItWorksPromiseItems,
  finalCtaCopy,
} from '../lib/siteCopy';
import Icon from './components/Icons';
import QuoteCalculator from './components/QuoteCalculator';
import ContactCallbackForm from './components/ContactCallbackForm';

/** WebSite JSON-LD belongs on the domain home page only (Google Site names guidelines). */
const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: SITE_NAME,
  alternateName: SITE_ALTERNATE_NAMES,
  url: `${SITE_URL}/`,
  description: META_DESCRIPTION_HOME,
  publisher: { '@id': `${SITE_URL}/#organization` },
  inLanguage: 'en-CA',
};

export const metadata = {
  title: { absolute: META_TITLE_HOME },
  description: META_DESCRIPTION_HOME,
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: META_TITLE_HOME,
    description: META_DESCRIPTION_HOME,
    url: SITE_URL,
    siteName: OG_SITE_NAME,
    locale: 'en_CA',
    type: 'website',
    images: [siteOgImage],
  },
  twitter: {
    card: 'summary',
    title: META_TITLE_HOME,
    description: META_DESCRIPTION_HOME,
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <Hero />
      <CallbackBand />
      <Stats />
      <Services />
      <QuoteCalculator services={services} />
      <HowItWorks />
      <Areas />
      <FAQ />
      <Blog />
      <FinalCTA />
    </>
  );
}

function Hero() {
  return (
    <section className="hero-section">
      <div className="container hero-container">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-eyebrow">{SITE_NAME}</p>
            <h1 className="hero-title">
              Same-day garage door repair <span className="hero-title-accent">in Ottawa</span>
            </h1>
            <p className="hero-subtitle">
              Springs, openers, cables, and new door installs — fixed by a local crew.{' '}
              <a href="/services/emergency-repair" className="link-inherit">24/7 emergency line</a>.
            </p>
            <ul className="hero-trust-list" aria-label="Service promises">
              <li><Icon name="mappin" size={18} /> All <a href="/areas" className="link-inherit">Ottawa neighbourhoods</a></li>
              <li><Icon name="clock" size={18} /> Under 90 minutes typical arrival</li>
              <li><Icon name="dollar" size={18} /> Written price before work starts</li>
            </ul>
            <div className="hero-cta-block">
              <a href={PHONE_HREF} className="btn-primary hero-cta-primary">
                <Icon name="phone" size={20} /> Call {PHONE}
              </a>
              <a href="#callback" className="btn-secondary hero-cta-quote">
                Request a Callback
              </a>
            </div>
            <div className="hero-cta-secondary">
              <a href="/contact" className="hero-cta-link">Free quote</a>
              <span className="hero-cta-divider" aria-hidden="true">·</span>
              <a href="/booking" className="hero-cta-link">Book a visit</a>
            </div>
          </div>

          <div className="hero-media">
            <div className="hero-photo-frame">
              <img
                src="/images/jobs/ogdr-white-interior-door-shelves.jpg"
                alt="White sectional garage door seen from inside, with storage shelves on both sides"
                width={800}
                height={600}
                fetchPriority="high"
                className="hero-photo-img"
              />
              <div className="hero-photo-badge">
                <span className="hero-photo-dot" aria-hidden="true" />
                Typical arrival under 90 min
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CallbackBand() {
  return (
    <section id="callback" className="section section-alt callback-band">
      <div id="quote" className="callback-anchor" aria-hidden="true" />
      <div className="container">
        <div className="callback-grid">
          <div className="callback-intro">
            <span className="section-label">Fast Response</span>
            <h2 className="heading-lg reveal">
              Need a technician today? Request a callback or text.
            </h2>
            <p className="callback-intro-p">
              Tell us what went wrong and your neighbourhood. A local Ottawa technician responds within 90 minutes with clear next steps and upfront pricing.
            </p>
            <ul className="callback-points">
              <li><Icon name="clock" size={18} /> 9 AM–9 PM daily · 24/7 emergency line</li>
              <li><Icon name="shield" size={18} /> Stocked service vans for one-trip repairs</li>
              <li><Icon name="phone" size={18} /> Prefer to talk now? <a href={PHONE_HREF} className="callback-phone-link">{PHONE}</a></li>
            </ul>
          </div>
          <div className="surface-card callback-form-card">
            <ContactCallbackForm services={services} areas={areas} variant="hero" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const stats = homepageStats;
  return (
    <section className="section-sm section-white stats-section">
      <div className="container">
        <div className="stats-grid">
          {stats.map((s, i) => (
            <div key={i} className="reveal stat-item">
              <div className="stat-number">{s.number}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="section section-alt">
      <div className="container">
        <div className="section-intro">
          <span className="section-label">What We Fix</span>
          <h2 className="heading-xl reveal">
            Garage Door Services Ottawa &amp; <span className="text-orange-ink">Garage Door Repairs</span>
          </h2>
          <p className="section-intro-p">
            Garage door opener repair, spring replacement, cables, new doors. Same-day garage door services across Ottawa.
          </p>
        </div>
        <div className="services-grid">
          {services.map((service) => (
            <a key={service.slug} href={`/services/${service.slug}`} className="surface-card reveal service-card">
              {service.image ? (
                <div className="service-card-img-wrap">
                  <img src={service.image} alt={service.imageAlt || service.title} loading="lazy" />
                </div>
              ) : (
                <div className="service-card-img-wrap service-card-img-fallback">
                  <div className="service-card-fallback-icon">
                    <Icon name={service.slug} size={36} />
                  </div>
                </div>
              )}
              <div className="service-card-body">
                <div className="service-card-header">
                  <span className="service-card-icon-tile">
                    <Icon name={service.slug} size={20} />
                  </span>
                  <span className="service-tag">{service.price}</span>
                </div>
                <h3 className="service-card-title">{service.title}</h3>
                <p className="service-card-desc">{service.shortDesc}</p>
                <div className="service-card-meta">
                  <span><Icon name="clock" size={14} /> {service.time}</span>
                  <span><Icon name="shield" size={14} /> {service.warranty}</span>
                </div>
                <div className="service-card-link">Learn More <span>→</span></div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="section section-alt">
      <div className="container">
        <div className="section-intro">
          <span className="section-label">Service Flow</span>
          <h2 className="heading-xl reveal">Your Door Fixed in 3 Steps</h2>
          <p className="section-intro-p">
            One call or online request. A stocked van. A working door — usually the same day.
          </p>
        </div>
        <div className="steps-grid">
          {howItWorksSteps.map((step, i) => (
            <div key={i} className="surface-card reveal step-item">
              <div className="step-icon">{step.num}</div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc">{step.desc}</p>
            </div>
          ))}
        </div>
        <div className="promise-strip">
          {howItWorksPromiseItems.map((item) => (
            <div key={item.sub} className="promise-strip-item">
              <div className="promise-strip-label">{item.label}</div>
              <div className="promise-strip-sub">{item.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const FEATURED_AREA_SLUGS = ['kanata', 'barrhaven', 'nepean', 'orleans', 'stittsville', 'gloucester'];

function Areas() {
  const featuredAreas = FEATURED_AREA_SLUGS
    .map((slug) => areas.find((a) => a.slug === slug))
    .filter(Boolean);

  return (
    <section className="section section-white areas-section">
      <div className="container">
        <div className="areas-grid">
          <div className="areas-intro">
            <p className="areas-eyebrow">Ottawa service areas</p>
            <h2 className="heading-xl areas-heading reveal">
              Same-day repair in every neighbourhood
            </h2>
            <p className="areas-intro-p">
              Local crews across Ottawa and nearby communities — springs, openers, cables, and new doors.
            </p>
            <ul className="areas-stats" aria-label="Service coverage">
              <li><Icon name="mappin" size={18} /> {areas.length} areas served</li>
              <li><Icon name="clock" size={18} /> Under 90 minutes typical arrival</li>
            </ul>
            <div className="areas-cta-row">
              <a href="/areas" className="btn-primary">Browse all areas →</a>
              <a href={PHONE_HREF} className="areas-cta-link"><Icon name="phone" size={18} /> {PHONE}</a>
            </div>
          </div>
          <div className="areas-pills-wrap">
            <p className="areas-pills-label">Popular areas</p>
            <div className="areas-pills-inner">
              {featuredAreas.map((area) => (
                <a key={area.slug} href={`/areas/${area.slug}`} className="area-pill">
                  <Icon name="mappin" size={16} /> {area.name}
                </a>
              ))}
            </div>
            <a href="/areas" className="areas-view-all">View all {areas.length} service areas →</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  return (
    <section className="section section-alt">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="container">
        <div className="faq-layout">
          <div className="faq-sidebar">
            <span className="section-label">FAQ</span>
            <h2 className="heading-lg reveal">Common Questions About Garage Door Services &amp; Repairs in Ottawa</h2>
            <p className="faq-sidebar-p">
              Can&apos;t find your answer? <a href="/contact" className="text-orange-link">Contact us</a> or call directly.
            </p>
            <a href={PHONE_HREF} className="btn-primary faq-call-btn">
              <Icon name="phone" size={19} /> {PHONE}
            </a>
          </div>
          <div className="faq-list">
            {faqs.map((faq, i) => (
              <div key={i} className="faq-item">
                <button type="button" className="faq-question">{faq.q}<span className="faq-icon">+</span></button>
                <div className="faq-answer">{faq.a}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Blog() {
  const featuredPosts = blogPosts.slice(0, 3);
  const morePosts = blogPosts.slice(3);

  return (
    <section className="section section-white">
      <div className="container">
        <div className="blog-header-row">
          <div>
            <span className="section-label">Ottawa Garage Door Tips</span>
            <h2 className="heading-xl reveal">From Our Blog</h2>
          </div>
          <a href="/blog" className="blog-view-all">View all posts →</a>
        </div>
        <div className="blog-featured-grid">
          {featuredPosts.map((post) => (
            <a key={post.slug} href={`/blog/${post.slug}`} className="surface-card reveal blog-card">
              <span className="service-tag">{post.category}</span>
              <h3 className="blog-card-title">{post.title}</h3>
              <p className="blog-card-excerpt">{post.excerpt}</p>
              <div className="blog-card-meta">
                <span>{post.date}</span>
                <span>{post.readTime}</span>
              </div>
            </a>
          ))}
        </div>
        {morePosts.length > 0 && (
          <div className="blog-more-wrap">
            <h3 className="blog-more-heading">More repair guides &amp; winter tips</h3>
            <ul className="blog-more-list">
              {morePosts.map((post) => (
                <li key={post.slug}>
                  <a href={`/blog/${post.slug}`} className="blog-more-link">
                    <span className="blog-more-cat">{post.category}</span>
                    <span className="blog-more-title">{post.title}</span>
                    <span className="blog-more-arrow" aria-hidden="true">→</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="section-ink final-cta-section">
      <div className="container final-cta-inner">
        <div className="final-cta-badge">{finalCtaCopy.badge}</div>
        <h2 className="final-cta-title">
          Garage door problem?<br />
          <span className="final-cta-accent">We fix it today.</span>
        </h2>
        <p className="final-cta-p">
          Open 9 AM–9 PM daily. <a href="/services/emergency-repair" className="final-cta-inline-link">Emergency line</a> overnight. Most repairs wrapped up in one trip.
        </p>
        <div className="final-cta-actions">
          <a href={PHONE_HREF} className="btn-primary final-cta-btn">
            <Icon name="emergency" size={20} /> Call Now: {PHONE}
          </a>
          <a href="/contact" className="btn-secondary btn-secondary-on-dark">
            Book Online →
          </a>
        </div>
      </div>
    </section>
  );
}
