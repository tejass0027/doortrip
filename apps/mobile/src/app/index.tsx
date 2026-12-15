import {
  formatClock,
  formatDuration,
  formatINR,
  sampleJourneys,
  sampleRoute,
  summarize,
} from "@doortrip/engine";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Line, Path } from "react-native-svg";
import { JourneyStrip } from "@/components/JourneyStrip";
import { useTheme } from "@/theme";

const caps = { letterSpacing: 1.4 } as const;

/** The wordmark: a yellow arched door with an ink knob, then the name. */
function Wordmark() {
  const { colors } = useTheme();
  return (
    <View className="flex-row items-center gap-2">
      <Svg width={26} height={26} viewBox="0 0 26 26">
        <Path
          d="M3 25V12C3 6.5 7.5 2 13 2C18.5 2 23 6.5 23 12V25Z"
          fill={colors.accent}
          stroke={colors.ink}
          strokeWidth={1.75}
        />
        <Path d="M16.5 15V15.01" stroke={colors.ink} strokeWidth={3} strokeLinecap="round" />
      </Svg>
      <Text className="font-display text-xl text-ink">DoorTrip</Text>
    </View>
  );
}

/** A dotted tear line, with half-circle notches biting into both edges of the ticket. */
function Perforation() {
  const { colors } = useTheme();
  return (
    <View style={{ height: 14, justifyContent: "center" }}>
      <Svg width="100%" height={2}>
        <Line
          x1="14"
          y1="1"
          x2="99%"
          y2="1"
          stroke={colors.ink3}
          strokeWidth={2}
          strokeDasharray="1 6"
          strokeLinecap="round"
        />
      </Svg>
      {[-1, 1].map((side) => (
        <View
          key={side}
          style={{
            position: "absolute",
            top: 0,
            [side < 0 ? "left" : "right"]: -8.5,
            width: 14,
            height: 14,
            borderRadius: 7,
            backgroundColor: colors.paper,
            borderWidth: 1.5,
            borderColor: colors.ink,
          }}
        />
      ))}
    </View>
  );
}

/** One amber digit on a black cell, like a station departure board. */
function BoardCell({ char }: { char: string }) {
  return (
    <View className="mr-1 min-w-9 items-center bg-board px-1.5 py-1">
      <Text className="font-mono-medium text-3xl text-on-board">{char}</Text>
    </View>
  );
}

function DepartureBoard({ at }: { at: string }) {
  const [time = "", meridiem = ""] = formatClock(at).split(" ");
  return (
    <View className="flex-row items-end" accessible accessibilityLabel={formatClock(at)}>
      {time.split("").map((char, index) =>
        char === ":" ? (
          <Text key={index} className="mr-1 font-mono-medium text-3xl text-ink">
            :
          </Text>
        ) : (
          <BoardCell key={index} char={char} />
        ),
      )}
      <Text className="mb-1.5 ml-1 font-sans-semibold text-sm text-ink" style={caps}>
        {meridiem.toUpperCase()}
      </Text>
    </View>
  );
}

function Button({ label }: { label: string }) {
  const { colors } = useTheme();
  return (
    // A second view sits 2px down and right behind the button: a hard ink "stamp" shadow
    // that looks the same on iOS and Android (native shadows only blur).
    <View style={{ alignSelf: "flex-start", paddingRight: 2, paddingBottom: 2 }}>
      <View
        style={{
          position: "absolute",
          left: 2,
          top: 2,
          right: 0,
          bottom: 0,
          backgroundColor: colors.ink,
        }}
      />
      <Pressable
        accessibilityRole="button"
        className="min-h-12 justify-center border-[1.5px] border-ink bg-accent px-5 active:translate-x-0.5 active:translate-y-0.5"
      >
        <Text className="font-sans-semibold text-sm uppercase text-on-accent" style={caps}>
          {label}
        </Text>
      </Pressable>
    </View>
  );
}

export default function Home() {
  const { colors } = useTheme();
  const ticket = sampleJourneys[0];
  if (!ticket) return null;
  const summary = summarize(ticket.blocks);

  return (
    <SafeAreaView className="flex-1 bg-paper" edges={["top", "left", "right"]}>
      <ScrollView contentContainerClassName="px-5 pb-10" showsVerticalScrollIndicator={false}>
        <View className="py-4">
          <Wordmark />
        </View>

        <View style={{ borderTopWidth: 3, borderColor: colors.ink }} className="pt-7">
          <Text className="font-mono text-sm text-ink-2">India · door to door</Text>
          <Text className="mt-2 font-display text-3xl text-ink">
            Leave by 5:40 am. Silk Board won&apos;t wait for you.
          </Text>
        </View>

        <View className="mt-8 overflow-hidden border-[1.5px] border-ink bg-paper">
          <View className="flex-row items-center justify-between bg-ink px-4 py-2.5">
            <Text className="font-mono-medium text-micro uppercase text-paper" style={caps}>
              {ticket.index} · Premium Express
            </Text>
            <Text className="font-mono text-micro uppercase text-paper" style={caps}>
              {ticket.serial}
            </Text>
          </View>
          <Perforation />

          <View className="px-4 pb-5 pt-2">
            <View className="flex-row items-center justify-between">
              <View>
                <Text className="font-mono-medium text-4xl text-ink">{sampleRoute.from.code}</Text>
                <Text className="font-sans text-micro uppercase text-ink-2" style={caps}>
                  {sampleRoute.from.name}
                </Text>
              </View>
              <Text className="font-mono text-2xl text-ink">→</Text>
              <View className="items-end">
                <Text className="font-mono-medium text-4xl text-ink">{sampleRoute.to.code}</Text>
                <Text className="font-sans text-micro uppercase text-ink-2" style={caps}>
                  {sampleRoute.to.name}
                </Text>
              </View>
            </View>

            <Text className="mt-6 font-sans-medium text-micro uppercase text-ink-2" style={caps}>
              Door to door
            </Text>
            <Text className="font-display text-5xl text-ink">
              {formatDuration(summary.totalMinutes)}
            </Text>

            <Text className="mt-5 font-sans-medium text-micro uppercase text-ink-2" style={caps}>
              Leave home by
            </Text>
            <View className="mt-2">
              <DepartureBoard at={ticket.leaveAt} />
            </View>

            <Text className="mt-5 font-sans-medium text-micro uppercase text-ink-2" style={caps}>
              All fares and fees
            </Text>
            <Text className="font-mono-medium text-3xl text-ink">{formatINR(summary.costInr)}</Text>

            <View className="mb-5 mt-6">
              <JourneyStrip blocks={ticket.blocks} />
            </View>

            <Button label="Book this" />
          </View>
        </View>

        <Text className="mt-8 font-sans text-sm text-ink-3">
          Sample data. Real fares and times arrive in Phase 2.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}
