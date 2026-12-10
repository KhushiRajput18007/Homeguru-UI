import type { FlashcardDeck } from "./types";
import { SAMPLE_DECKS } from "./sampleDecks";

// ── Class 9 Mathematics ──────────────────────────────────────────────────────
import c9m1 from "./cbse/class-9/mathematics/chapter-01";
import c9m2 from "./cbse/class-9/mathematics/chapter-02";
import c9m3 from "./cbse/class-9/mathematics/chapter-03";
import c9m4 from "./cbse/class-9/mathematics/chapter-04";
import c9m5 from "./cbse/class-9/mathematics/chapter-05";
import c9m6 from "./cbse/class-9/mathematics/chapter-06";
import c9m7 from "./cbse/class-9/mathematics/chapter-07";
import c9m8 from "./cbse/class-9/mathematics/chapter-08";
import c9m9 from "./cbse/class-9/mathematics/chapter-09";
import c9m10 from "./cbse/class-9/mathematics/chapter-10";
import c9m11 from "./cbse/class-9/mathematics/chapter-11";
import c9m12 from "./cbse/class-9/mathematics/chapter-12";

// ── Class 9 Science ───────────────────────────────────────────────────────────
import c9s1 from "./cbse/class-9/science/chapter-01";
import c9s2 from "./cbse/class-9/science/chapter-02";
import c9s3 from "./cbse/class-9/science/chapter-03";
import c9s4 from "./cbse/class-9/science/chapter-04";
import c9s5 from "./cbse/class-9/science/chapter-05";
import c9s6 from "./cbse/class-9/science/chapter-06";
import c9s7 from "./cbse/class-9/science/chapter-07";
import c9s8 from "./cbse/class-9/science/chapter-08";
import c9s9 from "./cbse/class-9/science/chapter-09";
import c9s10 from "./cbse/class-9/science/chapter-10";
import c9s11 from "./cbse/class-9/science/chapter-11";

// ── Class 10 Mathematics ─────────────────────────────────────────────────────
import c10m1 from "./cbse/class-10/mathematics/chapter-01";
import c10m2 from "./cbse/class-10/mathematics/chapter-02";
import c10m3 from "./cbse/class-10/mathematics/chapter-03";
import c10m4 from "./cbse/class-10/mathematics/chapter-04";
import c10m5 from "./cbse/class-10/mathematics/chapter-05";
import c10m6 from "./cbse/class-10/mathematics/chapter-06";
import c10m7 from "./cbse/class-10/mathematics/chapter-07";
import c10m8 from "./cbse/class-10/mathematics/chapter-08";
import c10m9 from "./cbse/class-10/mathematics/chapter-09";
import c10m10 from "./cbse/class-10/mathematics/chapter-10";
import c10m11 from "./cbse/class-10/mathematics/chapter-11";
import c10m12 from "./cbse/class-10/mathematics/chapter-12";
import c10m13 from "./cbse/class-10/mathematics/chapter-13";
import c10m14 from "./cbse/class-10/mathematics/chapter-14";

// ── Class 10 Science ─────────────────────────────────────────────────────────
import c10s1 from "./cbse/class-10/science/chapter-01";
import c10s2 from "./cbse/class-10/science/chapter-02";
import c10s3 from "./cbse/class-10/science/chapter-03";
import c10s4 from "./cbse/class-10/science/chapter-04";
import c10s5 from "./cbse/class-10/science/chapter-05";
import c10s6 from "./cbse/class-10/science/chapter-06";
import c10s7 from "./cbse/class-10/science/chapter-07";
import c10s8 from "./cbse/class-10/science/chapter-08";
import c10s9 from "./cbse/class-10/science/chapter-09";
import c10s10 from "./cbse/class-10/science/chapter-10";
import c10s11 from "./cbse/class-10/science/chapter-11";
import c10s12 from "./cbse/class-10/science/chapter-12";
import c10s13 from "./cbse/class-10/science/chapter-13";

