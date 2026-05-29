# music-theory-tools

A small TypeScript pitch-class set theory toolkit.

## Structure

The codebase is organized to make the two main user-facing tasks visible:

```text
src/
  analyze/
    analyzeSet.ts              # Top-level function: "What is this set?"
    tests/
      analyzeSet.test.ts
    examples/
      demoAnalyzeSet.ts
    theory/                    # Music-theory functions used by analyzeSet
      getForteNumber.ts
      getIntervalClass.ts
      getIntervalVector.ts
      getNormalOrder.ts
      getPrimeForm.ts
      tests/
        getForteNumber.test.ts
        getIntervalClass.test.ts
        getIntervalVector.test.ts
        getNormalOrder.test.ts
        getPrimeForm.test.ts

  compare/
    compareSetClasses.ts       # Top-level function: "How are these two sets related?"
    tests/
      compareSetClasses.test.ts
    examples/
      demoCompareSets.ts
    theory/                    # Music-theory functions used by compareSetClasses
      getComplement.ts
      isSubsetOf.ts
      isZRelated.ts
      tests/
        getComplement.test.ts
        isSubsetOf.test.ts
        isZRelated.test.ts
      transformations/
        areTnRelated.ts
        areTnIRelated.ts
        tests/
          areTnRelated.test.ts
          areTnIRelated.test.ts

  notes/                       # Note parsing and pitch-class input conversion
    tests/

  utils/                       # Shared lower-level helpers and shared transformations
    arrays/
      tests/
    intervalVectors/
      tests/
    mod/
      tests/
    pitchClasses/
      tests/
    transformations/           # Shared T/I operations and transformation matching helpers
      transposeSet.ts
      invertSet.ts
      findMatchingTransformations.ts
      tests/

  data/                        # Forte table data
  types/                       # Shared TypeScript types
```

`analyzeSet()` classifies one set. `compareSetClasses()` compares two sets. The middle-level theory functions are grouped under the top-level task they support. Shared utilities stay under `utils/`, including `transposeSet()` and `invertSet()`, because both analysis and comparison use them.

Tests live in sibling `tests/` folders so the implementation files stay easy to scan while the tests remain close to the code they cover.

## Commands

```bash
npm install
npm run typecheck
npm run test:run
npm run demo:analyze
npm run demo:compare
```
