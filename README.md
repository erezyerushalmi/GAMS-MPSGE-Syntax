# GAMS-MPSGE Language for Visual Studio Code

Syntax highlighting for **GAMS** (General Algebraic Modeling System) and **MPSGE** (Mathematical Programming System for General Equilibrium) files (`.gms`, `.inc`).

Based on Laurent Drouet's (lolow) [GAMS extension](https://github.com/lolow/gams), version 0.1.1, extended with full MPSGE support.

---

## MPSGE Features

### Block delimiters
| Pattern | Description |
|---------|-------------|
| `$ONMPSGE` / `$OFFMPSGE` | Modern MPSGE block delimiters — highlighted as control keywords |
| `$ONTEXT` / `$OFFTEXT` | MPSGE models wrapped in text blocks get full MPSGE highlighting |

### Section headers  `keyword.other.mpsge-section.gms`
`$MODEL:name` `$SECTORS:` `$COMMODITIES:` `$CONSUMERS:` `$DEMAND:name` `$CONSTRAINT:name` `$AUXILIARY:name` `$REPORT:`

### Production block  `keyword.other.mpsge-prod.gms`
`$PROD:Y1(a,r)` — the sector name is additionally highlighted as `entity.name.function.mpsge.gms`

### I/O row tokens  `support.function.mpsge-io.gms`
`O:` (output) `I:` (input) `D:` (demand) `E:` (endowment) `V:` (report variable)

### Parameter and elasticity tokens  `variable.parameter.mpsge.gms`
Any `word:` token preceded by a space inside an MPSGE block, e.g.:

| Token | Meaning |
|-------|---------|
| `q:` | Quantity benchmark |
| `p:` | Price benchmark |
| `a:` | Agent (for tax flows) |
| `t:` | Tax/subsidy rate |
| `s:` `s1:` `s2:` | Substitution elasticity (and nest assignments) |
| `s1(s):` | Elasticity of nest `s1` within parent nest `s` |
| `t1:` `t2:` `tt:` | Transformation elasticity |
| `va:` | Value-added elasticity |
| `PROD:` | Production block reference (in `$REPORT:`) |

### Inline comment  `comment.line.exclamation.mpsge.gms`
`! description text` — MPSGE inline comment character after sector/commodity declarations

---

## GAMS Features (inherited from lolow)

- `$ONTEXT`/`$OFFTEXT` block comments and `/* */` C-style comments
- Line comments: `*` (full line), `#`, `//`, `!!`
- `$` preprocessor directives (`$include`, `$batinclude`, `$onlisting`, etc.)
- Declaration keywords: `SET`, `PARAMETER`, `SCALAR`, `TABLE`, `VARIABLE`, `EQUATION`
- Control keywords: `LOOP`, `IF`, `WHILE`, `SOLVE`, `MODEL`, etc.
- Math functions: `ABS`, `EXP`, `LOG`, `SUM`, `PROD`, `MAX`, `MIN`, etc.
- Equation separators: `=e=`, `=l=`, `=g=`
- Variable/equation suffixes: `.L`, `.LO`, `.UP`, `.FX`, `.SCALE`, etc.
- String literals (single and double quoted) with `%argument%` interpolation

---

## Installation

### Local (sideload)

1. Copy this folder to your VS Code extensions directory:
   - **Windows:** `%USERPROFILE%\.vscode\extensions\gams-mpsge`
2. Restart VS Code.
3. If Laurent Drouet's original `lolow.gms` extension is installed, **disable it** — both extensions register the same `gams` language ID and will conflict.

### Verify it is active

Open a `.gms` file. In the bottom status bar, the language should show as **GAMS-MPSGE**. If it still shows **gms**, click the language name and select "GAMS-MPSGE".

---

## Credits

- **Original GAMS grammar:** Laurent Drouet (lolow) — [github.com/lolow/gams](https://github.com/lolow/gams), Apache 2.0 licence
- **Contributions to lolow v0.1.1:** Jean Fouré
- **MPSGE extension:** Prof Erez Yerushalmi, Birmingham City University
