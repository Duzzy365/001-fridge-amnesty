import { DeclarationForm } from "@/components/declaration-form";
import { ModeToggle } from "@/components/mode-toggle";

export default function Home() {
  return (
    <div className="flex min-h-[100dvh] flex-1 flex-col">
      <header className="border-border border-b">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <p className="font-stamp text-[11px] tracking-widest uppercase">
            Office of Domestic Preservation
          </p>
          <ModeToggle />
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 sm:py-14">
        <div className="max-w-2xl">
          <h1 className="text-4xl leading-tight font-medium sm:text-5xl">Fridge Amnesty</h1>
          <p className="text-muted-foreground mt-4 text-lg">
            Declare what is in your fridge. Every item gets a ruling, and you are told what
            you may make from the survivors.
          </p>
        </div>

        <div className="mt-10">
          <DeclarationForm />
        </div>
      </main>

      <footer className="border-border border-t">
        <div className="text-muted-foreground mx-auto w-full max-w-6xl px-4 py-6 text-sm sm:px-6">
          <p>
            No data is kept. The office forgets your fridge the moment you close the tab,
            which is more than you have managed.
          </p>
        </div>
      </footer>
    </div>
  );
}
