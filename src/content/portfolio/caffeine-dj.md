---
title: "caffeine-dj"
summary: "A DJ in a web page. Pick a mood, and it mixes the songs by itself, on the beat."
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

caffeine-dj is an automatic DJ for people who have never touched DJ gear. Pick a mood, or just press Start. About a minute later the next song comes in on the beat, and the first one leaves.

You can leave it alone, or play with it: a pad that bends the sound, a button that builds up to a drop, and Mix Next when you want to move on.

The demo has twelve songs that their artists share under Creative Commons. On my Mac it mixes my own library and plays it on my phone.

Key architectural concepts:
- **Decisions are plain data**: The part that decides when and how to mix knows nothing about sound, screens or clocks. It returns a plan, and the audio engine plays the plan.
- **It knows when not to mix**: If two songs are too far apart in tempo, it does not force them together. It stops one like a record and starts the next on the beat, or lets its own small band lead over.
- **It checks a mix before it plays it**: If the volume would sink too much, it picks another way to mix. On my own library, 5 of 102 test mixes sank by more than 3 dB instead of 30.
- **Measured, not guessed**: It was built with AI agents, which cannot hear. They measure the mixes, change something and measure again, and only better numbers stay.