// ── Class 11 Physics ─────────────────────────────────────────────────────────
import c11phy1 from "./cbse/class-11/physics/chapter-01";
import c11phy2 from "./cbse/class-11/physics/chapter-02";
import c11phy3 from "./cbse/class-11/physics/chapter-03";
import c11phy4 from "./cbse/class-11/physics/chapter-04";
import c11phy5 from "./cbse/class-11/physics/chapter-05";
import c11phy6 from "./cbse/class-11/physics/chapter-06";
import c11phy7 from "./cbse/class-11/physics/chapter-07";
import c11phy8 from "./cbse/class-11/physics/chapter-08";
import c11phy9 from "./cbse/class-11/physics/chapter-09";
import c11phy10 from "./cbse/class-11/physics/chapter-10";
import c11phy11 from "./cbse/class-11/physics/chapter-11";
import c11phy12 from "./cbse/class-11/physics/chapter-12";
import c11phy13 from "./cbse/class-11/physics/chapter-13";
import c11phy14 from "./cbse/class-11/physics/chapter-14";
import c11phy15 from "./cbse/class-11/physics/chapter-15";

// ── Class 11 Chemistry ───────────────────────────────────────────────────────
import c11chem1 from "./cbse/class-11/chemistry/chapter-01";
import c11chem2 from "./cbse/class-11/chemistry/chapter-02";
import c11chem3 from "./cbse/class-11/chemistry/chapter-03";
import c11chem4 from "./cbse/class-11/chemistry/chapter-04";
import c11chem5 from "./cbse/class-11/chemistry/chapter-05";
import c11chem6 from "./cbse/class-11/chemistry/chapter-06";
import c11chem7 from "./cbse/class-11/chemistry/chapter-07";
import c11chem8 from "./cbse/class-11/chemistry/chapter-08";
// chapter-09 (Hydrogen) is pending review – omitted
import c11chem10 from "./cbse/class-11/chemistry/chapter-10";
import c11chem11 from "./cbse/class-11/chemistry/chapter-11";
import c11chem12 from "./cbse/class-11/chemistry/chapter-12";
import c11chem13 from "./cbse/class-11/chemistry/chapter-13";

// ── Class 12 Physics ─────────────────────────────────────────────────────────
import c12phy1 from "./cbse/class-12/physics/chapter-01";
import c12phy2 from "./cbse/class-12/physics/chapter-02";
import c12phy3 from "./cbse/class-12/physics/chapter-03";
import c12phy4 from "./cbse/class-12/physics/chapter-04";
import c12phy5 from "./cbse/class-12/physics/chapter-05";
import c12phy6 from "./cbse/class-12/physics/chapter-06";
import c12phy7 from "./cbse/class-12/physics/chapter-07";
import c12phy8 from "./cbse/class-12/physics/chapter-08";
import c12phy9 from "./cbse/class-12/physics/chapter-09";
import c12phy10 from "./cbse/class-12/physics/chapter-10";
import c12phy11 from "./cbse/class-12/physics/chapter-11";
import c12phy12 from "./cbse/class-12/physics/chapter-12";
import c12phy13 from "./cbse/class-12/physics/chapter-13";
import c12phy14 from "./cbse/class-12/physics/chapter-14";

// ── Class 12 Chemistry ───────────────────────────────────────────────────────
import c12chem1 from "./cbse/class-12/chemistry/chapter-01";
import c12chem2 from "./cbse/class-12/chemistry/chapter-02";
import c12chem3 from "./cbse/class-12/chemistry/chapter-03";
import c12chem4 from "./cbse/class-12/chemistry/chapter-04";
import c12chem5 from "./cbse/class-12/chemistry/chapter-05";
// chapter-06 (General Principles of Isolation of Elements) is pending specialist verification
import c12chem7 from "./cbse/class-12/chemistry/chapter-07";
import c12chem8 from "./cbse/class-12/chemistry/chapter-08";
import c12chem9 from "./cbse/class-12/chemistry/chapter-09";
import c12chem10 from "./cbse/class-12/chemistry/chapter-10";
import c12chem11 from "./cbse/class-12/chemistry/chapter-11";
import c12chem12 from "./cbse/class-12/chemistry/chapter-12";
import c12chem13 from "./cbse/class-12/chemistry/chapter-13";
import c12chem14 from "./cbse/class-12/chemistry/chapter-14";

