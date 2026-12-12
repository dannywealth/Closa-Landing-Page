/** Unsplash photos (Unsplash License). Width-optimised via imgix params. */
export const photo = (id: string, w = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`;

export const IMAGES = {
  highway: photo("photo-1602798415471-595a19ef43e0", 1600),
  emergency: photo("photo-1554734867-bf3c00a49371", 1400),
  workshop: photo("photo-1727893119356-1702fe921cf9", 1400),
  mechanicHands: photo("photo-1619642751034-765dfdf7c58e", 1200),
};
