export interface POI {
  name: string;
  book: string;
  quote: string;
  position: [number, number];
  layer: 'victim' | 'conqueror';
}

export const poiData: POI[] = [
  // Layer 1 (Victim)
  {
    name: "Ogygia (Calypso's Isle)",
    book: "Book 5",
    quote: "But as for him, he was sitting on the shore, and his eyes were never dry of tears, and his sweet life was ebbing away, as he longed for his return, for the nymph no longer pleased him.",
    position: [36.02, 14.22],
    layer: "victim"
  },
  {
    name: "Scheria (Phaeacia)",
    book: "Book 6",
    quote: "He came forth from the thicket like a mountain-bred lion, trusting in his strength... so Odysseus was about to come among the fair-tressed girls, naked as he was, for need had come upon him.",
    position: [39.62, 19.92],
    layer: "victim"
  },
  {
    name: "Skylla and Charybdis",
    book: "Book 12",
    quote: "For on the one side lay Scylla and on the other divine Charybdis terribly sucked down the salt water of the sea.",
    position: [38.25, 15.63],
    layer: "victim"
  },

  // Layer 2 (Conqueror)
  {
    name: "Ismarus (Cicones)",
    book: "Book 9",
    quote: "From Ilios the wind bore me and brought me to the Cicones, to Ismarus. There I sacked the city and slew the people.",
    position: [40.93, 25.53],
    layer: "conqueror"
  },
  {
    name: "Land of the Cyclopes",
    book: "Book 9",
    quote: "Cyclops, if any one of mortal men shall ask thee of the unsightly blinding of thine eye, say that it was Odysseus, sacker of cities, that blinded it.",
    position: [37.52, 15.08],
    layer: "conqueror"
  },
  {
    name: "Aeolia (Aeolus' Island)",
    book: "Book 10",
    quote: "He gave me a wallet of the hide of an ox of nine years old, which he flayed, and therein he bound the paths of the blustering winds.",
    position: [38.51, 14.95],
    layer: "conqueror"
  }
];
