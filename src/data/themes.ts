import type { ImageMetadata } from 'astro';
import moodFigure from '../assets/research/mmt_ddm_1.jpeg';
import diffusionFigure from '../assets/research/twitter_int_seg_1.jpeg';
import flowFigure from '../assets/research/flow_integration.webp';
import booksFigure from '../assets/research/book-space.png';
import charactersFigure from '../assets/research/character-networks.png';

export type ThemeId = 'choice' | 'stories' | 'diffusion' | 'brain';

export interface Figure { src: ImageMetadata; alt: string; caption: string }

export interface Study {
  title: string;
  text: string;
  /** Entry key in papers.bib */
  paper: string;
  figure?: Figure;
}

/** Each theme gets its own page at /research/<id>/. The first study with a figure illustrates it on /research/. */
export interface Theme {
  id: ThemeId;
  title: string;
  question: string;
  approach: string;
  studies: Study[];
}

const ccBy = 'CC BY 4.0';

export const themes: Theme[] = [
  {
    id: 'choice',
    title: 'How people choose media',
    question: 'Why this film, this song, this book, and why now?',
    approach:
      'I treat media selection as a sequence of decisions and write that process down as a formal model. Drift-diffusion models capture how a single choice unfolds. Models of learning and exploration capture how one choice shapes the next.',
    studies: [
      {
        title: 'Curious readers explore more',
        text: 'Choosing what to read looks a lot like foraging for food. Across a large real-world dataset and a controlled experiment, readers returned to the kinds of books they expected to enjoy, and also reached for unfamiliar ones when those promised to be informative. More curious people explored more and enjoyed their reading more.',
        paper: 'gong_2026_book_selection',
        figure: {
          src: booksFigure,
          alt: 'Six panels: books mapped by meaning and colored by genre, one reader’s path through that map, exploration distances, and the grid-based book selection experiment',
          caption: `Books arranged by meaning, and the paths readers take through them. Figure 1, Gong et al. (2026), PNAS Nexus, ${ccBy}.`,
        },
      },
      {
        title: 'Mood does not steer choice as expected',
        text: 'Mood management theory says we pick entertainment to repair our mood. In three decision-making experiments, people instead preferred negative, high-arousal movies, and their mood did not shape selection as the theory predicts. They were also less cautious when the options differed more in emotional tone.',
        paper: 'gong2023mmtddm',
        figure: {
          src: moodFigure,
          alt: 'Drift-diffusion model diagram, and the experiment steps: movie ratings, mood induction, check and decision task',
          caption: 'The drift-diffusion model and the movie decision task.',
        },
      },
      {
        title: 'Mental health and media preferences',
        text: 'Lonelier people showed a stronger preference for negative media. People with moderate to severe symptoms of depression and anxiety preferred lower-arousal media than healthy participants did.',
        paper: 'klein_2026_mental_health',
      },
      {
        title: 'How predictable are we?',
        text: 'In principle, about 80% of music selection and 60% of web browsing is predictable. These ceilings give media theories a benchmark to be measured against.',
        paper: 'gong_huskey_predict_2023_ccr',
      },
    ],
  },
  {
    id: 'stories',
    title: 'What makes stories work',
    question: 'Why do some stories captivate an audience while others fall flat?',
    approach:
      'I study stories from both sides. Network analysis reveals how a story is built from its characters, and eye tracking and brain imaging reveal what happens to the audience as it unfolds.',
    studies: [
      {
        title: 'The social networks inside stories',
        text: 'We mapped who interacts with whom in more than 10,000 novels and 1,000 film screenplays. Stories with less clustered characters were more popular and higher rated. Novels also did better when their characters formed distinct communities, and films when their characters were more closely connected.',
        paper: 'gong_2026_character_networks',
        figure: {
          src: charactersFigure,
          alt: 'A character network built from events in Hamlet, above the character networks of A Song of Ice and Fire and Harry Potter and the Sorcerer’s Stone',
          caption: `Building a character network from Hamlet, and the networks of two novels. Figure 1, Gong et al. (2026), Human Communication Research, ${ccBy}.`,
        },
      },
      {
        title: 'Engagement you can see in the eyes',
        text: 'When a story takes hold, viewers’ eyes move together. This shared gaze tracked how engaged people felt during a TV episode, and predicted enjoyment, interest and emotional arousal for movie trailers. In brain imaging data, it went along with shared activity in the default mode network.',
        paper: 'gong_2026_gaze_coupling',
      },
    ],
  },
  {
    id: 'diffusion',
    title: 'How information spreads',
    question: 'When does public conversation come together, and when does it split apart?',
    approach:
      'I combine network analysis, simulation and natural language processing to follow messages through social media, and to separate what spreads from person to person from what arrives all at once from outside.',
    studies: [
      {
        title: 'Shared events pull conversations together',
        text: 'Using a simulation and 18 million tweets from 2020, we found that broadcast spreading was associated with more integrated public discourse than viral spreading. Conversation moved between long periods of segregation and short bursts of integration.',
        paper: 'gong_et_al_2023_twitter',
        figure: {
          src: diffusionFigure,
          alt: 'Diagrams contrasting broadcast and viral spreading, with example hashtag counts over 2020',
          caption: 'Broadcast and viral spreading, with an example hashtag for each.',
        },
      },
      {
        title: 'Fact-checking vaccines on Facebook',
        text: 'Across 12,553 fact-checking posts, those from hospitals drew more positive comments than other sources, but less engagement. Third-party fact-checkers played a growing role over time.',
        paper: '10.2196/38423',
      },
    ],
  },
  {
    id: 'brain',
    title: 'Media and the brain',
    question: 'What happens in the brain when media absorbs us, or when we work together through it?',
    approach:
      'I use functional MRI, mobile EEG and network neuroscience to study media experiences as they happen, including with low-cost tools that more labs can afford.',
    studies: [
      {
        title: 'The brain in flow',
        text: 'Flow is the rewarding focus that comes when a task’s difficulty matches a person’s ability. We found that it is associated with a flexible and modular brain network, which may explain why flow feels both highly controlled and effortless.',
        paper: '10.1093/joc/jqab044',
        figure: {
          src: flowFigure,
          alt: 'Heat map of differences in integration between brain networks, flow versus frustration and boredom',
          caption: 'Integration between brain networks in flow, compared with frustration and boredom.',
        },
      },
      {
        title: 'Brains in sync during teamwork',
        text: 'Pairs solved tangram puzzles in augmented reality while wearing low-cost EEG headsets. Performance and trust between partners increased with the similarity of their neural responses.',
        paper: 'pena_2025_shoestring',
      },
    ],
  },
];
