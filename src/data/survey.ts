/**
 * Real survey results go here once they are collected.
 * Leave `responses` at 0 and `questions` empty until then:
 * the presentation shows a placeholder instead of a chart.
 *
 * Example of the expected shape (do NOT ship invented data):
 * {
 *   id: 'q1',
 *   text: 'On a typical weekday, how long do you play video games?',
 *   options: [ { label: 'I do not play', count: 0 }, ... ]
 * }
 */
export interface SurveyOption {
  label: string;
  count: number;
}
export interface SurveyQuestion {
  id: string;
  text: string;
  options: SurveyOption[];
}

export const survey: { responses: number; collectedOn: string | null; questions: SurveyQuestion[] } = {
  responses: 0,
  collectedOn: null,
  questions: [],
};
