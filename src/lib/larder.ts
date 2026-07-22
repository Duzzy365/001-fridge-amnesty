/**
 * The declarable contents of a fridge.
 *
 * `decay` is how quickly the item turns on you, 1 to 5. It drives both the
 * per-item verdict and the guilt arithmetic, so the ruling is deterministic:
 * the same declaration always produces the same document.
 *
 * `refusal` is the line printed when amnesty is denied. It is the whole joke,
 * so every high-decay item gets a bespoke one. Cleared items mostly share
 * stock registry language, which is funnier than trying to be funny twice.
 */

export type Section =
  | "Fresh produce"
  | "Dairy and eggs"
  | "Meat and fish"
  | "Jars and condiments"
  | "Leftovers";

export type Item = {
  id: string;
  name: string;
  section: Section;
  decay: number;
  tags: string[];
  /** Printed when amnesty is refused. */
  refusal: string;
  /** Printed when cleared. Falls back to stock registry language. */
  clearance?: string;
};

export const ITEMS: Item[] = [
  // Fresh produce
  {
    id: "spinach",
    name: "Bag of spinach",
    section: "Fresh produce",
    decay: 5,
    tags: ["veg", "green"],
    refusal: "Liquefied in one corner. The bag is now a habitat.",
  },
  {
    id: "coriander",
    name: "Coriander",
    section: "Fresh produce",
    decay: 5,
    tags: ["herb", "green"],
    refusal: "Submitted as a herb. Received as a broth.",
  },
  {
    id: "bagged-salad",
    name: "Bagged salad",
    section: "Fresh produce",
    decay: 5,
    tags: ["veg", "green"],
    refusal: "Purchased with intent. That is the entire defence.",
  },
  {
    id: "berries",
    name: "Berries",
    section: "Fresh produce",
    decay: 5,
    tags: ["fruit"],
    refusal: "One is furry. The others knew and said nothing.",
  },
  {
    id: "mushrooms",
    name: "Mushrooms",
    section: "Fresh produce",
    decay: 4,
    tags: ["veg", "mushroom"],
    refusal: "The bag has gone slick. You felt it and put it back.",
  },
  {
    id: "spring-onions",
    name: "Spring onions",
    section: "Fresh produce",
    decay: 4,
    tags: ["veg", "allium"],
    refusal: "Bought in a bunch of nine for a recipe requiring one.",
  },
  {
    id: "half-lemon",
    name: "Half a lemon",
    section: "Fresh produce",
    decay: 4,
    tags: ["fruit", "sharp"],
    refusal: "Cut side down on a saucer, hardened to a puck.",
  },
  {
    id: "half-cucumber",
    name: "Half a cucumber",
    section: "Fresh produce",
    decay: 4,
    tags: ["veg"],
    refusal: "Wrapped in cling film. Wrapping is not the same as saving.",
  },
  {
    id: "lettuce",
    name: "Whole lettuce",
    section: "Fresh produce",
    decay: 4,
    tags: ["veg", "green"],
    refusal: "Outer leaves surrendered first. The rest followed.",
  },
  {
    id: "broccoli",
    name: "Broccoli",
    section: "Fresh produce",
    decay: 3,
    tags: ["veg", "green"],
    refusal: "Yellowing at the crown, which is the first confession.",
  },
  {
    id: "peppers",
    name: "Peppers",
    section: "Fresh produce",
    decay: 3,
    tags: ["veg"],
    refusal: "Soft on one side only, which is somehow worse than all over.",
  },
  {
    id: "courgette",
    name: "Courgette",
    section: "Fresh produce",
    decay: 3,
    tags: ["veg"],
    refusal: "Bought as a vegetable. Held as a decision to make later.",
  },
  {
    id: "tomatoes",
    name: "Tomatoes",
    section: "Fresh produce",
    decay: 3,
    tags: ["veg", "tomato"],
    refusal: "Refrigerated, which this office considers the original offence.",
  },
  {
    id: "carrots",
    name: "Carrots",
    section: "Fresh produce",
    decay: 2,
    tags: ["veg"],
    refusal: "Bendable end to end. Still carrots, legally.",
    clearance: "Firm enough. Carrots rarely trouble this office.",
  },
  {
    id: "potatoes",
    name: "Potatoes",
    section: "Fresh produce",
    decay: 2,
    tags: ["potato"],
    refusal: "Sprouting. Reaching, in fact, for a better home.",
  },
  {
    id: "onion",
    name: "Onion",
    section: "Fresh produce",
    decay: 1,
    tags: ["veg", "allium"],
    refusal: "Papery and hollow, which takes real commitment.",
    clearance: "In good standing. Onions do not rush.",
  },
  {
    id: "garlic",
    name: "Garlic",
    section: "Fresh produce",
    decay: 1,
    tags: ["allium", "garlic"],
    refusal: "Green shoots through every clove.",
    clearance: "Cleared without discussion.",
  },

  // Dairy and eggs
  {
    id: "milk",
    name: "Milk",
    section: "Dairy and eggs",
    decay: 3,
    tags: ["milk", "dairy"],
    refusal: "Sniffed on Tuesday. Sniffed again today. No conclusion reached.",
  },
  {
    id: "cream",
    name: "Cream",
    section: "Dairy and eggs",
    decay: 4,
    tags: ["cream", "dairy"],
    refusal: "Bought for a dessert that was never made and never mentioned.",
  },
  {
    id: "yoghurt",
    name: "Yoghurt",
    section: "Dairy and eggs",
    decay: 3,
    tags: ["yoghurt", "dairy"],
    refusal: "Date passed. Lid domed. Optimism unchanged.",
  },
  {
    id: "soft-cheese",
    name: "Opened soft cheese",
    section: "Dairy and eggs",
    decay: 3,
    tags: ["cheese", "dairy"],
    refusal: "A crust has formed where the knife last went in.",
  },
  {
    id: "eggs",
    name: "Eggs",
    section: "Dairy and eggs",
    decay: 2,
    tags: ["egg"],
    refusal: "Floating. You know what floating means.",
    clearance: "Cleared. Eggs are the last honest thing in here.",
  },
  {
    id: "halloumi",
    name: "Halloumi",
    section: "Dairy and eggs",
    decay: 2,
    tags: ["halloumi", "cheese", "dairy"],
    refusal: "Sealed, forgotten, and now swimming in its own brine.",
  },
  {
    id: "butter",
    name: "Butter",
    section: "Dairy and eggs",
    decay: 1,
    tags: ["butter", "dairy"],
    refusal: "Toast crumbs throughout. A communal offence.",
    clearance: "Cleared. Butter keeps its own counsel.",
  },
  {
    id: "cheddar",
    name: "Cheddar",
    section: "Dairy and eggs",
    decay: 1,
    tags: ["cheese", "dairy"],
    refusal: "Sweating in the packet, which is a warning, not a verdict.",
    clearance: "Cleared. Any mould may be cut off and forgotten.",
  },
  {
    id: "parmesan",
    name: "Parmesan",
    section: "Dairy and eggs",
    decay: 1,
    tags: ["cheese", "dairy"],
    refusal: "Rock hard on one face. Grate it and say nothing.",
    clearance: "Cleared. Parmesan is closer to a mineral than a food.",
  },

  // Meat and fish
  {
    id: "chicken",
    name: "Chicken",
    section: "Meat and fish",
    decay: 4,
    tags: ["chicken", "meat"],
    refusal: "Defrosted on a hopeful evening, then refrozen. We know.",
  },
  {
    id: "sausages",
    name: "Sausages",
    section: "Meat and fish",
    decay: 4,
    tags: ["sausage", "meat"],
    refusal: "Grey at the ends, which is the end of the conversation.",
  },
  {
    id: "smoked-salmon",
    name: "Smoked salmon",
    section: "Meat and fish",
    decay: 4,
    tags: ["fish"],
    refusal: "Opened for an occasion. The occasion ended some time ago.",
  },
  {
    id: "bacon",
    name: "Bacon",
    section: "Meat and fish",
    decay: 3,
    tags: ["bacon", "meat"],
    refusal: "Packet opened, folded over, held shut by hope.",
  },
  {
    id: "ham",
    name: "Sliced ham",
    section: "Meat and fish",
    decay: 3,
    tags: ["ham", "meat"],
    refusal: "Slices fused into a single object.",
  },

  // Jars and condiments
  {
    id: "pesto",
    name: "Opened pesto",
    section: "Jars and condiments",
    decay: 3,
    tags: ["pesto"],
    refusal: "A skin has formed. Beneath the skin, allegedly, pesto.",
  },
  {
    id: "mayonnaise",
    name: "Mayonnaise",
    section: "Jars and condiments",
    decay: 2,
    tags: ["mayo"],
    refusal: "Separating quietly at the rim.",
    clearance: "Cleared, with a note of concern about the rim.",
  },
  {
    id: "olives",
    name: "Jar of olives",
    section: "Jars and condiments",
    decay: 1,
    tags: ["olive"],
    refusal: "Three olives in a great deal of brine.",
    clearance: "Cleared. The brine is doing the work.",
  },
  {
    id: "pickles",
    name: "Pickles",
    section: "Jars and condiments",
    decay: 1,
    tags: ["pickle"],
    refusal: "The jar is entirely juice now.",
    clearance: "Cleared. Pickles are already pardoned by design.",
  },
  {
    id: "curry-paste",
    name: "Curry paste",
    section: "Jars and condiments",
    decay: 1,
    tags: ["curry-paste"],
    refusal: "Two teaspoons used. The rest kept as a souvenir.",
    clearance: "Cleared, though barely touched since purchase.",
  },
  {
    id: "hot-sauce",
    name: "Hot sauce",
    section: "Jars and condiments",
    decay: 1,
    tags: ["chilli"],
    refusal: "Crusted at the nozzle beyond rescue.",
    clearance: "Cleared. Hot sauce does not decay, it waits.",
  },
  {
    id: "soy-sauce",
    name: "Soy sauce",
    section: "Jars and condiments",
    decay: 1,
    tags: ["soy"],
    refusal: "The label has gone. The contents are assumed.",
    clearance: "Cleared. Effectively immortal.",
  },
  {
    id: "mustard",
    name: "Mustard",
    section: "Jars and condiments",
    decay: 1,
    tags: ["mustard"],
    refusal: "Predates the fridge and possibly the tenancy.",
    clearance: "Cleared. Older than the fridge and will outlast it.",
  },
  {
    id: "ketchup",
    name: "Ketchup",
    section: "Jars and condiments",
    decay: 1,
    tags: ["ketchup"],
    refusal: "Stored in the door, warm, for a year.",
    clearance: "Cleared without inspection.",
  },

  // Leftovers
  {
    id: "cooked-rice",
    name: "Cooked rice",
    section: "Leftovers",
    decay: 5,
    tags: ["rice"],
    refusal: "Days old. This is the one that is genuinely dangerous.",
  },
  {
    id: "takeaway",
    name: "Takeaway container",
    section: "Leftovers",
    decay: 4,
    tags: ["leftover"],
    refusal: "Contents unidentified. Held four days pending memory.",
  },
  {
    id: "half-tin-beans",
    name: "Half a tin of beans",
    section: "Leftovers",
    decay: 3,
    tags: ["beans"],
    refusal: "Left in the tin, which is a separate offence entirely.",
  },
  {
    id: "leftover-pasta",
    name: "Leftover pasta",
    section: "Leftovers",
    decay: 3,
    tags: ["pasta-cooked"],
    refusal: "Set into the exact shape of the bowl.",
  },
  {
    id: "opened-wine",
    name: "Opened wine",
    section: "Leftovers",
    decay: 2,
    tags: ["wine"],
    refusal: "Recorked upside down with the original cork. Vinegar now.",
    clearance: "Cleared. Drinkable, if you are quick about it.",
  },
];

