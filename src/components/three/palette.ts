// Lava colors as [r, g, b] in 0..1, passed straight to the shaders.
// The lava itself stays bright in both themes (it's a light source);
// only the cooled crust changes, so light mode shows glowing veins on sand.

type RGB = [number, number, number];

const hex = (h: string): RGB => [
  parseInt(h.slice(1, 3), 16) / 255,
  parseInt(h.slice(3, 5), 16) / 255,
  parseInt(h.slice(5, 7), 16) / 255,
];

export const LAVA_COLORS = {
  magma: hex("#ff4d00"),
  molten: hex("#ffb400"),
};

export type LavaPalette = { crust: RGB; crustAlpha: number };

export const LAVA_PALETTES: Record<"dark" | "light", LavaPalette> = {
  dark: { crust: hex("#160d0a"), crustAlpha: 0.92 },
  light: { crust: hex("#3a2219"), crustAlpha: 0.14 },
};
