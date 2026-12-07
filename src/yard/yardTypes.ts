export const YARD_VARIETIES = [
  'Climbing rose',
  'Damask rose',
  'Moss rose',
  'Pink bud',
] as const;

export type YardVariety = (typeof YARD_VARIETIES)[number];

export type YardRow = {
  id: string;
  dayKey: string;
  variety: YardVariety;
  struck: boolean;
};

export type YardBook = {
  rows: YardRow[];
};
