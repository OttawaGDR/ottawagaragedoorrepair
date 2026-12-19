import { notFound } from 'next/navigation';
import { services, PHONE, PHONE_HREF, BUSINESS_NAME } from '../../../lib/data';
import { ORG_ID, SITE_BRAND, SITE_URL, openGraphPage, serviceMetaDescription } from '../../../lib/seo';
import { serviceWhatsIncluded, serviceFaqs } from '../../../lib/serviceContent';
import { servicePageTrustBullets } from '../../../lib/siteCopy';
import Icon from '../../components/Icons';

export async function generateStaticParams() {
  return services.map(s => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = services.find(s => s.slug === slug);
  if (!service) return {};
  const title = { absolute: `${service.title} Ottawa | Springs & Openers | Same-Day` };
  const description = serviceMetaDescription(service);
  const url = `${SITE_URL}/services/${slug}`;
  return {
    title,
    description,
    keywords: service.keywords || ['garage door services Ottawa', 'garage door repairs Ottawa'],
    alternates: { canonical: url },
    openGraph: openGraphPage({ title: title.absolute, description, url }),
    twitter: { card: 'summary', title: title.absolute, description },
  };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const service = services.find(s => s.slug === slug);

  if (!service) {
    notFound();
  }

  const related = services.filter(s => s.slug !== slug).slice(0, 3);
  const whatsIncluded = serviceWhatsIncluded[slug] || [];
  const serviceFaqList = serviceFaqs[slug] || [];

  const serviceUrl = `${SITE_URL}/services/${slug}`;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${service.title} in Ottawa`,
    url: serviceUrl,
    provider: { '@type': 'LocalBusiness', '@id': ORG_ID, name: SITE_BRAND, telephone: PHONE },
    areaServed: 'Ottawa, Ontario, Canada',
    description: serviceMetaDescription(service),
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
      { '@type': 'ListItem', position: 3, name: service.title, item: serviceUrl },
    ],
  };
  const faqSchema = serviceFaqList.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: serviceFaqList.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      }
    : null;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {faqSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      )}

      <section className="service-detail-page section-white">
        <div className="container">
          <nav className="service-breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span aria-hidden="true">›</span>
            <a href="/services">Services</a>
            <span aria-hidden="true">›</span>
            <span className="service-breadcrumb-current">{service.title}</span>
          </nav>

          <div className="service-detail-hero-grid">
            <div>
              <span className="service-tag">{service.price}</span>
              <h1 className="heading-xl service-detail-h1">
                {service.title}<br />
                <span className="text-orange-ink">in Ottawa</span>
              </h1>
              <p className="service-detail-lead">
                {service.fullDesc}
              </p>
              <div className="service-detail-ctas">
                <a href={PHONE_HREF} className="btn-primary">
                  <Icon name="phone" size={19} /> Call {PHONE}
                </a>
                <a href="/#callback" className="btn-secondary">
                  Request a Callback
                </a>
              </div>
              <div className="service-detail-specs">
                {[
                  { label: 'Starting At', value: service.price },
                  { label: 'Job Time', value: service.time },
                  { label: 'Warranty', value: service.warranty },
                ].map(item => (
                  <div key={item.label} className="surface-card service-spec-card">
                    <div className="service-spec-label">{item.label}</div>
                    <div className="service-spec-value">{item.value}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="service-detail-hero-side">
              {service.images?.length > 0 ? (
                <div className="service-detail-photos-grid">
                  {service.images.map((photo) => (
                    <figure key={photo.src} className="service-detail-photo">
                      <img
                        src={photo.src}
                        alt={photo.alt || service.imageAlt || service.title}
                        title={photo.caption || photo.alt || service.title}
                        width={400}
                        height={500}
                      />
                      {photo.caption ? <figcaption>{photo.caption}</figcaption> : null}
                    </figure>
                  ))}
                </div>
              ) : service.image ? (
                <div className="service-detail-photo">
                  <img
                    src={service.image}
                    alt={service.imageAlt || service.title}
                    title={service.imageAlt || service.title}
                    width={800}
                    height={600}
                  />
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="service-why-grid">
            <div>
              <span className="section-label">Why Choose {BUSINESS_NAME}</span>
              <h2 className="heading-lg service-why-h2">
                Ottawa&apos;s Best {service.title} Service
              </h2>
              <p className="service-why-p">
                When your garage door fails, you need a crew that shows up prepared. {BUSINESS_NAME} has served Ottawa for five-plus years with approved pricing, quality hardware, and a labour guarantee on every visit.
              </p>
              <ul className="service-trust-ul">
                {servicePageTrustBullets.map(item => (
                  <li key={item}>
                    <span className="check-badge" aria-hidden="true">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="surface-card service-details-card">
                <div className="service-details-title">Service Details</div>
                {[['Starting Price', service.price], ['Typical Duration', service.time], ['Warranty', service.warranty], ['Availability', 'Same Day']].map(([label, value]) => (
                  <div key={label} className="service-details-row">
                    <span className="service-details-label">{label}</span>
                    <span className="service-details-value">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {whatsIncluded.length > 0 && (
        <section className="section section-white">
          <div className="container">
            <span className="section-label">Scope of Work</span>
            <h2 className="heading-lg" style={{ marginBottom: 16 }}>What&apos;s Included</h2>
            <p className="service-why-p" style={{ maxWidth: 560, marginBottom: 28 }}>
              Every {service.title.toLowerCase()} job from {BUSINESS_NAME} includes the following:
            </p>
            <ul className="service-included-grid">
              {whatsIncluded.map((item, i) => (
                <li key={i} className="service-included-item">
                  <span className="check-badge check-badge-orange" aria-hidden="true">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {serviceFaqList.length > 0 && (
        <section className="section section-alt">
          <div className="container" style={{ maxWidth: 760 }}>
            <span className="section-label">FAQ</span>
            <h2 className="heading-lg" style={{ marginBottom: 8 }}>Common Questions</h2>
            <p className="service-why-p" style={{ marginBottom: 28 }}>
              Quick answers about {service.title.toLowerCase()} in Ottawa.
            </p>
            <div className="service-faq-stack">
              {serviceFaqList.map((faq, i) => (
                <div key={i} className="surface-card service-faq-card">
                  <h3 className="service-faq-q">{faq.q}</h3>
                  <p className="service-faq-a">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section section-white">
        <div className="container">
          <div className="other-services-header">
            <h2 className="heading-lg">Other Services in Ottawa</h2>
            <a href="/services" className="blog-view-all">View all →</a>
          </div>
          <div className="other-services-grid">
            {related.map(s => (
              <a key={s.slug} href={`/services/${s.slug}`} className="surface-card service-related-card">
                <div className="service-card-header">
                  <span className="service-card-icon-tile">
                    <Icon name={s.slug} size={20} />
                  </span>
                  <span className="service-tag">{s.price}</span>
                </div>
                <h3 className="service-card-title">{s.title}</h3>
                <p className="service-card-desc">{s.shortDesc}</p>
                <div className="service-card-link">Learn More <span>→</span></div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section-ink service-bottom-cta">
        <div className="container">
          <h2 className="service-bottom-cta-title">
            Need {service.title} in Ottawa?
          </h2>
          <p className="service-bottom-cta-p">
            Same-day service available. Licensed &amp; insured. Call now or request a callback.
          </p>
          <div className="final-cta-actions">
            <a href={PHONE_HREF} className="btn-primary">
              <Icon name="phone" size={19} /> Call {PHONE}
            </a>
            <a href="/#callback" className="btn-secondary btn-secondary-on-dark">
              Request a Callback
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
