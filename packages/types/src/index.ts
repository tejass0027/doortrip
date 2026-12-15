import { z } from "zod";

/** Every way a segment can be travelled. `local` is a suburban/Mumbai-local train. */
export const modeSchema = z.enum([
  "flight",
  "train",
  "local",
  "cab",
  "auto",
  "metro",
  "bus",
  "walk",
]);
export type Mode = z.infer<typeof modeSchema>;

/** Modes that own a colour in the palette. `local` shares the Train colour. */
export type ModeColorKey = Exclude<Mode, "local">;

export function modeColorKey(mode: Mode): ModeColorKey {
  return mode === "local" ? "train" : mode;
}

export const optionKindSchema = z.enum(["premium-express", "smart-hybrid", "budget-backpacker"]);
export type OptionKind = z.infer<typeof optionKindSchema>;

export const legSchema = z.enum(["first", "middle", "last"]);
export type Leg = z.infer<typeof legSchema>;

const segmentBlockSchema = z.object({
  kind: z.literal("segment"),
  id: z.string().min(1),
  mode: modeSchema,
  leg: legSchema.optional(),
  /** Short human title, e.g. "Cab to Kempegowda Airport". */
  label: z.string().min(1),
  from: z.string().optional(),
  to: z.string().optional(),
  minutes: z.number().positive(),
  costInr: z.number().nonnegative().optional(),
  /** True when the figure is an estimate rather than live data. Always label it "approx". */
  approx: z.boolean().optional(),
});

const bufferBlockSchema = z.object({
  kind: z.literal("buffer"),
  id: z.string().min(1),
  /** e.g. "Check-in + security". */
  label: z.string().min(1),
  minutes: z.number().positive(),
  /** Why the buffer is this long, e.g. "Big metro airport, Friday evening". */
  reason: z.string().optional(),
});

/** One block on a journey timeline: a travelled segment or a buffer. */
export const timelineBlockSchema = z.discriminatedUnion("kind", [
  segmentBlockSchema,
  bufferBlockSchema,
]);

export type SegmentBlock = z.infer<typeof segmentBlockSchema>;
export type BufferBlock = z.infer<typeof bufferBlockSchema>;
export type TimelineBlock = z.infer<typeof timelineBlockSchema>;
