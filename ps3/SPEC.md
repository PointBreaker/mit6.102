# PS3 offline language/spec sheet — Memely

This is a transformed summary of the public SP26 language definition, intended to make the pset workable offline.

## Expression primitives

- **Image filename**: letters/digits/periods, with `-` and `_` allowed except at the beginning. Parsing a filename must not require that the file exists.
- **Caption**: a double-quoted single-line string. A rendered caption must fit its text and have a transparent background; exact font/color/padding are deliberately underdetermined.

## Operators

From strongest to weakest precedence:

1. `@` resize
2. `^` overlay second image aligned to top
3. `_` overlay second image aligned to bottom
4. `|` horizontal juxtaposition
5. `---` vertical juxtaposition (three or more consecutive hyphens represent this operator)

Parentheses override precedence. Whitespace around operators is insignificant. Since `_` and `-` may also be part of filenames, separate an operator from a filename with whitespace or parentheses when ambiguity would otherwise occur.

### Horizontal `A | B`
Result width is the sum of widths; result height is the maximum height. Vertically center the shorter operand on transparent space. Small rounding freedom is allowed when exact centering lands between pixels.

### Vertical `A --- B`
Result height is the sum; width is the maximum. Horizontally center the narrower operand on transparency.

### Top/bottom overlays `A ^ B`, `A _ B`
Overlay B on A aligned to the top or bottom respectively. Horizontally center the narrower image. Result dimensions are the max width and max height of the operands.

### Resize `expr @ WxH`
Each dimension is either a positive integer or `?`. Both cannot be `?`. A numeric/numeric resize forces exactly those dimensions. With one `?`, choose the positive integer missing dimension that preserves the source aspect ratio as closely as possible.

## AST requirements

`MemeExpression` is immutable and recursive. Use distinct variants for expression forms. Do **not** represent concrete whitespace or parentheses in the AST.

The required public observers are:

```ts
equalValue(that: MemeExpression): boolean
toString(): string
```

`equalValue` is structural equality: same primitive/operator data in the same order and same AST grouping. Parentheses/whitespace that parse to the same tree do not affect equality. Your choices about flattening n-ary associative-looking operators must be specified consistently and preserve observational equality.

`toString()` must produce a parsable expression that reconstructs an equal AST when parsed again. It must be recursive and the handout specifically asks not to implement it by runtime variant inspection.

## Parsing

```ts
parse(input: string): MemeExpression
```

Reject syntactically invalid input. Parsing is purely syntactic and therefore must allow unknown/missing image filenames. Keep `parse()` as glue and put the parser/AST construction in `expressionparser.ts`.

Recommended iteration: first support only filenames, `|`, and numeric `@`; then add captions, `---`, overlays, and `?` resize.

## Size

Add a recursive size operation of your own design to `MemeExpression`. It should return a useful structured value, accept an `ImageLibrary`, and avoid loading image data when dimensions can be determined without it. Integer pixel dimensions are required; aspect-ratio resize must choose an integer result.

The provided command boundary is:

```ts
size(expression, library): string // "WxH"
```

Keep the command itself as tiny glue over your ADT operation.

## Image generation

Add a recursive rendering operation to `MemeExpression`, using only the `imagelibrary.ts` boundary for images/canvases. The command boundary is:

```ts
image(expression, library): string // data: URL
```

Again, the command should be tiny glue; composition/rendering belongs in the ADT.
