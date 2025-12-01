export enum GameState {
  MENU = 'MENU',
  PLAYING = 'PLAYING',
  FEEDBACK = 'FEEDBACK', // New state for showing the result of a choice
  GAME_OVER = 'GAME_OVER',
  LEVEL_COMPLETE = 'LEVEL_COMPLETE'
}

export enum ItemType {
  AI = 'AI',
  NON_AI = 'NON_AI'
}

export interface GameItemConfig {
  id: string;
  text: string;
  type: ItemType;
  description: string; // Basic description
  reason: string;      // Educational explanation (Why is it AI/Not AI?)
  icon?: string;
}

export interface Difficulty {
  level: number;
  name: string;
  description: string;
  itemsToPass: number;
  allowedMistakes: number;
  itemPoolIds: string[]; // Specific items for this level to control curriculum
}
