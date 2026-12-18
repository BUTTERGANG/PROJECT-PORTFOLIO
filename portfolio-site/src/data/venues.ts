// Venues Alex has DJ'd at, grouped by kind of space for the venue wall on
// /live-execution/. `city` is optional: leave it out rather than guess.
// To add a venue, add a line to the right group; the headline count updates itself.

export interface Venue { name: string; city?: string; }
export interface VenueGroup { label: string; venues: Venue[]; }

export const venueGroups: VenueGroup[] = [
  {
    label: 'Hotels & ballrooms',
    venues: [
      { name: 'The Omni', city: 'Indianapolis' },
      { name: 'Union Station Ballroom', city: 'Indianapolis' },
      { name: 'The Ritz Charles', city: 'Carmel' },
      { name: 'The Renaissance', city: 'Carmel' },
      { name: 'The Mill Top', city: 'Noblesville' },
    ],
  },
  {
    label: 'Historic houses & estates',
    venues: [
      { name: 'Laurel Hall', city: 'Indianapolis' },
      { name: 'The Rathskeller', city: 'Indianapolis' },
      { name: 'Coxhall Mansion', city: 'Carmel' },
      { name: 'The Bluffs at Conner Prairie', city: 'Fishers' },
      { name: 'Black Iris Estate', city: 'Fishers' },
    ],
  },
  {
    label: 'Lofts & urban spaces',
    venues: [
      { name: 'Crane Bay', city: 'Indianapolis' },
      { name: 'Regions Tower', city: 'Indianapolis' },
      { name: 'Visionloft Events', city: 'Indianapolis' },
      { name: 'Bash', city: 'Carmel' },
      { name: 'Industry', city: 'Indianapolis' },
      { name: 'Three Fat Labs' },
    ],
  },
  {
    label: 'Country clubs',
    venues: [
      { name: 'Indianapolis Country Club', city: 'Indianapolis' },
      { name: 'Holliday Farms Country Club', city: 'Zionsville' },
    ],
  },
  {
    label: 'Barns, wineries & outdoors',
    venues: [
      { name: 'The Sycamore at Mallow Run', city: 'Bargersville' },
      { name: 'The Crystal Coop', city: 'Anderson' },
      { name: 'The Wilds' },
      { name: 'The Barn at Bay Horse Inn' },
    ],
  },
];

export const venueCount = venueGroups.reduce((n, g) => n + g.venues.length, 0);
