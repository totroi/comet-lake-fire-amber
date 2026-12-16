import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/")({ component: Home });

const PILE_CAP = 5;

function Home() {
  const [bell, setBell] = useState(false);
  const [pile, setPile] = useState(3);
  const [note, setNote] = useState("One bell. A pile that stops.");
  const [marks, setMarks] = useState<Array<"heavy" | "light">>([
    "light",
    "heavy",
    "light",
    "heavy",
    "light",
  ]);

  function ring() {
    if (bell) {
      setNote("The bell is already taken.");
      return;
    }
    setBell(true);
    setNote("You rang the one bell.");
  }

  function stack() {
    if (pile >= PILE_CAP) {
      setNote("The pile stops here.");
      return;
    }
    setPile((count) => count + 1);
    setNote("Another copy stacks.");
  }

  function place(index: number) {
    const next = marks.slice();
    next[index] = next[index] === "heavy" ? "light" : "heavy";
    const run = next.some(
      (mark, i) =>
        mark === "heavy" && next[i - 1] === "heavy" && next[i + 1] === "heavy",
    );
    if (run) {
      setNote("Three heavy marks in a row do not sit.");
      return;
    }
    setMarks(next);
    setNote("The row holds.");
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-lg flex-col gap-8 px-5 py-10">
      <header className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs tracking-[0.22em] text-amber-200/70 uppercase">North kiln-yard</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight">Não Plano</h1>
        </div>
        <p className="text-right text-sm text-stone-400">
          visible
          <span className="mt-1 block font-mono text-2xl text-amber-100">{pile}</span>
        </p>
      </header>

      <p className="text-stone-300" role="status">
        {note}
      </p>

      <section className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={ring}
          className="rounded-2xl border border-amber-200/20 bg-stone-900 px-4 py-5 text-left"
        >
          <span className="block text-sm text-stone-400">Bell</span>
          <span className="mt-2 block text-lg">{bell ? "Taken" : "Ring once"}</span>
        </button>
        <button
          type="button"
          onClick={stack}
          className="rounded-2xl border border-amber-200/20 bg-stone-900 px-4 py-5 text-left"
        >
          <span className="block text-sm text-stone-400">Pile</span>
          <span className="mt-2 block text-lg">
            {pile} / {PILE_CAP}
          </span>
        </button>
      </section>

      <section>
        <h2 className="mb-3 text-sm text-stone-400">Marks</h2>
        <div className="grid grid-cols-5 gap-2">
          {marks.map((mark, index) => (
            <button
              key={index}
              type="button"
              aria-pressed={mark === "heavy"}
              onClick={() => place(index)}
              className={
                "aspect-square rounded-xl border " +
                (mark === "heavy"
                  ? "border-amber-300/50 bg-amber-200 text-stone-950"
                  : "border-stone-700 bg-stone-900 text-stone-500")
              }
            >
              {mark === "heavy" ? "8" : "·"}
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
