// Venues Alex has DJ'd at, for the venue wall on /live-execution/.
// Source: Alex's event export (2026-12-18). `events` is how many events there;
// leave it out when unknown. Not listed: private residences and a corporate
// office. Same-venue rooms are merged (Ritz Charles + Pavilion; both Visionloft
// locations). To add one, add a line to its area; totals update themselves.

/** When the counts were last taken from the export. Update with the numbers. */
export const venueCountsAsOf = 'December 2026';

/** `events` counts DJ events only; `note` covers work there in other roles. */
export interface Venue { name: string; city?: string; events?: number; note?: string; }
export interface VenueArea { label: string; venues: Venue[]; }

export const venueAreas: VenueArea[] = [
  {
    label: 'Indianapolis',
    venues: [
      { name: 'Ivory Foundry', city: 'Indianapolis', events: 9 },
      { name: 'Industry', city: 'Indianapolis', events: 4 },
      { name: 'Omni Severin Hotel', city: 'Indianapolis', events: 4 },
      { name: 'Laurel Hall', city: 'Indianapolis', events: 3 },
      { name: 'The Conservatory at Evergreen', city: 'Indianapolis', events: 3 },
      { name: 'Visionloft Events', city: 'Indianapolis', events: 3 },
      { name: 'Tinker House', city: 'Indianapolis', events: 2 },
      { name: 'Bottleworks Hotel', city: 'Indianapolis', events: 1 },
      { name: 'Central Library', city: 'Indianapolis', events: 1 },
      { name: 'Community Life Center', city: 'Indianapolis', events: 1 },
      { name: 'The Country Club of Indianapolis', city: 'Indianapolis', events: 1 },
      { name: 'Crane Bay', city: 'Indianapolis', events: 1 },
      { name: 'The Cyrus Place', city: 'Indianapolis', events: 1 },
      { name: 'The Freedom Barn', city: 'Indianapolis', events: 1 },
      { name: 'Gravity Hill', city: 'Indianapolis', events: 1 },
      { name: 'JPS Events at Regions Tower', city: 'Indianapolis', events: 1 },
      { name: 'Radius', city: 'Indianapolis', events: 1 },
      { name: 'The Rathskeller', city: 'Indianapolis', events: 1 },
      { name: 'St. Mark Catholic Church', city: 'Indianapolis', events: 1 },
      { name: 'Union Station Grand Hall', city: 'Indianapolis', events: 1 },
    ],
  },
  {
    label: 'North suburbs',
    venues: [
      { name: 'The Sixpence', city: 'Whitestown', events: 10 },
      { name: 'The Ritz Charles', city: 'Carmel', events: 7 },
      { name: 'Finley Creek Vineyards', city: 'Zionsville', events: 6 },
      { name: 'The Mill Top', city: 'Noblesville', events: 4,
        note: 'plus many more on staff: security, back of house, setup and tear-down' },
      { name: 'Bash', city: 'Carmel', events: 2 },
      { name: 'Black Iris Estate', city: 'Carmel', events: 2 },
      { name: 'The Bluffs at Conner Prairie', city: 'Fishers', events: 2 },
      { name: 'The Meeting House at Village of West Clay', city: 'Carmel', events: 2 },
      { name: 'Conner Prairie', city: 'Fishers', events: 1 },
      { name: 'Coxhall Mansion', city: 'Carmel', events: 1 },
      { name: 'The Club at Holliday Farms', city: 'Zionsville', events: 1 },
      { name: 'The Hawthorns Golf & Country Club', city: 'Fishers', events: 1 },
      { name: 'Plum Creek Golf Club', city: 'Carmel', events: 1 },
      { name: 'Westwood Vowery & Estate', city: 'Westfield', events: 1 },
      { name: 'The Renaissance', city: 'Carmel' },
    ],
  },
  {
    label: 'South',
    venues: [
      { name: 'Bay Horse Inn', city: 'Greenwood', events: 14 },
      { name: 'The Wilds', city: 'Bloomington', events: 12 },
      { name: 'The Sycamore at Mallow Run', city: 'Bargersville', events: 9 },
      { name: 'Compass Park', city: 'Franklin', events: 2 },
      { name: 'Garment Factory', city: 'Franklin', events: 2 },
      { name: 'The Old Barn at Brown County', city: 'Nashville', events: 2 },
      { name: 'Folktale Event Center', city: 'Greenwood', events: 1 },
      { name: 'French Lick Resort', city: 'French Lick', events: 1 },
      { name: 'Inn at Irwin Gardens', city: 'Columbus', events: 1 },
      { name: 'Juniper Place', city: 'Martinsville', events: 1 },
      { name: 'Mill Race Center', city: 'Columbus', events: 1 },
      { name: 'St. Agnes Catholic Church', city: 'Nashville', events: 1 },
      { name: 'St. Rose of Lima Catholic Church', city: 'Franklin', events: 1 },
      { name: 'Trestle Valley Farm', city: 'Bloomfield', events: 1 },
      { name: 'Whippoorwill Hill', city: 'Bloomington', events: 1 },
    ],
  },
  {
    label: 'West',
    venues: [
      { name: '3 Fat Labs', city: 'Greencastle', events: 3 },
      { name: 'The Sycamore Winery', city: 'West Terre Haute', events: 3 },
      { name: 'New Journey Farms', city: 'Lafayette', events: 2 },
      { name: 'Terre Haute Convention Center', city: 'Terre Haute', events: 2 },
      { name: 'Ash & Oak', city: 'Avon', events: 1 },
      { name: 'Avon Gardens', city: 'Avon', events: 1 },
      { name: 'Dappled Willow', city: 'Darlington', events: 1 },
      { name: 'Hidden Hollow Farm', city: 'Crawfordsville', events: 1 },
      { name: 'Lizton Lodge', city: 'Lizton', events: 1 },
      { name: 'Owl Ridge', city: 'Greencastle', events: 1 },
      { name: 'White Chapel, Rose-Hulman', city: 'Terre Haute', events: 1 },
    ],
  },
  {
    label: 'North & East',
    venues: [
      { name: 'The Crystal Coop', city: 'Anderson', events: 3 },
      { name: 'For-Lou Farms', city: 'Greenfield', events: 2 },
      { name: 'Ball State Student Center', city: 'Muncie', events: 1 },
      { name: 'The Barn on 400', city: 'Anderson', events: 1 },
      { name: 'Ember Wood Event Center', city: 'Walton', events: 1 },
      { name: 'The Hobson', city: 'Kokomo', events: 1 },
      { name: 'Willow Acres', city: 'Middletown', events: 1 },
    ],
  },
];

const all = venueAreas.flatMap((a) => a.venues);

export const venueCount = all.length;

/** Events at the listed venues (excludes residences and the corporate office). */
export const venueEventTotal = all.reduce((n, v) => n + (v.events ?? 0), 0);

/** Venues with at least `min` events, most first (ties by name). */
export const mostPlayed = (min = 4): Venue[] =>
  all
    .filter((v) => (v.events ?? 0) >= min)
    .sort((a, b) => (b.events! - a.events!) || a.name.localeCompare(b.name));
