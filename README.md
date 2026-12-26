# StressLab – 2D Stress and Strain Analysis

Interactive client-side calculator for **Dedan Kimathi University of Technology**, BSc Mechatronic Engineering, **EMT 5203 – Experimental Stress Analysis**, Academic Year 2026/2027.

## Run locally

```bash
pnpm install
pnpm dev
```

Use `pnpm test` for the engineering edge-condition tests and `pnpm build` to create the production `dist` folder.

## Features

- Accurate 2D stress transformation with `atan2`, principal directions, maximum in-plane shear, selected-plane stress and a live equal-scale Mohr circle.
- Original/transformed stress element SVG diagrams.
- Rectangular and delta rosette strain recovery, plane-stress Hooke’s law, material presets, strain Mohr circle and principal comparison.
- Four independent hard-coded validation references with errors and tolerance status.
- CSV export, printing/PDF, reset/example controls, display precision, responsive layout and light/dark modes.

## Engineering conventions

- Tensile normal stress is positive; compression is negative.
- Positive shear is plotted upward on Mohr’s circle. A positive physical rotation maps clockwise through `2θ` on the circle.
- Stress is MPa, modulus is GPa, strain is microstrain (με), and angles are degrees.
- Material calculations assume homogeneous, isotropic, linear-elastic material in plane stress. Valid inputs require `E > 0` and `−1 < ν < 0.5`.

The key equations are documented in the in-app Theory section. Strain uses engineering shear `γxy = 2εxy`; inputs are converted from με to dimensionless strain before Hooke’s law is applied.

## GitHub Pages

The Vite base path is relative (`./`) so generated assets work in a project Pages deployment. The included workflow publishes the `dist` artifact whenever `main` is updated. In GitHub repository settings, select **GitHub Actions** as the Pages source.
