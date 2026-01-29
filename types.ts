
export interface VocabularyEntry {
  latin: string;
  forms?: string;
  meaning: string;
  exampleSentence: string;
  exampleTranslation: string;
  ppp?: string;
  tag: number;
}

export interface Exercise {
  latinSentence: string;
  germanTranslation: string;
  pppWord: string;
  explanation: string;
}

export enum AppState {
  HOME = 'HOME',
  LEARNING = 'LEARNING',
  EXERCISING = 'EXERCISING',
}
