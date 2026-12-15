import { layoutTimeline } from "@doortrip/engine";
import type { TimelineBlock } from "@doortrip/types";
import { View } from "react-native";
import { useTheme } from "@/theme";
import { Hatch } from "./Hatch";

const HOLE = 14;

/**
 * The ticket strip: mode-coloured bars, hatched buffers, a punched hole at each hand-over.
 * Layout maths lives in @doortrip/engine, the same code the web app uses.
 */
export function JourneyStrip({ blocks }: { blocks: readonly TimelineBlock[] }) {
  const { colors, mode } = useTheme();
  const { placed } = layoutTimeline(blocks, { minWidthPct: 9 });

  return (
    <View
      style={{ height: 44 }}
      importantForAccessibility="no-hide-descendants"
      accessibilityElementsHidden
    >
      {placed.map(({ block, startPct, widthPct }) => (
        <View
          key={block.id}
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: `${startPct}%`,
            width: `${widthPct}%`,
            borderWidth: 1.5,
            borderColor: colors.ink,
            overflow: "hidden",
            backgroundColor: block.kind === "segment" ? mode(block.mode).fill : colors.paper2,
          }}
        >
          {block.kind === "buffer" ? <Hatch color={colors.ink3} /> : null}
        </View>
      ))}
      {placed.slice(1).map(({ block, startPct }) => (
        <View
          key={`hole-${block.id}`}
          style={{
            position: "absolute",
            left: `${startPct}%`,
            top: "50%",
            width: HOLE,
            height: HOLE,
            marginLeft: -HOLE / 2,
            marginTop: -HOLE / 2,
            borderRadius: HOLE / 2,
            borderWidth: 1.5,
            borderColor: colors.ink,
            backgroundColor: colors.paper2,
          }}
        />
      ))}
    </View>
  );
}
