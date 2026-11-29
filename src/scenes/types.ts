import type React from 'react';

export interface SceneProps {
  step: number;
  /** True in emergency mode, print/PDF mode and previews: no interaction, everything visible. */
  isStatic: boolean;
}

export type Mood = 'sunset' | 'dusk' | 'night' | 'deep' | 'dawn' | 'void';

export interface SceneDef {
  id: string;
  code: string;
  title: string;
  mood: Mood;
  steps: number;
  /** Suggested speaking time in seconds. */
  duration: number;
  /** Appendix scenes are outside the main 15-minute flow; reach them with M (mission overview). */
  appendix?: boolean;
  hud?: boolean;
  notes: string[];
  sources: string[];
  interactive?: string;
  Component: React.FC<SceneProps>;
}
