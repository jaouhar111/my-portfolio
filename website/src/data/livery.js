// Everything that ties the site to the real team lives here, so the livery can
// be made neutral in one place (empty `team`, no `logos`) before publishing.
// logos: [{ src: "/livery/file.svg", alt: "Name" }]
export const livery = {
  team: "Mercedes-AMG PETRONAS F1",
  season: "2026",
  number: "11",
  logos: [],
};

// Both files must share the same size and framing, on a transparent background.
export const pilotImages = {
  face: "/img/pilot/face.webp",
  helmet: "/img/pilot/helmet.webp",
};

export const contactPhoto = "/img/pilot/paddock.webp";
export const garagePhoto = "/img/pilot/garage.webp";
export const portraitPhoto = "/img/pilot/portrait.webp";
