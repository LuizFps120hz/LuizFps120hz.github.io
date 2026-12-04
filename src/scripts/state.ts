/** Values the scroll timeline animates. x/y are fractions of the viewport. */
export type CrystalState = {
  x: number;
  y: number;
  scale: number;
  rx: number;
  ry: number;
  explode: number;
  wire: number;
  solid: number;
  dust: number;
};

export function createState(): CrystalState {
  return { x: 0.25, y: 0.02, scale: 0.82, rx: 0, ry: 0, explode: 0, wire: 0.25, solid: 1, dust: 0.5 };
}

