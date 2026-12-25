---
title: "Ptolemy’s Fourier Machine"
summary: "Rebuilding planetary motion with circles inside circles."
date: "2026-11-23"
category: "fun-ideas"
---

Six Earth-centred machines built only from circles turning at constant speed, fitted to NASA JPL's positions of the Sun and five planets. Checked against JPL's forecast for the next 100 years, they stay within about 1 to 3 arcseconds on a typical day for the Sun, Mercury, Venus, Mars and Jupiter, and never worse than 10. Saturn is the weak one, at about 20 arcseconds typical and 1 arcminute at worst. Ptolemy's own tables were off by up to a degree.

Start with Mars. Pause the animation and move **Circles in use** down to one. Add circles back one by one, watching how the tip of the chain moves toward the planet. Then switch to the Sun and try the same experiment.

<iframe class="artifact" loading="lazy" title="Interactive Fourier model and comparison charts" sandbox="allow-scripts" src="/demos/ptolemys-fourier-machine/artifact/index.html"></iframe>

## How the model works

### The data

Directions of each body as seen from Earth's centre, from NASA JPL's DE441 ephemeris through the Horizons service, sampled every 2 to 8 days. Only the direction is used, never the distance, as for a naked-eye observer. Directions are measured against the fixed stars (ecliptic of J2000) and include light travel time.

### How real the old part is

JPL's ephemeris is anchored to telescope, radar and spacecraft measurements from roughly the last two centuries. Its positions for the year 1200 or the year 4 are that same physical model run backwards, not surviving medieval sightings. The long record is there because circles need it: fitted to 1800 onward only, the blind test drifts by 6″ for Mars and 136″ for Jupiter.

### How it was fitted

Start from the two strongest rhythms in the motion. Then repeat: take the leftover error, find its strongest frequency, add a circle turning at that rate, and readjust every radius, starting angle and speed together. Stop where the blind-test error stops improving. A second, smaller series handles the tilt above and below the plane, which the diagram does not draw.

### How the predictions were checked

Two ways. Blind test: fit only up to 1950, then compare with 1950–2026, which that fit never saw. Forecast: fit up to 16 Nov 2026 and compare with JPL's own prediction to 2126. The second compares two forecasts, though JPL's is good to well under an arcsecond over that span.

### Why it cannot stay exact forever

Circles with fixed sizes and speeds can only repeat their pattern. Real orbits slowly change shape and orientation over tens of thousands of years, and Jupiter and Saturn pull on each other in a cycle of about 900 years. A fit to a finite record only approximates those slow changes, so the error grows with distance from the fitted years. Saturn shows this most, even with 2,000 years of record.

### What is left out

The Moon, which needs many more circles; Uranus and Neptune; the observer's place on Earth's surface, which shifts the planets by up to about 30″; and the aberration of light, about 20″. The last two are standard corrections applied on top of positions like these.

