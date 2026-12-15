"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Badge } from "@/components/ui/Badge";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/Tabs";
import { Toggle } from "@/components/ui/Toggle";
import { ToastProvider, useToast } from "@/components/ui/Toast";
import { ModeIcon } from "@/components/signature/ModeIcon";

export function FormDemo() {
  return (
    <div className="grid gap-5">
      <Input
        label="Pick-up address"
        placeholder="14, 4th Cross, HSR Layout"
        hint="The exact door. We time the cab from here."
      />
      <Input label="Flight" leading="6E" defaultValue="5342" inputMode="numeric" />
      <Input
        label="Drop address"
        defaultValue="Bandra W"
        error="We could not find that. Try the pin code."
      />
      <Select
        label="Departure airport"
        defaultValue="blr"
        options={[
          { value: "blr", label: "Kempegowda International", meta: "BLR" },
          { value: "hbx", label: "Hubballi", meta: "HBX" },
          { value: "myq", label: "Mysuru", meta: "MYQ" },
        ]}
      />
      <div className="grid gap-1 border-t-[1.5px] border-ink pt-3">
        <Toggle
          label="Cabin bag only"
          hint="No bag drop, no belt. Takes 20 min off check-in."
          defaultChecked
        />
        <Toggle label="DigiYatra" hint="Face-scan entry. Takes 15 min off." />
      </div>
    </div>
  );
}

const classes = [
  {
    value: "SL",
    name: "Sleeper",
    blurb: "Cheapest way to cross a state. Bring a shawl.",
    status: <Badge tone="confirmed">CNF</Badge>,
  },
  {
    value: "3E",
    name: "3 Economy",
    blurb: "AC, but with elbow room only in spirit.",
    status: <Badge tone="watch">RAC 8</Badge>,
  },
  {
    value: "3A",
    name: "3 Tier AC",
    blurb: "The sensible middle. Curtains included.",
    status: <Badge tone="risk">WL 45 — unlikely to confirm</Badge>,
  },
  {
    value: "2A",
    name: "2 Tier AC",
    blurb: "Four berths a bay, a little more quiet.",
    status: <Badge tone="confirmed">AVL 24</Badge>,
  },
  {
    value: "1A",
    name: "First AC",
    blurb: "A door that locks. Priced like one.",
    status: <Badge tone="confirmed">AVL 2</Badge>,
  },
];

export function TabsDemo() {
  return (
    <Tabs defaultValue="3A">
      <TabsList aria-label="Train class">
        {classes.map((item) => (
          <TabsTrigger key={item.value} value={item.value}>
            {item.value}
          </TabsTrigger>
        ))}
      </TabsList>
      {classes.map((item) => (
        <TabsContent key={item.value} value={item.value} className="space-y-3">
          <p className="font-headline text-2xl">{item.name}</p>
          <p className="text-ink-2">{item.blurb}</p>
          {item.status}
        </TabsContent>
      ))}
    </Tabs>
  );
}

export function ChipsDemo() {
  const [picked, setPicked] = useState<string[]>(["bag"]);
  const toggle = (key: string) =>
    setPicked((current) =>
      current.includes(key) ? current.filter((k) => k !== key) : [...current, key],
    );

  return (
    <div className="flex flex-wrap gap-2">
      <Chip selected={picked.includes("bag")} onClick={() => toggle("bag")}>
        Cabin bag only
      </Chip>
      <Chip
        selected={picked.includes("flight")}
        onClick={() => toggle("flight")}
        icon={<ModeIcon mode="flight" size={18} />}
      >
        Flights
      </Chip>
      <Chip
        selected={picked.includes("train")}
        onClick={() => toggle("train")}
        icon={<ModeIcon mode="train" size={18} />}
      >
        Trains
      </Chip>
      <Chip
        selected={picked.includes("night")}
        onClick={() => toggle("night")}
        icon={<ModeIcon mode="bus" size={18} />}
      >
        Overnight buses
      </Chip>
    </div>
  );
}

export function SheetDemo({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Open every step
      </Button>
      <BottomSheet
        open={open}
        onOpenChange={setOpen}
        title="Every step, door to door"
        description="Friday, 18 December. Cab, flight, cab."
      >
        {children}
      </BottomSheet>
    </>
  );
}

function ToastButtons() {
  const { toast } = useToast();
  const fired = useRef(false);

  // Show one on load so the specimen is never an empty box.
  useEffect(() => {
    if (fired.current) return;
    fired.current = true;
    toast({
      tone: "info",
      code: "Live · 5:42 am",
      title: "Silk Board is moving.",
      description: "Cab now takes 48 min. Leave by 5:40 am.",
      duration: Infinity,
    });
  }, [toast]);

  return (
    <div className="flex flex-wrap gap-3">
      <Button
        variant="secondary"
        onClick={() =>
          toast({
            tone: "success",
            title: "Saved to your trips.",
            description: "Find it offline too.",
          })
        }
      >
        Saved
      </Button>
      <Button
        variant="secondary"
        onClick={() =>
          toast({
            tone: "alert",
            code: "Approx",
            title: "Live fares are taking a nap.",
            description: "Showing estimates until they wake up.",
          })
        }
      >
        Fares down
      </Button>
    </div>
  );
}

export function ToastDemo() {
  return (
    <ToastProvider placement="container">
      <div className="relative flex min-h-56 flex-col gap-4">
        <ToastButtons />
      </div>
    </ToastProvider>
  );
}
