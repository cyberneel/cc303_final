/**
 * Mapping the Mind of Odysseus: Data Structure
 * 
 * This file contains the foundational data for the mythological landscape.
 * Nodes are categorized as "Victim" or "Conqueror" based on Odysseus' agency.
 */

export type AgencyCategory = 'Victim' | 'Conqueror';

export interface MythologyNode {
  id: string;
  category: AgencyCategory;
  title: string;
  coordinates: [number, number]; // [Latitude, Longitude]
  book: number;
  homerQuote: string;
  homerCitation: string;
  thematicTags: string[];
  interpretiveClaim: string;
  closeReading: string[];
  discussionQuestion: string;
  secondaryAnalysis: string;
}

export const mythologyData: MythologyNode[] = [
  // VICTIM CATEGORY
  {
    id: 'ogygia',
    category: 'Victim',
    title: 'Ogygia (Calypso\'s Isle)',
    coordinates: [35.5, 14.3], // Approximate Mediterranean location
    book: 5,
    homerQuote: "But as for him, he was sitting on the shore, and his eyes were never dry of tears, and his sweet life was ebbing away as he longed for his return.",
    homerCitation: "Odyssey 5.151-158",
    thematicTags: ['nostos', 'captivity', 'identity', 'divine power'],
    interpretiveClaim: "Ogygia exposes a paradox: immortality without return is not heroic fulfillment but the suspension of human identity.",
    closeReading: [
      "The repeated image of Odysseus weeping at the shoreline frames him at a threshold he cannot cross.",
      "Kalypso's concealment offers eternal life but removes civic recognition, and therefore blocks nostos and kleos.",
      "The island functions as a beautiful prison: hospitality and coercion are fused in one divine space."
    ],
    discussionQuestion: "How does the poem force us to choose between survival and meaningful return?",
    secondaryAnalysis: "On Ogygia, Odysseus is stripped of heroic agency and held in stasis. The episode suggests that a life without social return, memory, and obligation is not a heroic end-state, even when it appears materially desirable."
  },
  {
    id: 'ithaca-bk1',
    category: 'Victim',
    title: 'Ithaca (Book 1)',
    coordinates: [38.36, 20.71],
    book: 1,
    homerQuote: "Tell me, Muse, of the man of many turns, driven far journeys, after he had sacked Troy's sacred citadel.",
    homerCitation: "Odyssey 1.1-10",
    thematicTags: ['absence', 'oikos', 'xenia', 'political disorder'],
    interpretiveClaim: "Before Odysseus appears in person, Ithaca is mapped as a social crisis produced by his absence.",
    closeReading: [
      "The proem defines Odysseus through movement and delay, while Ithaca is introduced as the destination that keeps receding.",
      "The suitors' consumption of Telemachos' household reframes xenia from reciprocal custom into predatory occupation.",
      "The epic links domestic vulnerability to political vulnerability: the damaged oikos is also a damaged polis."
    ],
    discussionQuestion: "Does Book 1 present Ithaca as a place to be restored or as a place that has already changed beyond simple recovery?",
    secondaryAnalysis: "At the opening of the epic, Ithaca is a landscape of displacement. Odysseus is present mainly as a missing function in household and kingship structures, and that absence becomes a central engine of narrative tension."
  },
  {
    id: 'scylla-charybdis',
    category: 'Victim',
    title: 'Strait of Skylla and Charybdis',
    coordinates: [38.25, 15.63],
    book: 12,
    homerQuote: "For on one side was Skylla, and on the other divine Charybdis terribly drank down the salt water of the sea.",
    homerCitation: "Odyssey 12.234-243",
    thematicTags: ['necessity', 'leadership', 'loss', 'divine limits'],
    interpretiveClaim: "At Skylla and Charybdis, agency is narrowed to choosing how to lose, not whether to lose.",
    closeReading: [
      "The strait is narrated as forced proximity: danger is defined by spatial compression, not by heroic contest.",
      "Odysseus withholds full information from the crew, revealing the ethics of command under extreme constraint.",
      "The scene resists triumphal narrative patterns by centering irreversible cost over conquest."
    ],
    discussionQuestion: "What kind of leadership does the epic endorse when every available decision is morally compromised?",
    secondaryAnalysis: "This passage complicates a simple hero-victim binary. Odysseus remains captain, but the terms of action are set by forces he cannot defeat. The poem turns tactical intelligence into damage control rather than mastery."
  },

  // CONQUEROR CATEGORY
  {
    id: 'cyclopes',
    category: 'Conqueror',
    title: 'Island of the Cyclopes',
    coordinates: [37.5, 15.1], // Near Sicily
    book: 9,
    homerQuote: "Cyclops, if any one of mortal men shall ask thee who it was that brought this shameful blindness upon thee, say it was Odysseus, sacker of cities.",
    homerCitation: "Odyssey 9.502-505",
    thematicTags: ['metis', 'kleos', 'hubris', 'xenia'],
    interpretiveClaim: "The Cyclops episode shows metis at its most brilliant and most self-defeating, because performance of fame overrides survival strategy.",
    closeReading: [
      "The name trick (Outis) protects the crew, but the later self-identification reverses that tactical gain.",
      "Polyphemos' cave is both domestic and anti-civic space, making xenia the central ethical fault line.",
      "The boast reframes escape as spectacle, inviting divine retaliation and extending the voyage's suffering."
    ],
    discussionQuestion: "Is Odysseus punished for violence itself, or for choosing reputation over prudent silence?",
    secondaryAnalysis: "Odysseus converts a scene of narrow escape into a declaration of kleos. The poem treats this as a critical turning point: strategic intelligence remains admirable, but heroic self-display incurs a long-term narrative penalty."
  },
  {
    id: 'ismarus',
    category: 'Conqueror',
    title: 'Ismarus (City of the Cicones)',
    coordinates: [40.9, 25.5],
    book: 9,
    homerQuote: "Thence the wind bore me from Ilios to Ismarus... There I sacked the city and slew the people.",
    homerCitation: "Odyssey 9.39-43",
    thematicTags: ['war memory', 'plunder', 'leadership failure', 'transition'],
    interpretiveClaim: "Ismarus marks the failure to transition from wartime raiding ethics to the demands of nostos.",
    closeReading: [
      "The sack is narrated as routine action, but the delayed departure turns victory into vulnerability.",
      "Odysseus gives prudent orders to leave; his inability to enforce discipline exposes limits of command.",
      "The counterattack by the Cicones repositions Greek violence as a cause of reciprocal destruction."
    ],
    discussionQuestion: "How does the Ismarus episode revise assumptions about who counts as 'civilized' in the epic world?",
    secondaryAnalysis: "As the first major stop after Troy, Ismarus tests whether heroic habits can adapt to peacetime goals. The answer is unstable: martial success persists, but it actively obstructs the return journey."
  },
  {
    id: 'aeolia',
    category: 'Conqueror',
    title: 'Aeolia (Island of Aiolos)',
    coordinates: [38.51, 14.95],
    book: 10,
    homerQuote: "He gave me a bag made from the hide of a nine-year-old ox, and in it he bound up the paths of the roaring winds.",
    homerCitation: "Odyssey 10.19-27",
    thematicTags: ['gift exchange', 'authority', 'trust', 'failure of secrecy'],
    interpretiveClaim: "Aiolos gives Odysseus near-total environmental control, but the gift fails because command without trust collapses.",
    closeReading: [
      "The wind-bag is a concentrated image of delegated power: Odysseus is entrusted with cosmic forces but must mediate them through a fragile crew hierarchy.",
      "The crew's suspicion that the bag contains treasure reveals unresolved tensions over status and distribution.",
      "Aiolos' refusal to help again reframes failure as moral and political, not merely technical."
    ],
    discussionQuestion: "Does this episode treat leadership failure as a personal flaw in Odysseus, a collective flaw in the crew, or both?",
    secondaryAnalysis: "Aeolia presents the conqueror mode at its limit. Odysseus gains extraordinary control, yet that control depends on social cohesion he cannot sustain. The episode sharpens the project's claim that geography in the Odyssey is always social geography."
  }
];
