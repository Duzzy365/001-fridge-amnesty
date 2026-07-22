"use client";

import { useEffect, useRef, useState } from "react";
import { ITEMS, SECTIONS } from "@/lib/larder";
import { issueRuling, type Ruling } from "@/lib/ruling";
import { EmptyState } from "@/components/states/empty-state";
import { Button } from "@/components/ui/button";

export function DeclarationForm() {
  const [selected, setSelected] = useState<string[]>([]);
  const [ruling, setRuling] = useState<Ruling | null>(null);
  const rulingRef = useRef<HTMLDivElement>(null);

  // A ruling describes one declaration. The moment the declaration changes it
  // is no longer true, so it is withdrawn rather than left on screen lying.
  function toggle(id: string) {
    setRuling(null);
    setSelected((current) =>
      current.includes(id) ? current.filter((other) => other !== id) : [...current, id],
    );
  }

  function submit() {
    setRuling(issueRuling(selected));
  }

  useEffect(() => {
    if (!ruling) return;
    if (window.matchMedia("(min-width: 1024px)").matches) return;
    rulingRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [ruling]);

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
      >
        <div className="border-border bg-card border">
          <div className="border-border flex items-baseline justify-between gap-3 border-b px-4 py-3">
            <h2 className="font-stamp text-xs tracking-widest uppercase">
              Schedule A: declaration
            </h2>
            <span className="font-stamp text-muted-foreground text-xs">
              {selected.length} declared
            </span>
          </div>

          <div className="divide-border divide-y">
            {SECTIONS.map((section) => (
              <fieldset key={section} className="px-4 py-4">
                <legend className="font-stamp text-muted-foreground mb-3 text-xs tracking-widest uppercase">
                  {section}
                </legend>
                <div className="flex flex-wrap gap-2">
                  {ITEMS.filter((item) => item.section === section).map((item) => {
                    const isOn = selected.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={isOn}
                        onClick={() => toggle(item.id)}
                        className={`focus-visible:ring-ring/50 flex items-center gap-2 rounded-sm border px-2.5 py-1.5 text-left text-sm transition-colors duration-[var(--dur-fast)] outline-none focus-visible:ring-3 ${
                          isOn
                            ? "border-foreground bg-foreground text-background"
                            : "border-input hover:border-foreground/50 hover:bg-muted"
                        }`}
                      >
                        <span
                          aria-hidden
                          className={`font-stamp flex size-4 shrink-0 items-center justify-center border text-[10px] leading-none ${
                            isOn ? "border-background" : "border-input"
                          }`}
                        >
                          {isOn ? "X" : ""}
                        </span>
                        {item.name}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            ))}
          </div>

          <div className="border-border flex flex-wrap items-center gap-3 border-t px-4 py-4">
            <Button type="submit" size="lg" disabled={selected.length === 0}>
              Submit declaration
            </Button>
            {selected.length > 0 ? (
              <Button
                type="button"
                variant="ghost"
                size="lg"
               
                onClick={() => {
                  setSelected([]);
                  setRuling(null);
                }}
              >
                Withdraw everything
              </Button>
            ) : null}
          </div>
        </div>

        <p className="text-muted-foreground mt-3 text-sm">
          The cupboard is assumed. Pasta, rice, bread, oil and salt are presumed present and
          are not on trial.
        </p>
      </form>

      <div ref={rulingRef} className="lg:sticky lg:top-8 lg:self-start">
        {ruling ? (
          <RulingCard ruling={ruling} />
        ) : (
          <div className="border-border bg-card border border-dashed">
            <div className="border-border border-b border-dashed px-4 py-3">
              <h2 className="font-stamp text-muted-foreground text-xs tracking-widest uppercase">
                Schedule B: ruling
              </h2>
            </div>
            <EmptyState
              title="No declaration on file"
              description="Tick what is actually in there. Be honest, this office has seen worse and will say so either way."
            />
            <div className="border-border text-muted-foreground border-t border-dashed px-5 py-4 text-xs">
              <p>
                Rulings are issued on the day of declaration and cannot be appealed, revised,
                or reasoned with.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function stampFor(guilt: number) {
  if (guilt === 0) return { label: "Amnesty granted", tone: "cleared" as const };
  if (guilt <= 4) return { label: "Partial amnesty", tone: "cleared" as const };
  return { label: "No amnesty", tone: "refused" as const };
}

function RulingCard({ ruling }: { ruling: Ruling }) {
  const stamp = stampFor(ruling.guilt);
  const stampColour =
    stamp.tone === "cleared" ? "var(--verdict-cleared)" : "var(--verdict-refused)";

  return (
    <article className="border-foreground/70 bg-card ruling-in border-2">
      <header className="border-border paper-ruled border-b px-5 py-5">
        <div className="flex items-start justify-between gap-3">
          <p className="font-stamp text-muted-foreground text-[11px] tracking-widest uppercase">
            Office of Domestic Preservation
          </p>
          <div
            className="stamp-in font-stamp shrink-0 border-2 px-2 py-1 text-[11px] leading-none font-medium tracking-widest uppercase"
            style={{ color: stampColour, borderColor: stampColour, rotate: "-3.5deg" }}
          >
            {stamp.label}
          </div>
        </div>
        <h2 className="mt-2 text-2xl font-medium">Ruling on declared contents</h2>
        <dl className="font-stamp text-muted-foreground mt-3 grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
          <div>
            <dt className="inline">Case </dt>
            <dd className="text-foreground inline">{ruling.reference}</dd>
          </div>
          <div>
            <dt className="inline">Issued </dt>
            <dd className="text-foreground inline">{ruling.issued}</dd>
          </div>
        </dl>
      </header>

      <ol className="divide-border divide-y">
        {ruling.verdicts.map(({ item, cleared, note }) => (
          <li key={item.id} className="grid gap-1 px-5 py-3">
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-medium">{item.name}</span>
              <span
                className="font-stamp shrink-0 rounded-sm px-1.5 py-0.5 text-[10px] tracking-widest uppercase"
                style={{
                  color: cleared ? "var(--verdict-cleared)" : "var(--verdict-refused)",
                  backgroundColor: cleared
                    ? "var(--verdict-cleared-bg)"
                    : "var(--verdict-refused-bg)",
                }}
              >
                {cleared ? "Cleared" : "Refused"}
              </span>
            </div>
            <p className="text-muted-foreground text-sm">{note}</p>
          </li>
        ))}
      </ol>

      <section className="border-border bg-muted/50 border-t px-5 py-5">
        <h3 className="font-stamp text-muted-foreground text-xs tracking-widest uppercase">
          Guilt assessment
        </h3>
        <div className="mt-2 flex items-baseline gap-4">
          <p className="font-display text-6xl leading-none font-medium">
            {ruling.guilt}
            <span className="text-muted-foreground text-2xl"> / 10</span>
          </p>
        </div>
        <p className="mt-3 text-base">{ruling.guiltNote}</p>
        {ruling.aggravated ? (
          <p className="text-muted-foreground mt-2 text-sm">
            Aggravating factor: the sheer scale of the declaration. Volume is not a defence.
          </p>
        ) : null}
      </section>

      <section className="border-border border-t px-5 py-5">
        <h3 className="font-stamp text-muted-foreground text-xs tracking-widest uppercase">
          You are permitted to make
        </h3>
        <p className="font-display mt-2 text-xl">{ruling.meal}</p>
        <p className="text-muted-foreground mt-2 text-sm">
          {ruling.survivors === 0
            ? "Nothing survived the hearing."
            : `Drawn from the ${ruling.survivors} item${
                ruling.survivors === 1 ? "" : "s"
              } that survived the hearing.`}
        </p>
      </section>

      <footer className="border-border paper-ruled text-muted-foreground border-t px-5 py-4 text-xs">
        <p>
          Issued under the Fridge Amnesty scheme. Refused items are pardoned on disposal.
          Rulings are final and slightly unfair.
        </p>
        <p className="font-display text-foreground mt-3 text-lg italic">M. Bellweather</p>
        <p className="font-stamp text-[11px] tracking-widest uppercase">Registrar</p>
      </footer>
    </article>
  );
}
