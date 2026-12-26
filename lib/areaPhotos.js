/**
 * Unique work photos per service area — hosted on this site.
 * Each suburb page that shows a photo uses a photo no other suburb page uses.
 * Smaller outer-town pages have no entry here, so their photo slot is omitted.
 * Alt text and captions describe only what is visible in the photo.
 */

/** @type {Record<string, { src: string, alt: string, caption: string, category: 'install' | 'repair' }>} */
const AREA_PHOTOS = {
  kanata: {
    src: '/images/jobs/ogdr-blue-single-garage-door.jpg',
    alt: 'Grey raised-panel garage door with a row of small windows across the top, set in a brick wall',
    caption: 'Grey raised-panel garage door with top windows',
    category: 'install',
  },
  barrhaven: {
    src: '/images/jobs/ogdr-blue-door-side-jamb.jpg',
    alt: 'Blue carriage-style garage door with raised panels, framed by a brick wall',
    caption: 'Blue carriage-style garage door',
    category: 'install',
  },
  orleans: {
    src: '/images/jobs/ogdr-three-black-carriage-doors.jpg',
    alt: 'Three black carriage-style garage doors with top windows on a brick house',
    caption: 'Three black carriage-style garage doors',
    category: 'install',
  },
  nepean: {
    src: '/images/jobs/ogdr-interior-two-white-doors.jpg',
    alt: 'Two white sectional garage doors seen from inside the garage, with an opener overhead',
    caption: 'Two white garage doors, inside view',
    category: 'install',
  },
  stittsville: {
    src: '/images/jobs/ogdr-white-interior-door-shelves.jpg',
    alt: 'White sectional garage door seen from inside, with storage shelves on both sides',
    caption: 'White garage door from inside the garage',
    category: 'install',
  },
  gloucester: {
    src: '/images/jobs/ogdr-grey-door-evening-lights.jpg',
    alt: 'Grey sectional garage door at night, with string lights above and a car parked in front',
    caption: 'Grey garage door at night',
    category: 'install',
  },
  greely: {
    src: '/images/jobs/ogdr-blue-carriage-door.jpg',
    alt: 'Inside view of the top of a garage door with windows, showing the lift cables and track',
    caption: 'Top of a garage door from inside, with cables and track',
    category: 'repair',
  },
  'riverside-south': {
    src: '/images/jobs/ogdr-liftmaster-opener-light-on.jpg',
    alt: 'LiftMaster garage door opener with its light on, mounted to the garage ceiling',
    caption: 'Ceiling-mounted LiftMaster opener with the light on',
    category: 'repair',
  },
  'findlay-creek': {
    src: '/images/jobs/ogdr-ceiling-track-and-opener.jpg',
    alt: 'Red and white garage door opener hanging from the ceiling beside the opener rail',
    caption: 'Garage door opener and rail on the ceiling',
    category: 'repair',
  },
  manotick: {
    src: '/images/jobs/ogdr-stone-jamb-closeup.jpg',
    alt: 'Close-up of a stone wall beside a garage door frame, with a window in the door',
    caption: 'Stone jamb beside a garage door',
    category: 'install',
  },
  'beacon-hill': {
    src: '/images/jobs/ogdr-vertical-track-bracket.jpg',
    alt: 'Vertical garage door track and mounting bracket on a white interior wall',
    caption: 'Vertical garage door track and bracket',
    category: 'repair',
  },
  'blackburn-hamlet': {
    src: '/images/jobs/ogdr-grey-interior-garage-door.jpg',
    alt: 'Black torsion spring on its shaft above the inside of a garage door',
    caption: 'Torsion spring above the garage door',
    category: 'repair',
  },
  'alta-vista': {
    src: '/images/jobs/ogdr-spring-hardware-closeup.jpg',
    alt: 'Garage door torsion spring, a coiled cable, and a sensor laid out on a concrete floor',
    caption: 'Torsion spring and cable on the floor',
    category: 'repair',
  },
  'hunt-club': {
    src: '/images/jobs/ogdr-lift-cable-and-bracket.jpg',
    alt: 'Hand holding a garage door lift cable beside the door track',
    caption: 'Lift cable beside the garage door track',
    category: 'repair',
  },
  westboro: {
    src: '/images/garage-door-opener-repair-ottawa.png',
    alt: 'Garage door opener mounted on the ceiling, with the closed garage door and its windows behind',
    caption: 'Ceiling-mounted garage door opener',
    category: 'repair',
  },
  vanier: {
    src: '/images/jobs/ogdr-chewed-opener-drive-gear.jpg',
    alt: 'Worn white plastic opener drive gear with chewed teeth, on a metal shaft above a round plate',
    caption: 'Worn opener drive gear with chewed teeth',
    category: 'repair',
  },
  glebe: {
    src: '/images/jobs/ogdr-worn-drive-gear-in-opener.jpg',
    alt: 'Worn white drive gear inside an opened garage door opener',
    caption: 'Worn drive gear inside a garage door opener',
    category: 'repair',
  },
  'sandy-hill': {
    src: '/images/jobs/ogdr-cable-drum-and-curved-track.jpg',
    alt: 'Cable drum and lift cable at the end of the torsion shaft, above the curved garage door track',
    caption: 'Cable drum and lift cable above the track',
    category: 'repair',
  },
  'rockcliffe-park': {
    src: '/images/jobs/ogdr-fitting-door-panel-edge.jpg',
    alt: 'Gloved hand fitting the edge of a white garage door panel beside exposed wood framing',
    caption: 'Fitting the edge of a garage door panel',
    category: 'repair',
  },
  cumberland: {
    src: '/images/jobs/ogdr-track-install-level-and-drill.jpg',
    alt: 'Vertical garage door track beside an unfinished wood wall, with a level and a drill on the floor',
    caption: 'Garage door track with a level and drill on the floor',
    category: 'repair',
  },
};

/** Homepage — new door installs (featured first). Not rendered by any page today. */
export const newDoorGalleryImages = [
  AREA_PHOTOS.kanata,
  AREA_PHOTOS.barrhaven,
  AREA_PHOTOS.orleans,
  AREA_PHOTOS.nepean,
  AREA_PHOTOS.stittsville,
  AREA_PHOTOS.gloucester,
];

/** Other recent work for homepage gallery (repairs + mixed). Not rendered by any page today. */
export const repairGalleryImages = [
  AREA_PHOTOS['blackburn-hamlet'],
  AREA_PHOTOS['alta-vista'],
  AREA_PHOTOS['hunt-club'],
  AREA_PHOTOS['sandy-hill'],
  AREA_PHOTOS.westboro,
  {
    src: '/images/garage-door-weather-stripping-ottawa.png',
    alt: 'White weather seal strip along the edge of a garage door frame',
    caption: 'Weather seal strip',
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