// ── Class 12 Biology ─────────────────────────────────────────────────────────
import c12bio1 from "./cbse/class-12/biology/chapter-01";
import c12bio2 from "./cbse/class-12/biology/chapter-02";
import c12bio3 from "./cbse/class-12/biology/chapter-03";
import c12bio4 from "./cbse/class-12/biology/chapter-04";
import c12bio5 from "./cbse/class-12/biology/chapter-05";
import c12bio6 from "./cbse/class-12/biology/chapter-06";
import c12bio7 from "./cbse/class-12/biology/chapter-07";
import c12bio8 from "./cbse/class-12/biology/chapter-08";
// chapter-09 (Strategies for Enhancement in Food Production) is pending review
import c12bio10 from "./cbse/class-12/biology/chapter-10";
import c12bio11 from "./cbse/class-12/biology/chapter-11";
import c12bio12 from "./cbse/class-12/biology/chapter-12";
import c12bio13 from "./cbse/class-12/biology/chapter-13";
import c12bio14 from "./cbse/class-12/biology/chapter-14";
import c12bio15 from "./cbse/class-12/biology/chapter-15";
import c12bio16 from "./cbse/class-12/biology/chapter-16";

// ── Aggregated CBSE Decks ────────────────────────────────────────────────────
export const CBSE_DECKS: FlashcardDeck[] = [
  // Class 9 Maths
  c9m1, c9m2, c9m3, c9m4, c9m5, c9m6, c9m7, c9m8, c9m9, c9m10, c9m11, c9m12,
  // Class 9 Science
  c9s1, c9s2, c9s3, c9s4, c9s5, c9s6, c9s7, c9s8, c9s9, c9s10, c9s11,
  // Class 10 Maths
  c10m1, c10m2, c10m3, c10m4, c10m5, c10m6, c10m7, c10m8, c10m9, c10m10, c10m11, c10m12, c10m13, c10m14,
  // Class 10 Science
  c10s1, c10s2, c10s3, c10s4, c10s5, c10s6, c10s7, c10s8, c10s9, c10s10, c10s11, c10s12, c10s13,
  // Class 11 Physics
  c11phy1, c11phy2, c11phy3, c11phy4, c11phy5, c11phy6, c11phy7,
  c11phy8, c11phy9, c11phy10, c11phy11, c11phy12, c11phy13, c11phy14, c11phy15,
  // Class 11 Chemistry
  c11chem1, c11chem2, c11chem3, c11chem4, c11chem5, c11chem6, c11chem7, c11chem8,
  c11chem10, c11chem11, c11chem12, c11chem13,
  // Class 12 Physics
  c12phy1, c12phy2, c12phy3, c12phy4, c12phy5, c12phy6, c12phy7,
  c12phy8, c12phy9, c12phy10, c12phy11, c12phy12, c12phy13, c12phy14,
  // Class 12 Chemistry
  c12chem1, c12chem2, c12chem3, c12chem4, c12chem5,
  c12chem7, c12chem8, c12chem9, c12chem10, c12chem11, c12chem12, c12chem13, c12chem14,
  // Class 12 Biology
  c12bio1, c12bio2, c12bio3, c12bio4, c12bio5, c12bio6, c12bio7, c12bio8,
  c12bio10, c12bio11, c12bio12, c12bio13, c12bio14, c12bio15, c12bio16,
];

export const ALL_DECKS: FlashcardDeck[] = [
  ...SAMPLE_DECKS,
  ...CBSE_DECKS,
];

export { SAMPLE_DECKS };
export type { FlashcardDeck } from "./types";
export * from "./types";
