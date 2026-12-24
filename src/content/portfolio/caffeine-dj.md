---
title: "caffeine-dj"
summary: "A DJ in a web page. It plays songs you know and mixes them by itself, on the beat."
role: "Founder, Developer"
category: "AI Product"
tags: ["Web Audio", "TypeScript", "AI Agents"]
date: 2026-12-23
link: "https://diegosalazarco.github.io/caffeine-dj/"
linkLabel: "Play the demo"
heroImage: "../../assets/portfolio/caffeine-dj.jpg"
gallery:
  - image: "../../assets/portfolio/caffeine-dj-phone.jpg"
order: 0.5
---

caffeine-dj is an automatic DJ for people who have never touched DJ gear. Press Start and a song you know begins. About a minute later the next one comes in on the beat, and the first one leaves.

You can leave it alone, or play with it: a pad that bends the sound, a button that builds up to a drop, and Mix Next when you want to move on.

Key architectural concepts:
- **Decisions are plain data**: The part that decides when and how to mix knows nothing about sound, screens or clocks. It returns a plan, and the audio engine plays the plan.
- **It knows when not to mix**: If two songs are too far apart in tempo, it does not force them together. It stops one like a record and starts the next on the beat.
- **Measured, not guessed**: It was built with AI agents, which cannot hear. Every change to the sound is rendered to a file and measured for beat timing, peaks and gaps.
