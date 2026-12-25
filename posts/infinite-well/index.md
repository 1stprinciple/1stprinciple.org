---
title: "The infinite square well"
summary: "Mix two quantum states and watch the probability shift between the walls."
category: "demo"
date: "2026-12-24"
---

A particle is trapped between two impenetrable walls a distance *L* apart. Where are you most likely to find it? Watch the shaded curve shift from one side of the box to the other.

<iframe class="experiment well" title="Quantum particle in an infinite square well" sandbox="allow-scripts" src="/demos/infinite-well/demo.html"></iframe>

## A moving wave with a stationary density

Set the second slider to **0%**. The blue and dashed red curves show the real and imaginary parts of the wavefunction. As one grows, the other shrinks. Squaring both and adding them gives the probability density, **|Ψ|²**, which stays fixed for a single energy state.

The potential is zero inside the box and infinite outside. Inside, the time-dependent Schrödinger equation is

<div style="text-align:center">iℏ ∂Ψ/∂t = −(ℏ²/2m) ∂²Ψ/∂x².</div>

The wave must vanish at both walls. Only a whole number of half wavelengths fits between them. The allowed standing waves and energies are

<div style="text-align:center">φ<sub>n</sub>(x) = √(2/L) sin(nπx/L)<br/>E<sub>n</sub> = n²π²ℏ²/(2mL²).</div>

Move **State** from 1 to 3. Count the points inside the box where the density always vanishes. These are nodes. The energy ladder on the right shows the four lowest levels in units of the ground-state energy. The length of each blue segment gives the probability of measuring that energy. Since the phase rotates at E/ℏ, the third state oscillates nine times as fast as the first.

## Mixing two states

Return to **State 1** and set **State 2** to **50%**. The two waves start in phase on the left and cancel on the right. Their phases evolve at different rates, so the interference reverses. The shaded area in the left half of the box gives the probability of detecting the particle there.

For a fraction *p* in the higher state, the animation evaluates

<div style="text-align:center">Ψ = √(1 − p) φ<sub>n</sub> e<sup>−iE<sub>n</sub>t/ℏ</sup> + √p φ<sub>n+1</sub> e<sup>−iE<sub>n+1</sub>t/ℏ</sup>.</div>

The density repeats after **2πℏ/(E<sub>n+1</sub> − E<sub>n</sub>)**. The animation scales one ground-state cycle to 12 seconds, so the first pair takes 4 seconds to repeat. Try the second and third states together. Their larger energy gap makes the interference faster.
