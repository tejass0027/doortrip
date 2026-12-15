import { useId } from "react";
import { StyleSheet } from "react-native";
import Svg, { Defs, Line, Pattern, Rect } from "react-native-svg";

/** Diagonal hatching as an SVG pattern (never a gradient). Fills its parent; clip it there. */
export function Hatch({
  color,
  gap = 7,
  strokeWidth = 1.5,
}: {
  color: string;
  gap?: number;
  strokeWidth?: number;
}) {
  // useId() returns ":r1:", and a colon is not safe inside url(#...) on native.
  const id = `hatch${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <Svg style={StyleSheet.absoluteFill} width="100%" height="100%">
      <Defs>
        <Pattern
          id={id}
          width={gap}
          height={gap}
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <Line x1="0" y1="0" x2="0" y2={gap} stroke={color} strokeWidth={strokeWidth} />
        </Pattern>
      </Defs>
      <Rect width="100%" height="100%" fill={`url(#${id})`} />
    </Svg>
  );
}
