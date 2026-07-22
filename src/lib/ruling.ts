import { ITEMS, MEALS, type Item } from "./larder";

export type Verdict = {
  item: Item;
  cleared: boolean;
  note: string;
};

export type Ruling = {
  reference: string;
  issued: string;
  verdicts: Verdict[];
  guilt: number;
  guiltNote: string;
  meal: string;
  survivors: number;
  aggravated: boolean;
};

const BY_ID = new Map(ITEMS.map((item) => [item.id, item]));

/**
 * The tolerance of the office falls as the declaration grows. A small
 * declaration is given the benefit of the doubt. A large one is read as a
 * pattern, and the same jar of pesto that would have been waved through on
 * its own is now evidence.
 */
function threshold(count: number): number {
  if (count <= 2) return 5;
  if (count <= 5) return 4;
  return 3;
}

const GUILT_NOTES: { max: number; note: string }[] = [
  { max: 0, note: "No offences recorded. This office is suspicious, but has no grounds." },
  { max: 2, note: "A well run fridge. Almost boastful about it." },
  { max: 4, note: "Within tolerance. One or two items are living entirely on goodwill." },
  { max: 6, note: "The drawer is being used as a waiting room." },
  { max: 8, note: "Substantial waste, casually accrued. This reads as a habit, not an accident." },
  { max: 10, note: "This is not a fridge. It is a compost heap with a light in it." },
];

/** Stable, readable case number. Same declaration, same day, same reference. */
function reference(ids: string[], issued: Date): string {
  const seed = [...ids].sort().join("|") + issued.toDateString();
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) | 0;
  }
  const block = Math.abs(hash).toString(36).toUpperCase().padStart(5, "0").slice(0, 5);
  return `FA/${block}/${String(issued.getFullYear()).slice(2)}`;
}

function permittedMeal(survivors: Item[]): string {
  if (survivors.length === 0) {
    return "Nothing. This office recommends you leave the house.";
  }

  const tags = new Set(survivors.flatMap((item) => item.tags));
  const match = MEALS.filter((meal) => meal.needs.every((need) => tags.has(need))).sort(
    (a, b) => b.needs.length - a.needs.length,
  )[0];

  if (match) return match.meal;

  return "Toast. You have things, but they do not agree with one another.";
}

export function issueRuling(selectedIds: string[], now: Date = new Date()): Ruling {
  const items = selectedIds
    .map((id) => BY_ID.get(id))
    .filter((item): item is Item => Boolean(item));

  const limit = threshold(items.length);
  const verdicts: Verdict[] = items.map((item) => {
    const cleared = item.decay < limit;
    return {
      item,
      cleared,
      note: cleared ? (item.clearance ?? "Cleared. No further action.") : item.refusal,
    };
  });

  const refused = verdicts.filter((verdict) => !verdict.cleared);
  const totalWeight = items.reduce((sum, item) => sum + item.decay, 0);
  const refusedWeight = refused.reduce((sum, verdict) => sum + verdict.item.decay, 0);

  const aggravated = items.length >= 10 && refused.length > 0;
  let guilt = totalWeight === 0 ? 0 : Math.round((refusedWeight / totalWeight) * 10);
  if (refused.length > 0) guilt = Math.max(guilt, 1);
  if (aggravated) guilt = Math.min(10, guilt + 1);

  const survivors = verdicts.filter((verdict) => verdict.cleared).map((verdict) => verdict.item);

  return {
    reference: reference(selectedIds, now),
    issued: now.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }),
    verdicts,
    guilt,
    guiltNote: (GUILT_NOTES.find((band) => guilt <= band.max) ?? GUILT_NOTES[5]).note,
    meal: permittedMeal(survivors),
    survivors: survivors.length,
    aggravated,
  };
}
