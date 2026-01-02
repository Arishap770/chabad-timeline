// Coordinates for major Chabad historical locations
export interface LocationCoord {
  name: string
  lat: number
  lng: number
  events: Array<{ title: string; eventId?: string }>
  image?: string
}

export const locationCoordinates: Record<string, LocationCoord> = {
  "Liozna, Belarus": {
    name: "Liozna, Belarus",
    lat: 54.3333,
    lng: 27.1667,
    events: [
      { title: "Birth of the Alter Rebbe", eventId: "birth-of-alter-rebbe" },
      { title: "Birth of the Mitteler Rebbe" },
    ],
    image: "/liozna.jpg",
  },
  "Liozna, Russia": {
    name: "Liozna, Russia",
    lat: 54.3333,
    lng: 27.1667,
    events: [
      { title: "Alter Rebbe's Life in Liozna", eventId: "birth-of-alter-rebbe" },
      { title: "Mitteler Rebbe's Early Years" },
    ],
    image: "/liozna.jpg",
  },
  "Slavuta, Ukraine": {
    name: "Slavuta, Ukraine",
    lat: 50.0833,
    lng: 29.25,
    events: [{ title: "Alter Rebbe's Work in Slavuta" }],
  },
  "S. Petersburg, Russia": {
    name: "Saint Petersburg, Russia",
    lat: 59.9311,
    lng: 30.3609,
    events: [{ title: "Alter Rebbe's Audience with the Czar" }],
  },
  "Piyena, Russia": {
    name: "Piyena, Russia",
    lat: 56.0833,
    lng: 27.85,
    events: [{ title: "Mitteler Rebbe Leadership" }],
    image: "/pyieniya.jpg",
  },
  "Lubavitch, Russia": {
    name: "Lubavitch, Russia",
    lat: 55.5167,
    lng: 30.3667,
    events: [
      { title: "Tzemach Tzedek Moves Leadership" },
      { title: "Rebbe Maharash Born" },
      { title: "Rebbe Rashab's Leadership" },
      { title: "Rebbe Rashab Passes Away" },
      { title: "Frierdiker Rebbe Born", eventId: "birth-of-frierdiker-rebbe" },
      { title: "Tomchei Temimim Founded" },
    ],
    image: "/lubavitch.jpg",
  },
  "Vitebsk, Russia": {
    name: "Vitebsk, Russia",
    lat: 54.1667,
    lng: 30.2,
    events: [{ title: "Mitteler Rebbe Leadership" }],
    image: "/vitebsk.jpg",
  },
  "Niezhin, Russia": {
    name: "Niezhin, Russia",
    lat: 51.75,
    lng: 31.8833,
    events: [{ title: "Mitteler Rebbe's Work" }],
  },
  "Babinovitch, Russia": {
    name: "Babinovitch, Russia",
    lat: 55.2667,
    lng: 27.35,
    events: [{ title: "Rebbe Rashab Born" }],
  },
  "Nikolayev, Russia": {
    name: "Nikolayev, Russia",
    lat: 46.975,
    lng: 31.9711,
    events: [{ title: "Rebbe Born", eventId: "birthday-of-rebbe" }],
    image: "/mykolayiv.webp",
  },
  "Rostov, Russia": {
    name: "Rostov-on-Don, Russia",
    lat: 47.2314,
    lng: 39.7167,
    events: [{ title: "Rebbe's Leadership Era" }],
    image: "/rostov.jpg",
  },
  "Leningrad, Soviet Union": {
    name: "Leningrad, Soviet Union",
    lat: 59.9311,
    lng: 30.3609,
    events: [{ title: "Frierdiker Rebbe Arrested", eventId: "frierdiker-rebbe-arrested" }],
    image: "/leningrad.jpg",
  },
  "Brooklyn, New York": {
    name: "Brooklyn, New York",
    lat: 40.6782,
    lng: -73.9442,
    events: [
      { title: "Frierdiker Rebbe Arrives in America", eventId: "frierdiker-rebbe-arrives-america" },
      { title: "Rebbe and Rebbetzin Arrive", eventId: "rebbe-rebbetzin-arrive-america" },
      { title: "Rebbe's Leadership Begins", eventId: "kabolas-hanisius-rebbe" },
      { title: "Rebbe Passes Away", eventId: "lubavitcher-rebbe-passes-away" },
    ],
    image: "/770.webp",
  },
  "New York, USA": {
    name: "New York, USA",
    lat: 40.7128,
    lng: -74.006,
    events: [
      { title: "Frierdiker Rebbe's Arrival" },
      { title: "Rebbe and Rebbetzin Arrival" },
    ],
  },
  "Warsaw, Poland": {
    name: "Warsaw, Poland",
    lat: 52.2297,
    lng: 21.0122,
    events: [{ title: "Wedding of Rebbe and Rebbetzin", eventId: "rebbe-rebbetzin-wedding-anniversary" }],
    image: "/warsaw.jpg",
  },
}

export function getCoordinatesForLocation(location: string): LocationCoord | null {
  return locationCoordinates[location] || null
}
