/**
 * Custom-drawn icons for things Lucide does not have. Same grid and style as Lucide:
 * 24x24, stroke only, round caps and joins, drawn at stroke-width 1.5.
 * Paths are plain `d` strings so web (<path>) and native (react-native-svg <Path>) share them.
 */
export interface CustomIcon {
  viewBox: "0 0 24 24";
  paths: readonly string[];
}

const round = (value: number): number => Number(value.toFixed(2));

/** A circle as a path, so every shape is just a `d` string. */
function circle(cx: number, cy: number, r: number): string {
  return `M${round(cx - r)} ${cy}a${r} ${r} 0 1 0 ${round(2 * r)} 0a${r} ${r} 0 1 0 ${round(-2 * r)} 0`;
}

/**
 * Front view, like the Lucide vehicle icons it sits beside: domed canopy, trapezoid windscreen
 * with the handlebar across it, one headlamp, one front wheel, a rear wheel showing each side.
 */
export const autoRickshaw: CustomIcon = {
  viewBox: "0 0 24 24",
  paths: [
    "M3 10V8.6C3 5.8 5.5 4 8.5 4H15.5C18.5 4 21 5.8 21 8.6V10Z",
    "M5.75 10L6.75 14.5H17.25L18.25 10",
    "M6.75 14.5V18H17.25V14.5",
    "M8.5 12.25H15.5",
    circle(12, 16.25, 0.9),
    "M3.5 14.5V19.75",
    "M20.5 14.5V19.75",
    "M11 18V21H13V18",
  ],
};

/** Front view of a Mumbai suburban EMU: pantograph, destination board, big windscreen, two lamps. */
export const mumbaiLocal: CustomIcon = {
  viewBox: "0 0 24 24",
  paths: [
    "M9.75 2.75H14.25",
    "M9.5 6L12 2.75L14.5 6",
    "M8 6H16A2.5 2.5 0 0 1 18.5 8.5V16A2.5 2.5 0 0 1 16 18.5H8A2.5 2.5 0 0 1 5.5 16V8.5A2.5 2.5 0 0 1 8 6Z",
    "M8 9H16V13.5H8Z",
    "M12 9V13.5",
    "M8.75 16.25H8.76",
    "M15.25 16.25H15.26",
    "M8 18.5L6.5 21.5",
    "M16 18.5L17.5 21.5",
  ],
};

export const customIcons = { autoRickshaw, mumbaiLocal } as const;
