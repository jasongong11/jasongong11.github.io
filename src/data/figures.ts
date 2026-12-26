import type { ImageMetadata } from 'astro';
import arTangram from '../assets/figures/ar-tangram.png';
import bookSpace from '../assets/figures/book-space.png';
import characterNetworks from '../assets/figures/character-networks.png';
import driftDiffusion from '../assets/figures/drift-diffusion.png';
import factCheckSources from '../assets/figures/fact-check-sources.png';
import flowNetworks from '../assets/figures/flow-networks.png';
import gazeCoupling from '../assets/figures/gaze-coupling.png';
import mentalHealth from '../assets/figures/mental-health.png';
import moodChoice from '../assets/figures/mmt_ddm_1.jpeg';
import onlinePipeline from '../assets/figures/online-pipeline.png';
import predictability from '../assets/figures/predictability.png';
import sequentialChoice from '../assets/figures/sequential-choice.png';
import spreading from '../assets/figures/twitter_int_seg_1.jpeg';

export interface Figure { src: ImageMetadata; alt: string; caption: string }

/** One figure per paper, by its key in papers.bib. Shown on the publications and research pages. */
export const figures: Record<string, Figure> = {
  gong_2026_gaze_coupling: {
    src: gazeCoupling,
    alt: 'Three viewers watch a film scene; two look at the same character and one looks elsewhere. Line plots show aligned viewers’ signals following the group average',
    caption: 'Viewers who follow the story look at the same things at the same time. Figure 1, Gong et al. (2026), preprint.',
  },
  gong_2026_character_networks: {
    src: characterNetworks,
    alt: 'A character network built from events in Hamlet, above the character networks of A Song of Ice and Fire and Harry Potter and the Sorcerer’s Stone',
    caption: 'Building a character network from Hamlet, and the networks of two novels. Figure 1, Gong et al. (2026), Human Communication Research, CC BY 4.0.',
  },
  klein_2026_mental_health: {
    src: mentalHealth,
    alt: 'Diagram of a drift-diffusion model beside a person at a laptop choosing between pairs of movie summaries',
    caption: 'The decision model, and the movie choice task participants completed. Figure 1, Klein et al. (2026), Communication and Change, CC BY 4.0.',
  },
  gong_2026_book_selection: {
    src: bookSpace,
    alt: 'Six panels: books mapped by meaning and colored by genre, one reader’s path through that map, exploration distances, and the grid-based book selection experiment',
    caption: 'Books arranged by meaning, and the paths readers take through them. Figure 1, Gong et al. (2026), PNAS Nexus, CC BY 4.0.',
  },
  pena_2025_shoestring: {
    src: arTangram,
    alt: 'Two augmented reality screens showing gray tangram figures on a table; one figure is highlighted in green on the director’s screen',
    caption: 'The augmented reality tangram task, as each partner sees it. Figure 1, Peña et al. (2025), Journal of Media Psychology.',
  },
  gong2023chapterentertainment: {
    src: driftDiffusion,
    alt: 'Drift-diffusion model: noisy lines move from a starting point to an upper or lower boundary, with response time distributions above and below',
    caption: 'How the drift-diffusion model describes a decision. Figure 1, Gong & Huskey (2024), De Gruyter.',
  },
  gong_huskey_2023_hcr: {
    src: sequentialChoice,
    alt: 'Two diagrams: a single choice shaped by media and user features, and a chain of choices in which each one changes the user’s state before the next',
    caption: 'Media choice as a single moment, and as a sequence. Figure 1, Gong & Huskey (2024), Human Communication Research.',
  },
  gong_huskey_predict_2023_ccr: {
    src: predictability,
    alt: 'Distributions of entropy and maximum predictability for music listening, compared with uncorrelated and random behavior',
    caption: 'Entropy and maximum predictability of music listening. Figure 2, Gong & Huskey (2023), Computational Communication Research, CC BY 4.0.',
  },
  gong2023mmtabs: {
    src: onlinePipeline,
    alt: 'Five steps of an online experiment: recruiting, prior questionnaire, experiment and data collection, post questionnaire, and compensation',
    caption: 'The steps of an online experiment. Figure 2, Gong & Huskey (2025), American Behavioral Scientist.',
  },
  gong2023mmtddm: {
    src: moodChoice,
    alt: 'Drift-diffusion model diagram, and the experiment steps: movie ratings, mood induction, check and decision task',
    caption: 'The drift-diffusion model and the movie decision task. From Gong et al. (2023), Journal of Communication.',
  },
  gong_et_al_2023_twitter: {
    src: spreading,
    alt: 'Diagrams contrasting broadcast and viral spreading, with example hashtag counts over 2020',
    caption: 'Broadcast and viral spreading, with an example hashtag for each. From Gong et al. (2023), Journal of Communication.',
  },
  '10.2196/38423': {
    src: factCheckSources,
    alt: 'Stacked bars showing the monthly share of fact-checking posts from hospitals, news media, third-party fact-checkers and health media, 2020 to 2022',
    caption: 'Who posted vaccine fact-checks each month. Figure 8, Xue et al. (2022), Journal of Medical Internet Research, CC BY 4.0.',
  },
  '10.1093/joc/jqab044': {
    src: flowNetworks,
    alt: 'Analysis steps from brain regions and their activity over time to connection matrices, a brain network and network communities',
    caption: 'From brain activity to networks that change over time. Figure 1, Huskey et al. (2022), Journal of Communication.',
  },
};
