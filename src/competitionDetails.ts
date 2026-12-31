export const competitionTitle = 'Nakshatra | UW\u2013Madison Indian Classical Dance Competition';
export const competitionDateLabel = 'February 27th, 2027';
export const competitionVenue = 'Shannon Hall';
export const competitionDate = '2027-02-27';
export const competitionDirections = 'Memorial Union, 800 Langdon St, Madison, WI 53706. Use the North Park Street entrance for Shannon Hall.';
export const competitionDescription =
  `Join Nakshatra 3.0, UW\u2013Madison's free Indian classical dance competition, at ${competitionVenue} on ${competitionDateLabel}. Find the map and North Park Street entrance.`;

export const eventJson = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Event',
  name: 'Nakshatra 3.0',
  description: competitionDescription,
  startDate: competitionDate,
  isAccessibleForFree: true,
  url: 'https://www.nakshatrauw.com/',
  location: {
    '@type': 'Place',
    name: competitionVenue + ', Memorial Union',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '800 Langdon St',
      addressLocality: 'Madison',
      addressRegion: 'WI',
      postalCode: '53706',
      addressCountry: 'US',
    },
  },
}).replaceAll('<', '\\u003c');