export const SECTIONS: Section[] = [
  "Fresh produce",
  "Dairy and eggs",
  "Meat and fish",
  "Jars and condiments",
  "Leftovers",
];

/**
 * Permitted meals, ranked by how many requirements they satisfy, so a richer
 * set of survivors earns a better sentence. The cupboard is a legal
 * assumption: pasta, rice, bread, oil and salt are presumed present.
 */
export const MEALS: { needs: string[]; meal: string }[] = [
  { needs: ["egg", "cheese", "potato"], meal: "A tortilla, if you have thirty minutes and nothing better on." },
  { needs: ["bacon", "egg", "cheese"], meal: "A carbonara, loosely. Do not describe it to an Italian." },
  { needs: ["cheese", "tomato", "garlic"], meal: "Tomato pasta with too much cheese, which is the correct amount." },
  { needs: ["chicken", "garlic", "veg"], meal: "Chicken roasted over whatever survived." },
  { needs: ["curry-paste", "veg"], meal: "A curry from a jar and the remaining vegetables." },
  { needs: ["mushroom", "garlic"], meal: "Garlic mushrooms on toast, eaten standing up." },
  { needs: ["milk", "cheese"], meal: "Macaroni cheese. The ceiling of what tonight can be." },
  { needs: ["cream", "cheese"], meal: "A pasta sauce of last resort. It will taste expensive." },
  { needs: ["soy", "veg"], meal: "A stir fry. Hot oil, everything left, soy sauce, no thinking." },
  { needs: ["ham", "cheese"], meal: "A toastie, pressed under a pan if you have no machine." },
  { needs: ["pickle", "cheese"], meal: "A self-declared ploughman's." },
  { needs: ["olive", "cheese"], meal: "A plate of things. Call it a meze and it becomes deliberate." },
  { needs: ["egg", "cheese"], meal: "A cheese omelette. Folded, not stuffed." },
  { needs: ["potato", "allium"], meal: "Potatoes and onions roasted hard. Dinner is a side dish tonight." },
  { needs: ["sausage"], meal: "Sausages, oven, twenty five minutes, ketchup, no notes." },
  { needs: ["fish"], meal: "Smoked salmon on buttered bread. A small ceremony." },
  { needs: ["halloumi"], meal: "Fried halloumi, squeaking, straight from the pan." },
  { needs: ["bacon"], meal: "A bacon sandwich, which has never once been the wrong answer." },
  { needs: ["pesto"], meal: "Pesto pasta. Two minutes, no dignity, no complaints." },
  { needs: ["beans"], meal: "Beans on toast. This office does not consider that a failure." },
  { needs: ["egg"], meal: "Scrambled eggs. Wet, not dry. Off the heat early." },
  { needs: ["cheese"], meal: "Cheese on toast." },
  { needs: ["potato"], meal: "A baked potato. Ninety minutes. Start it now." },
  { needs: ["veg"], meal: "Whatever is left, roasted with oil and salt, eaten off the tray." },
];
