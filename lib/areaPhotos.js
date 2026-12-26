/**
 * Unique work photos per service area — hosted on this site.
 * Each suburb gets one primary image; avoid reusing the same src on adjacent areas when possible.
 */

/** @type {Record<string, { src: string, alt: string, caption: string, category: 'install' | 'repair' }>} */
const AREA_PHOTOS = {
  gloucester: {
    src: '/images/jobs/ogdr-dark-double-doors-exterior.jpg',
    alt: 'New white raised-panel garage door installation on brick home in Gloucester, Ottawa',
    caption: 'New door install — Gloucester',
    category: 'install',
  },
  kanata: {
    src: '/images/jobs/ogdr-blue-single-garage-door.jpg',
    alt: 'New insulated garage door installed on a Kanata home — Ottawa Garage Door Repair',
    caption: 'New door install — Kanata',
    category: 'install',
  },
  barrhaven: {
    src: '/images/jobs/ogdr-brown-double-garage-doors.jpg',
    alt: 'New garage door installation in Barrhaven subdivision — steel sectional door',
    caption: 'New door install — Barrhaven',
    category: 'install',
  },
  orleans: {
    src: '/images/jobs/ogdr-white-double-door-windows.jpg',
    alt: 'Two new garage doors installed in Orleans, Ottawa — double-car upgrade',
    caption: 'Twin door install — Orleans',
    category: 'install',
  },
  nepean: {
    src: '/images/jobs/ogdr-workshop-door-hardware.jpg',
    alt: 'Two new garage doors replaced in Nepean, Ottawa',
    caption: 'Double-door replacement — Nepean',
    category: 'install',
  },
  greely: {
    src: '/images/jobs/ogdr-blue-door-side-jamb.jpg',
    alt: 'New garage door and opener installed in Greely, South Ottawa',
    caption: 'Door and opener — Greely',
    category: 'install',
  },
  stittsville: {
    src: '/images/jobs/ogdr-brown-double-garage-doors.jpg',
    alt: 'Taupe raised-panel garage door installed on a Stittsville home, West Ottawa',
    caption: 'New door install — Stittsville',
    category: 'install',
  },
  'riverside-south': {
    src: '/images/jobs/ogdr-broken-spring-on-shaft.jpg',
    alt: 'Garage door installed on a new-build home in Riverside South, Ottawa',
    caption: 'New-build install — Riverside South',
    category: 'install',
  },
  'findlay-creek': {
    src: '/images/jobs/ogdr-blue-carriage-door.jpg',
    alt: 'New insulated garage door installation in Findlay Creek, Ottawa',
    caption: 'Insulated door — Findlay Creek',
    category: 'install',
  },
  manotick: {
    src: '/images/jobs/ogdr-garage-workbench-measuring.jpg',
    alt: 'New garage door installed on an Ottawa-area estate home — Manotick service',
    caption: 'Premium install — Manotick',
    category: 'install',
  },
  'carleton-place': {
    src: '/images/jobs/ogdr-belt-drive-opener-ceiling.jpg',
    alt: 'New insulated garage door installation near Carleton Place and West Ottawa',
    caption: 'Insulated door — Carleton Place area',
    category: 'install',
  },
  'beacon-hill': {
    src: '/images/jobs/ogdr-stone-jamb-closeup.jpg',
    alt: 'Complete garage door service in Beacon Hill, East Ottawa',
    caption: 'Full service — Beacon Hill',
    category: 'repair',
  },
  'blackburn-hamlet': {
    src: '/images/jobs/ogdr-grey-interior-garage-door.jpg',
    alt: 'Garage door spring repair before and after in Blackburn Hamlet, Ottawa',
    caption: 'Spring repair — Blackburn Hamlet',
    category: 'repair',
  },
  cumberland: {
    src: '/images/jobs/ogdr-interior-two-white-doors.jpg',
    alt: 'Off-track garage door emergency repair in Cumberland, East Ottawa',
    caption: 'Emergency realignment — Cumberland',
    category: 'repair',
  },
  navan: {
    src: '/images/jobs/ogdr-grey-door-evening-lights.jpg',
    alt: 'Off-track garage door repair in Navan, rural East Ottawa',
    caption: 'Off-track repair — Navan',
    category: 'repair',
  },
  'alta-vista': {
    src: '/images/jobs/ogdr-spring-hardware-closeup.jpg',
    alt: 'Garage door spring replacement in Alta Vista, Central Ottawa',
    caption: 'Spring replacement — Alta Vista',
    category: 'repair',
  },
  'hunt-club': {
    src: '/images/jobs/ogdr-lift-cable-and-bracket.jpg',
    alt: 'Garage door cable and hardware repair in Hunt Club, Ottawa',
    caption: 'Cable repair — Hunt Club',
    category: 'repair',
  },
  westboro: {
    src: '/images/garage-door-opener-repair-ottawa.png',
    alt: 'Garage door opener repair and installation in Westboro, Ottawa',
    caption: 'Opener service — Westboro',
    category: 'repair',
  },
  vanier: {
    src: '/images/jobs/ogdr-ceiling-opener-pulley.jpg',
    alt: 'Opener gear replacement in Vanier, East Ottawa',
    caption: 'Gear replacement — Vanier',
    category: 'repair',
  },
  'rockcliffe-park': {
    src: '/images/garage-door-panel-repair-ottawa.jpg',
    alt: 'Garage door panel repair in Rockcliffe Park, Ottawa',
    caption: 'Panel repair — Rockcliffe Park',
    category: 'repair',
  },
  'sandy-hill': {
    src: '/images/jobs/ogdr-worn-springs-on-floor.jpg',
    alt: 'Garage door cable repair in Sandy Hill, downtown Ottawa',
    caption: 'Cable service — Sandy Hill',
    category: 'repair',
  },
  glebe: {
    src: '/images/jobs/ogdr-ceiling-track-and-opener.jpg',
    alt: 'Garage door opener gear repair in the Glebe, Ottawa',
    caption: 'Opener repair — Glebe',
    category: 'repair',
  },
  carp: {
    src: '/images/jobs/ogdr-interior-opener-and-tools.jpg',
    alt: 'Garage door opener gear service in Carp, West Ottawa village',
    caption: 'Opener gear — Carp',
    category: 'repair',
  },
  dunrobin: {
    src: '/images/garage-door-weather-stripping-ottawa.png',
    alt: 'Garage door weather stripping upgrade in Dunrobin, West Carleton',
    caption: 'Weather seal — Dunrobin',
    category: 'repair',
  },
  richmond: {
    src: '/images/garage-door-bottom-seal-ottawa.png',
    alt: 'Garage door bottom seal replacement in Richmond, South Ottawa',
    caption: 'Bottom seal — Richmond',
    category: 'repair',
  },
  'constance-bay': {
    src: '/images/jobs/ogdr-vertical-track-bracket.jpg',
    alt: 'Winter weather seal installation on a garage door in Constance Bay, Ottawa',
    caption: 'Winter seal — Constance Bay',
    category: 'repair',
  },
  osgoode: {
    src: '/images/jobs/ogdr-rusted-brackets-and-cables.jpg',
    alt: 'Cracked garage door panel repair in Osgoode, rural South Ottawa',
    caption: 'Panel repair — Osgoode',
    category: 'repair',
  },
  metcalfe: {
    src: '/images/jobs/ogdr-opener-on-ceiling-joists.jpg',
    alt: 'Garage door weather stripping service in Metcalfe, South Ottawa',
    caption: 'Weather seal — Metcalfe',
    category: 'repair',
  },
  kemptville: {
    src: '/images/jobs/ogdr-garage-workbench-measuring.jpg',
    alt: 'New garage door installation serving Kemptville and North Grenville from Ottawa',
    caption: 'New door — Kemptville area',
    category: 'install',
  },
  embrun: {
    src: '/images/jobs/ogdr-garage-workbench-measuring.jpg',
    alt: 'New garage door installation in Embrun and Russell Township — Ottawa crew',
    caption: 'Install — Embrun',
    category: 'install',
  },
  russell: {
    src: '/images/jobs/ogdr-blue-carriage-door.jpg',
    alt: 'New insulated garage door install serving Russell village from Ottawa',
    caption: 'Insulated install — Russell',
    category: 'install',
  },
  arnprior: {
    src: '/images/jobs/ogdr-belt-drive-opener-ceiling.jpg',
    alt: 'Insulated garage door install serving Arnprior and Ottawa Valley west',
    caption: 'Insulated door — Arnprior area',
    category: 'install',
  },
  almonte: {
    src: '/images/jobs/ogdr-blue-single-garage-door.jpg',
    alt: 'New garage door installation serving Almonte and Mississippi Mills',
    caption: 'West-valley install — Almonte',
    category: 'install',
  },
  casselman: {
    src: '/images/jobs/ogdr-blue-carriage-door.jpg',
    alt: 'New insulated garage door install in Casselman and Prescott-Russell',
    caption: 'Insulated install — Casselman',
    category: 'install',
  },
  rockland: {
    src: '/images/jobs/ogdr-workshop-door-hardware.jpg',
    alt: 'Double garage door replacement in Rockland and Clarence-Rockland',
    caption: 'Twin doors — Rockland',
    category: 'install',
  },
  'smiths-falls': {
    src: '/images/jobs/ogdr-brown-double-garage-doors.jpg',
    alt: 'Garage door installation serving Smiths Falls and the Rideau region',
    caption: 'Install — Smiths Falls area',
    category: 'install',
  },
  winchester: {
    src: '/images/jobs/ogdr-brown-double-garage-doors.jpg',
    alt: 'New garage door installation serving Winchester and North Dundas',
    caption: 'South-end install — Winchester',
    category: 'install',
  },
  limoges: {
    src: '/images/jobs/ogdr-white-double-door-windows.jpg',
    alt: 'Garage door install serving Limoges and Prescott-Russell east of Ottawa',
    caption: 'East-end install — Limoges',
    category: 'install',
  },
};

