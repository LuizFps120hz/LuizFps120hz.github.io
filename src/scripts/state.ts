/** Everything the scroll timeline animates. The particle scene reads it every frame. */
export type SceneState = {
  /** position in fractions of the visible width / height */
  x: number;
  y: number;
  scale: number;
  rx: number;
  ry: number;
  /** which shape the particles form: 0 orb, 1 crystals, 2 galaxy, 3 code, 4 at-sign */
  morph: number;
  /** 1 = keep turning, 0 = settle facing the camera */
  spin: number;
  alpha: number;
};

export const SHAPES = 5;

export function createState(): SceneState {
  return { x: 0.24, y: 0.04, scale: 0.78, rx: 0.15, ry: 0, morph: 0, spin: 1, alpha: 1 };
}
