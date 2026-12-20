import { PHONE, PHONE_HREF } from '../lib/data';

export const metadata = {
  title: { absolute: 'Page Not Found | Ottawa Garage Door Repair' },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="notfound">
      <div className="container">
        <div className="notfound-code" aria-hidden="true">404</div>
        <h1>This page could not be found.</h1>
        <p>The page you&apos;re looking for may have moved. Try one of the links below, or call us and we&apos;ll help.</p>
        <div className="notfound-actions">
          <a href={PHONE_HREF} className="btn-primary">📞 Call {PHONE}</a>
          <a href="/" className="btn-secondary">Back to home</a>
        </div>
        <nav className="notfound-links" aria-label="Popular pages">
          <a href="/services">Services</a>
          <a href="/areas">Service areas</a>
          <a href="/booking">Book a visit</a>
          <a href="/contact">Contact</a>
          <a href="/faq">FAQ</a>
          <a href="/blog">Blog</a>
        </nav>
      </div>
    </section>
  );
}
