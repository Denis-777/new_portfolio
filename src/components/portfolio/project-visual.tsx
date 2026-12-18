import { ArrowUpRight, Box, CalendarDays, Check, MoveRight } from "lucide-react";
import type { ProjectVisual } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

function BrowserBar({ label }: { label: string }) {
  return (
    <div className="visual-browser-bar">
      <div className="flex gap-1.5" aria-hidden="true">
        <span className="visual-dot" />
        <span className="visual-dot" />
        <span className="visual-dot" />
      </div>
      <span>{label}</span>
      <span className="w-8" />
    </div>
  );
}

function CommerceVisual() {
  return (
    <div className="visual-frame visual-commerce">
      <BrowserBar label="fleur / flower shop" />
      <div className="grid flex-1 grid-cols-[64px_1fr] sm:grid-cols-[92px_1fr]">
        <div className="visual-sidebar">
          <span className="font-display text-lg font-semibold text-primary">F.</span>
          {["Catalog", "Bouquets", "Flower boxes", "Houseplants"].map((item, index) => (
            <span key={item} className={cn("visual-nav-line", index === 0 && "visual-nav-line-active")}>{item}</span>
          ))}
        </div>
        <div className="flex min-w-0 flex-col p-4 sm:p-6">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="visual-kicker">FRESH FLOWERS</p>
              <p className="mt-1 font-display text-lg font-semibold sm:text-2xl">Flowers that speak for you.</p>
            </div>
            <span className="hidden rounded-full border border-border px-3 py-1 text-[10px] text-muted-foreground sm:block">Cart (02)</span>
          </div>
          <div className="mt-5 grid flex-1 grid-cols-2 gap-3">
            <div className="visual-product bg-secondary">
              <div className="grid flex-1 place-items-center">
                <div className="visual-vase"><span /></div>
              </div>
              <div className="flex items-center justify-between gap-2 text-[10px] sm:text-xs">
                <span>Peony Delight</span><span className="text-primary">₽6,900</span>
              </div>
            </div>
            <div className="visual-product bg-muted">
              <div className="grid flex-1 place-items-center">
                <Box className="h-12 w-12 text-warm sm:h-16 sm:w-16" strokeWidth={1} />
              </div>
              <div className="flex items-center justify-between gap-2 text-[10px] sm:text-xs">
                <span>Red Roses</span><span className="text-primary">₽5,400</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BookingVisual() {
  const bars = [42, 68, 53, 86, 64, 94, 72];
  return (
    <div className="visual-frame visual-booking">
      <BrowserBar label="northline / dashboard" />
      <div className="flex-1 p-4 sm:p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="visual-kicker">MONDAY, 14 DEC</p>
            <p className="mt-1 font-display text-lg font-semibold sm:text-2xl">Good morning, Alex.</p>
          </div>
          <div className="grid h-8 w-8 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">A</div>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
          {[["Bookings", "28"], ["Occupancy", "84%"], ["Arrivals", "12"]].map(([label, value]) => (
            <div key={label} className="rounded-lg border border-border bg-background/60 p-2.5 sm:p-3">
              <p className="truncate text-[9px] text-muted-foreground sm:text-[10px]">{label}</p>
              <p className="mt-1 font-display text-lg font-semibold sm:text-xl">{value}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 grid flex-1 grid-cols-[1.4fr_1fr] gap-3">
          <div className="rounded-lg border border-border bg-background/60 p-3">
            <div className="flex items-center justify-between text-[10px]"><span>Weekly bookings</span><MoveRight className="h-3 w-3 text-primary" /></div>
            <div className="mt-4 flex h-20 items-end gap-1.5 sm:h-24 sm:gap-2">
              {bars.map((height, index) => <span key={index} className="visual-bar" style={{ height: `${height}%` }} />)}
            </div>
          </div>
          <div className="rounded-lg border border-border bg-background/60 p-3">
            <CalendarDays className="h-4 w-4 text-primary" />
            <div className="mt-3 space-y-2">
              {["09:30", "11:00", "14:30"].map((time, index) => (
                <div key={time} className="flex items-center gap-2 text-[9px] text-muted-foreground sm:text-[10px]">
                  <span>{time}</span><span className={cn("h-1.5 flex-1 rounded-full", index === 1 ? "bg-warm" : "bg-primary/60")} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StudioVisual() {
  return (
    <div className="visual-frame visual-studio">
      <BrowserBar label="forma / selected work" />
      <div className="relative flex flex-1 flex-col overflow-hidden p-5 sm:p-7">
        <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em]">
          <span className="font-display text-base font-semibold normal-case tracking-normal">FORMA®</span>
          <span className="text-muted-foreground">Architecture + Objects</span>
        </div>
        <div className="mt-5 grid flex-1 grid-cols-[1.2fr_.8fr] gap-4">
          <div className="visual-building">
            <div className="visual-building-sun" />
            <div className="visual-building-block visual-building-block-one" />
            <div className="visual-building-block visual-building-block-two" />
            <span className="absolute bottom-3 left-3 text-[9px] uppercase tracking-widest text-primary-foreground">House no. 04</span>
          </div>
          <div className="flex flex-col justify-between py-1">
            <p className="font-display text-xl font-medium leading-[1.05] sm:text-3xl">Space,<br />light &<br /><span className="text-primary">quiet.</span></p>
            <div>
              <p className="hidden text-[10px] leading-relaxed text-muted-foreground sm:block">Independent architecture practice creating enduring spaces.</p>
              <div className="mt-3 flex items-center gap-2 text-[10px] text-primary">View project <ArrowUpRight className="h-3 w-3" /></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectVisual({ type, className }: { type: ProjectVisual; className?: string }) {
  return (
    <div className={cn("project-visual", className)} aria-hidden="true">
      {type === "commerce" && <CommerceVisual />}
      {type === "booking" && <BookingVisual />}
      {type === "studio" && <StudioVisual />}
      <div className="visual-hover-chip"><Check className="h-3.5 w-3.5" /> Open case study</div>
    </div>
  );
}
