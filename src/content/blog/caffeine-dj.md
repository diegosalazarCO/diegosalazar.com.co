---
title: "A DJ that mixes by itself, built by agents that can't hear"
date: 2026-12-23
categories: ["ai", "technology", "interactive"]
tags: ["web-audio", "typescript", "agents", "clean-architecture", "music"]
heroImage: "../../assets/blog/caffeine-dj/hero.jpg"
layout: standard
---

[caffeine-dj](https://diegosalazarco.github.io/caffeine-dj/) is a DJ in a web page. Press Start and a song you know begins. About a minute later the next one comes in on the beat, and the first one leaves. You don't have to do anything.

If you want to, there is a pad that bends the sound, a button that builds up to a drop, and Mix Next for the impatient. Let go of anything and it finds its way back to the music.

## What it has to get right

Two songs almost never have the same speed. To overlap them, the next one is stretched to the speed of the one that is playing, without changing its pitch, and started so that its first beat lands on a first beat. During the mix the two basslines swap places, because two basslines at once turn to mud. Afterwards the new song drifts back to its own speed, too slowly to notice.

And sometimes the right answer is not to mix. If two songs are more than 10 % apart, stretching one of them ruins it. So the DJ stops the first like a record under a finger, and drops the next one on the beat.

## Famous songs, free to use

I wanted songs that a stranger recognises, and a public page can't play the ones we all have in mind. A song has two owners: whoever wrote it and whoever recorded it. _House of the Rising Sun_ is traditional, so nobody owns the song, but The Animals' recording is theirs.

So the set is old, famous music in new recordings that their performers gave away: a rock _House of the Rising Sun_, an electronic _Ode to Joy_, _Swan Lake_ as dub, _In the Hall of the Mountain King_ as metal, and _Drunken Sailor_. We checked 22 recordings, and half of them failed: the licence said something else on the artist's own page, or nobody could tell who was really playing. The credits are in the app.

## Built by agents that can't hear

I wrote the brief and set the direction. AI agents did the building, each with its own part: one decides when to mix, one makes the sound, one draws the interface, and one only looks for mistakes in what the others did.

None of them can hear. So the first tool in the project was not a feature, it was a pair of ears: a script that renders a mix to a file and measures it. Are the beats together? Is there a gap? Does anything clip? "It sounds good" was never accepted as an answer.

For the demo, one full round of the five songs gives these numbers. In the four mixes where two songs overlap, their beats land within a thousandth of a second of each other on average. There is no gap anywhere, the loudness never drops by more than 3 dB, and the highest peak stays 1 dB below the limit.

It found things that reading the code did not. The library that stretches the songs forgets all but one of the changes you schedule, and goes silent after 0.14 seconds when a song is loaded in pieces. A filter that rests at 0 Hz makes a loud click a third of a second after you let go of it. Both are fixed in the version you hear.

## How it is put together

The part that decides knows nothing about sound, screens or clocks. It gets the time and the state of the set, and returns a plan: this bass goes down on this beat, along this curve. The audio engine plays the plan. That is why a hundred hours of DJ sets can be simulated in a few seconds, to check that it never goes silent and never brings a song in off the beat.

## What it can't do yet

- It has not been tested on a real iPhone. If yours stays silent, tell me.
- The demo has five songs, and their beats were measured in advance. Bringing your own music comes next.
- The figure is still missing. I want a leg made of audio cables in the middle of the page, moving to the beat.
