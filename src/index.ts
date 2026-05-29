export * from "./types/musicTheory";

export * from "./utils/mod/mod";
export * from "./utils/arrays/uniqueSorted";
export * from "./utils/pitchClasses/normalizeSet";
export * from "./utils/pitchClasses/samePitchClassSet";
export * from "./utils/pitchClasses/setToKey";
export * from "./utils/intervalVectors/sameIntervalVector";
export * from "./utils/transformations/findMatchingTransformations";

export * from "./notes/parseNote";
export * from "./notes/parsePitch";
export * from "./notes/toPitchClassSet";

export * from "./analyze/analyzeSet";
export * from "./analyze/theory/getIntervalClass";
export * from "./analyze/theory/getIntervalVector";
export * from "./analyze/theory/getNormalOrder";
export * from "./analyze/theory/getPrimeForm";
export * from "./analyze/theory/getForteNumber";

export * from "./compare/compareSetClasses";
export * from "./compare/theory/getComplement";
export * from "./compare/theory/isSubsetOf";
export * from "./compare/theory/isZRelated";
export * from "./utils/transformations/transposeSet";
export * from "./utils/transformations/invertSet";
export * from "./compare/theory/transformations/areTnRelated";
export * from "./compare/theory/transformations/areTnIRelated";