/** Homepage — new door installs (featured first). */
export const newDoorGalleryImages = [
  AREA_PHOTOS.gloucester,
  AREA_PHOTOS.kanata,
  AREA_PHOTOS.barrhaven,
  AREA_PHOTOS.orleans,
  AREA_PHOTOS.nepean,
  AREA_PHOTOS.greely,
  {
    src: '/images/jobs/ogdr-garage-workbench-measuring.jpg',
    alt: 'New garage door installed in Ottawa — raised-panel steel door on residential home',
    caption: 'New door install — Ottawa',
    category: 'install',
  },
  AREA_PHOTOS.stittsville,
];

/** Other recent work for homepage gallery (repairs + mixed). */
export const repairGalleryImages = [
  {
    src: '/images/garage-door-panel-repair-ottawa.jpg',
    alt: 'Broken garage door panel with cracked frame — panel repair Ottawa',
    caption: 'Panel repair',
    category: 'repair',
  },
  {
    src: '/images/jobs/ogdr-interior-two-white-doors.jpg',
    alt: 'Garage door off track — emergency repair Ottawa',
    caption: 'Off-track emergency',
    category: 'repair',
  },
  {
    src: '/images/jobs/ogdr-spring-hardware-closeup.jpg',
    alt: 'Broken garage door springs — spring replacement Ottawa',
    caption: 'Spring replacement',
    category: 'repair',
  },
  {
    src: '/images/jobs/ogdr-lift-cable-and-bracket.jpg',
    alt: 'Garage door lift cable repair Ottawa',
    caption: 'Cable repair',
    category: 'repair',
  },
  {
    src: '/images/garage-door-opener-repair-ottawa.png',
    alt: 'Garage door opener repair Ottawa',
    caption: 'Opener repair',
    category: 'repair',
  },
  {
    src: '/images/garage-door-weather-stripping-ottawa.png',
    alt: 'Garage door weather stripping Ottawa',
    caption: 'Weather stripping',
    category: 'repair',
  },
];

export function getAreaPhoto(slug) {
  return AREA_PHOTOS[slug] || null;
}

/** Absolute URL for Open Graph / JSON-LD image on area pages. */
export function getAreaPhotoAbsolute(slug, siteUrl) {
  const photo = getAreaPhoto(slug);
  if (!photo) return null;
  const src = photo.src;
  const og = src.startsWith('/images/jobs/') && src.endsWith('.jpg') && !src.endsWith('-og.jpg')
    ? src.replace(/\.jpg$/, '-og.jpg')
    : src;
  return og.startsWith('http') ? og : `${siteUrl}${og}`;
}

export function areaPhotoAltForMeta(areaName, slug) {
  const photo = getAreaPhoto(slug);
  if (photo?.alt) return photo.alt;
  return `Garage door repair and new door installation in ${areaName}, Ottawa`;
}
