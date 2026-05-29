export type PitchClass = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11;

export type IntervalClass = 1 | 2 | 3 | 4 | 5 | 6;

export type IntervalVector = [number, number, number, number, number, number];

export type NoteLetter = "c" | "d" | "e" | "f" | "g" | "a" | "b";

export type AccidentalSymbol = "+" | "-" | "";

export type NoteInput = string;

/**
 * A Forte number is a conventional label for a pitch-class set class.
 *
 * Examples:
 * - "3-11" for the major/minor triad set class
 * - "4-Z15" for a Z-related tetrachord set class
 */
export type ForteNumber = `${number}-${number}` | `${number}-Z${number}`;

/**
 * A single catalog entry in the Forte table.
 *
 * The library derives a prime form mathematically, then uses that prime form
 * as a key into a Forte catalog. The Forte number itself is a historical /
 * conventional label, not something we derive from first principles in the
 * same way we derive the interval vector or prime form.
 */
export interface ForteTableEntry {
  forteNumber: ForteNumber;
  primeForm: PitchClass[];
  intervalVector?: IntervalVector;
  zMate?: ForteNumber;
}

export interface ParsedPitch {
  input: string;
  pc: PitchClass;
  octave: number;
}

export type NoteSetInput = string[] | number[];

export interface SetAnalysis {
  input: NoteSetInput;
  pitchClasses: PitchClass[];
  normalOrder: PitchClass[];
  primeForm: PitchClass[];
  intervalVector: IntervalVector;
  forteNumber: ForteNumber | null;
}

export interface TransformationResult {
  related: boolean;
  transformations: string[];
}

/**
 * Controls how subset checking works.
 *
 * - literal: every pc in the smaller set must literally appear in the larger set.
 * - tn: any transposition of the smaller set may appear inside the larger set.
 * - tni: any transposition or inversion of the smaller set may appear.
 *
 * Tn/TnI subset checking is useful for Forte-style analysis because the exact
 * pitch level is often less important than whether a set-class form is embedded
 * inside a larger collection.
 */
export type SubsetMode = "literal" | "tn" | "tni";

export interface SubsetOptions {
  mode?: SubsetMode;
}

export interface SetComparison {
  setA: SetAnalysis;
  setB: SetAnalysis;
  sameSetClass: boolean;
  sameIntervalVector: boolean;
  tnRelated: TransformationResult;
  tniRelated: TransformationResult;
  zRelated: boolean;
}
