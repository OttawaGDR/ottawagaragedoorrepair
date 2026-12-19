import { BUSINESS_NAME } from '../../lib/data';
import LogoMark from './LogoMark';

export default function Logo({ compact = false, asLink = true, inverted = false }) {
  const className = [
    'logo',
    compact ? 'logo-compact' : '',
    inverted ? 'logo-inverted' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const content = compact ? (
    <>
      <div className="logo-icon">
        <LogoMark className="logo-mark" />
      </div>
      <div className="logo-wordmark">
        <span className="logo-wordmark-city">Ottawa</span>
        <span className="logo-wordmark-brand">Garage Door Repair</span>
      </div>
    </>
  ) : (
    <>
      <div className="logo-icon">
        <LogoMark className="logo-mark" />
      </div>
      <div className="logo-text">
        <div className="logo-line1">Ottawa</div>
        <div className="logo-divider" />
        <div className="logo-line2">Garage Door Repair</div>
        <div className="logo-line3">Licensed · Insured · Same-Day</div>
      </div>
    </>
  );

  if (asLink) {
    return (
      <a href="/" className={className} aria-label={`${BUSINESS_NAME} - Home`}>
        {content}
      </a>
    );
  }
  return <div className={className}>{content}</div>;
}
