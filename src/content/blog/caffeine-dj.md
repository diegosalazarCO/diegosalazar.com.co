---
title: "I built a DJ for my YouTube playlists"
date: 2026-12-23
categories: ["ai", "technology", "interactive"]
tags: ["music", "youtube", "web-audio", "typescript", "agents"]
heroImage: "../../assets/blog/caffeine-dj/hero.jpg"
layout: standard
---

I built this one for fun.

I enjoy music, and I have my YouTube playlists. The problem is that YouTube just plays one song after the other. I wanted them mixed, like a DJ would do it, without me touching anything.

So I put the idea on paper, and now it's [caffeine-dj](https://diegosalazarco.github.io/caffeine-dj/). Press Start, turn it up, do nothing. In about a minute the first song melts into the next one.

Bored? Drag the pad. Pull it down and you get a flanger, the same effect I put on my bass when I [remade a movie soundtrack](/blog/remaking-a-movie-soundtrack-and-crafting-a-video-pt-1/). Let go and it goes back to normal.

## How it works, for monkeys

<figure style="margin:32px 0;max-width:560px">
<svg viewBox="0 0 440 340" role="img" aria-label="Four boxes on one cable. Playlist: songs go in. Brain: picks the next song and the moment, makes no sound, and passes a note on. Hands: turn the knobs, have no ideas. Ears: yours." style="width:100%;height:auto;display:block;font-family:var(--font-body)">
<line x1="62" y1="20" x2="62" y2="324.0" stroke="#009FD4" stroke-width="4"/>
<rect x="0" y="4" width="124" height="56" rx="6" fill="#009FD4"/>
<text x="62.0" y="39.0" font-size="20" text-anchor="middle" font-weight="700" style="fill:#0b2530">Playlist</text>
<text x="144" y="38.0" font-size="17" text-anchor="start" font-weight="400" style="fill:var(--color-text)">Songs go in.</text>
<rect x="0" y="96" width="124" height="56" rx="6" fill="#009FD4"/>
<text x="62.0" y="131.0" font-size="20" text-anchor="middle" font-weight="700" style="fill:#0b2530">Brain</text>
<text x="144" y="119.0" font-size="17" text-anchor="start" font-weight="400" style="fill:var(--color-text)">Picks the next song and the moment.</text>
<text x="144" y="141.0" font-size="17" text-anchor="start" font-weight="400" style="fill:var(--color-muted)">Makes no sound.</text>
<rect x="0" y="188" width="124" height="56" rx="6" fill="#009FD4"/>
<text x="62.0" y="223.0" font-size="20" text-anchor="middle" font-weight="700" style="fill:#0b2530">Hands</text>
<text x="144" y="211.0" font-size="17" text-anchor="start" font-weight="400" style="fill:var(--color-text)">Turn the knobs.</text>
<text x="144" y="233.0" font-size="17" text-anchor="start" font-weight="400" style="fill:var(--color-muted)">Have no ideas.</text>
<rect x="0" y="280" width="124" height="56" rx="6" fill="#009FD4"/>
<text x="62.0" y="315.0" font-size="20" text-anchor="middle" font-weight="700" style="fill:#0b2530">Ears</text>
<text x="144" y="314.0" font-size="17" text-anchor="start" font-weight="400" style="fill:var(--color-text)">Yours. Have fun.</text>
<text x="78" y="175" font-size="15" text-anchor="start" font-weight="400" style="fill:var(--color-muted)">a note: “bass down here, new song there”</text>
</svg>
</figure>

The brain writes a note, the hands follow it. That's the whole architecture. The brain never touches a knob, so I can let it DJ a hundred fake hours in a few seconds and see if it does something stupid.

### 1. Count

Every song goes boom, boom, boom, but never at the same speed. So the next song gets a little faster, same notes, until the booms land together.

<figure style="margin:32px 0;max-width:560px">
<svg viewBox="0 0 440 286" role="img" aria-label="Two rows of dots, one dot per beat. Before, the dots of the two songs drift apart. After speeding up Ode to Joy from 137 to 150 beats a minute, every dot has a partner." style="width:100%;height:auto;display:block;font-family:var(--font-body)">
<text x="0" y="16" font-size="19" text-anchor="start" font-weight="700" style="fill:var(--color-text)">Before: shoes in a dryer</text>
<text x="0" y="46" font-size="16" text-anchor="start" font-weight="400" style="fill:var(--color-muted)">House of the Rising Sun, 150 beats a minute</text>
<circle cx="9.0" cy="66" r="8" fill="#009FD4"/><circle cx="60.9" cy="66" r="8" fill="#009FD4"/><circle cx="112.9" cy="66" r="8" fill="#009FD4"/><circle cx="164.8" cy="66" r="8" fill="#009FD4"/><circle cx="216.8" cy="66" r="8" fill="#009FD4"/><circle cx="268.7" cy="66" r="8" fill="#009FD4"/><circle cx="320.6" cy="66" r="8" fill="#009FD4"/><circle cx="372.6" cy="66" r="8" fill="#009FD4"/><circle cx="424.5" cy="66" r="8" fill="#009FD4"/>
<circle cx="9.0" cy="94" r="8" fill="#e5786a"/><circle cx="65.9" cy="94" r="8" fill="#e5786a"/><circle cx="122.7" cy="94" r="8" fill="#e5786a"/><circle cx="179.6" cy="94" r="8" fill="#e5786a"/><circle cx="236.5" cy="94" r="8" fill="#e5786a"/><circle cx="293.3" cy="94" r="8" fill="#e5786a"/><circle cx="350.2" cy="94" r="8" fill="#e5786a"/><circle cx="407.1" cy="94" r="8" fill="#e5786a"/>
<text x="0" y="124" font-size="16" text-anchor="start" font-weight="400" style="fill:var(--color-muted)">Ode to Joy, 137 beats a minute</text>
<text x="0" y="172" font-size="19" text-anchor="start" font-weight="700" style="fill:var(--color-text)">After: one drummer</text>
<text x="0" y="202" font-size="16" text-anchor="start" font-weight="400" style="fill:var(--color-muted)">House of the Rising Sun, 150 beats a minute</text>
<circle cx="9.0" cy="222" r="8" fill="#009FD4"/><circle cx="60.9" cy="222" r="8" fill="#009FD4"/><circle cx="112.9" cy="222" r="8" fill="#009FD4"/><circle cx="164.8" cy="222" r="8" fill="#009FD4"/><circle cx="216.8" cy="222" r="8" fill="#009FD4"/><circle cx="268.7" cy="222" r="8" fill="#009FD4"/><circle cx="320.6" cy="222" r="8" fill="#009FD4"/><circle cx="372.6" cy="222" r="8" fill="#009FD4"/><circle cx="424.5" cy="222" r="8" fill="#009FD4"/>
<circle cx="9.0" cy="250" r="8" fill="#e5786a"/><circle cx="60.9" cy="250" r="8" fill="#e5786a"/><circle cx="112.9" cy="250" r="8" fill="#e5786a"/><circle cx="164.8" cy="250" r="8" fill="#e5786a"/><circle cx="216.8" cy="250" r="8" fill="#e5786a"/><circle cx="268.7" cy="250" r="8" fill="#e5786a"/><circle cx="320.6" cy="250" r="8" fill="#e5786a"/><circle cx="372.6" cy="250" r="8" fill="#e5786a"/><circle cx="424.5" cy="250" r="8" fill="#e5786a"/>
<text x="0" y="280" font-size="16" text-anchor="start" font-weight="400" style="fill:var(--color-muted)">Ode to Joy, 150 beats a minute</text>
</svg>
</figure>

### 2. Wait

Music comes in groups of bars. Come in at the start of a group and it sounds planned. Come in anywhere else and it sounds like you sat on the keyboard.

### 3. Swap

One song goes down while the other comes up. Except the bass. I recorded the bass for that soundtrack myself, so I care about this one: two basses at once is mud. They trade places in one go.

<figure style="margin:32px 0;max-width:560px">
<svg viewBox="0 0 440 294" role="img" aria-label="Two charts of one mix of 26 seconds. The volume of the first song goes down slowly while the next one comes up. The bass changes from the first song to the next at once, in the middle." style="width:100%;height:auto;display:block;font-family:var(--font-body)">
<text x="0" y="16" font-size="19" text-anchor="start" font-weight="700" style="fill:var(--color-text)">Volume: slow, so you don’t notice</text>
<line x1="0" y1="142" x2="440" y2="142" stroke="var(--color-border)" stroke-width="1"/>
<polyline points="0.0,58.0 3.4,58.0 6.9,58.0 10.3,58.1 13.8,58.1 17.2,58.2 20.6,58.2 24.1,58.3 27.5,58.4 30.9,58.5 34.4,58.6 37.8,58.8 41.2,58.9 44.7,59.1 48.1,59.2 51.6,59.4 55.0,59.6 58.4,59.8 61.9,60.0 65.3,60.3 68.8,60.5 72.2,60.8 75.6,61.0 79.1,61.3 82.5,61.6 85.9,61.9 89.4,62.2 92.8,62.6 96.2,62.9 99.7,63.3 103.1,63.6 106.6,64.0 110.0,64.4 113.4,64.8 116.9,65.2 120.3,65.6 123.8,66.1 127.2,66.5 130.6,67.0 134.1,67.4 137.5,67.9 140.9,68.4 144.4,68.9 147.8,69.4 151.2,70.0 154.7,70.5 158.1,71.0 161.6,71.6 165.0,72.2 168.4,72.7 171.9,73.3 175.3,73.9 178.8,74.5 182.2,75.1 185.6,75.8 189.1,76.4 192.5,77.1 195.9,77.7 199.4,78.4 202.8,79.1 206.2,79.8 209.7,80.5 213.1,81.2 216.6,81.9 220.0,82.6 223.4,83.3 226.9,84.1 230.3,84.8 233.8,85.6 237.2,86.4 240.6,87.1 244.1,87.9 247.5,88.7 250.9,89.5 254.4,90.3 257.8,91.1 261.2,92.0 264.7,92.8 268.1,93.6 271.6,94.5 275.0,95.3 278.4,96.2 281.9,97.1 285.3,97.9 288.8,98.8 292.2,99.7 295.6,100.6 299.1,101.5 302.5,102.4 305.9,103.3 309.4,104.2 312.8,105.2 316.2,106.1 319.7,107.0 323.1,108.0 326.6,108.9 330.0,109.9 333.4,110.8 336.9,111.8 340.3,112.7 343.8,113.7 347.2,114.7 350.6,115.7 354.1,116.6 357.5,117.6 360.9,118.6 364.4,119.6 367.8,120.6 371.2,121.6 374.7,122.6 378.1,123.6 381.6,124.6 385.0,125.6 388.4,126.6 391.9,127.6 395.3,128.7 398.8,129.7 402.2,130.7 405.6,131.7 409.1,132.7 412.5,133.8 415.9,134.8 419.4,135.8 422.8,136.8 426.2,137.9 429.7,138.9 433.1,139.9 436.6,141.0 440.0,142.0" fill="none" stroke="#009FD4" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<polyline points="0.0,142.0 3.4,141.0 6.9,139.9 10.3,138.9 13.8,137.9 17.2,136.8 20.6,135.8 24.1,134.8 27.5,133.8 30.9,132.7 34.4,131.7 37.8,130.7 41.2,129.7 44.7,128.7 48.1,127.6 51.6,126.6 55.0,125.6 58.4,124.6 61.9,123.6 65.3,122.6 68.8,121.6 72.2,120.6 75.6,119.6 79.1,118.6 82.5,117.6 85.9,116.6 89.4,115.7 92.8,114.7 96.2,113.7 99.7,112.7 103.1,111.8 106.6,110.8 110.0,109.9 113.4,108.9 116.9,108.0 120.3,107.0 123.8,106.1 127.2,105.2 130.6,104.2 134.1,103.3 137.5,102.4 140.9,101.5 144.4,100.6 147.8,99.7 151.2,98.8 154.7,97.9 158.1,97.1 161.6,96.2 165.0,95.3 168.4,94.5 171.9,93.6 175.3,92.8 178.8,92.0 182.2,91.1 185.6,90.3 189.1,89.5 192.5,88.7 195.9,87.9 199.4,87.1 202.8,86.4 206.2,85.6 209.7,84.8 213.1,84.1 216.6,83.3 220.0,82.6 223.4,81.9 226.9,81.2 230.3,80.5 233.8,79.8 237.2,79.1 240.6,78.4 244.1,77.7 247.5,77.1 250.9,76.4 254.4,75.8 257.8,75.1 261.2,74.5 264.7,73.9 268.1,73.3 271.6,72.7 275.0,72.2 278.4,71.6 281.9,71.0 285.3,70.5 288.8,70.0 292.2,69.4 295.6,68.9 299.1,68.4 302.5,67.9 305.9,67.4 309.4,67.0 312.8,66.5 316.2,66.1 319.7,65.6 323.1,65.2 326.6,64.8 330.0,64.4 333.4,64.0 336.9,63.6 340.3,63.3 343.8,62.9 347.2,62.6 350.6,62.2 354.1,61.9 357.5,61.6 360.9,61.3 364.4,61.0 367.8,60.8 371.2,60.5 374.7,60.3 378.1,60.0 381.6,59.8 385.0,59.6 388.4,59.4 391.9,59.2 395.3,59.1 398.8,58.9 402.2,58.8 405.6,58.6 409.1,58.5 412.5,58.4 415.9,58.3 419.4,58.2 422.8,58.2 426.2,58.1 429.7,58.1 433.1,58.0 436.6,58.0 440.0,58.0" fill="none" stroke="#e5786a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="6" cy="43" r="5" fill="#009FD4"/>
<text x="18" y="48" font-size="16" text-anchor="start" font-weight="400" style="fill:var(--color-muted)">first song</text>
<circle cx="354" cy="43" r="5" fill="#e5786a"/>
<text x="366" y="48" font-size="16" text-anchor="start" font-weight="400" style="fill:var(--color-muted)">next song</text>
<text x="0" y="186" font-size="19" text-anchor="start" font-weight="700" style="fill:var(--color-text)">Bass: swaps in one go</text>
<line x1="0" y1="264" x2="440" y2="264" stroke="var(--color-border)" stroke-width="1"/>
<polyline points="0.0,204.0 3.4,204.0 6.9,204.0 10.3,204.0 13.8,204.0 17.2,204.0 20.6,204.0 24.1,204.0 27.5,204.0 30.9,204.0 34.4,204.0 37.8,204.0 41.2,204.0 44.7,204.0 48.1,204.0 51.6,204.0 55.0,204.0 58.4,204.0 61.9,204.0 65.3,204.0 68.8,204.0 72.2,204.0 75.6,204.0 79.1,204.0 82.5,204.0 85.9,204.0 89.4,204.0 92.8,204.0 96.2,204.0 99.7,204.0 103.1,204.0 106.6,204.0 110.0,204.0 113.4,204.0 116.9,204.0 120.3,204.0 123.8,204.0 127.2,204.0 130.6,204.0 134.1,204.0 137.5,204.0 140.9,204.0 144.4,204.0 147.8,204.0 151.2,204.0 154.7,204.0 158.1,204.0 161.6,204.0 165.0,204.0 168.4,204.0 171.9,204.0 175.3,204.0 178.8,204.0 182.2,204.0 185.6,204.0 189.1,204.0 192.5,204.0 195.9,204.0 199.4,204.0 202.8,204.0 206.2,204.0 209.7,204.0 213.1,204.0 216.6,204.0 220.0,264.0 223.4,264.0 226.9,264.0 230.3,264.0 233.8,264.0 237.2,264.0 240.6,264.0 244.1,264.0 247.5,264.0 250.9,264.0 254.4,264.0 257.8,264.0 261.2,264.0 264.7,264.0 268.1,264.0 271.6,264.0 275.0,264.0 278.4,264.0 281.9,264.0 285.3,264.0 288.8,264.0 292.2,264.0 295.6,264.0 299.1,264.0 302.5,264.0 305.9,264.0 309.4,264.0 312.8,264.0 316.2,264.0 319.7,264.0 323.1,264.0 326.6,264.0 330.0,264.0 333.4,264.0 336.9,264.0 340.3,264.0 343.8,264.0 347.2,264.0 350.6,264.0 354.1,264.0 357.5,264.0 360.9,264.0 364.4,264.0 367.8,264.0 371.2,264.0 374.7,264.0 378.1,264.0 381.6,264.0 385.0,264.0 388.4,264.0 391.9,264.0 395.3,264.0 398.8,264.0 402.2,264.0 405.6,264.0 409.1,264.0 412.5,264.0 415.9,264.0 419.4,264.0 422.8,264.0 426.2,264.0 429.7,264.0 433.1,264.0 436.6,264.0 440.0,264.0" fill="none" stroke="#009FD4" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<polyline points="0.0,264.0 3.4,264.0 6.9,264.0 10.3,264.0 13.8,264.0 17.2,264.0 20.6,264.0 24.1,264.0 27.5,264.0 30.9,264.0 34.4,264.0 37.8,264.0 41.2,264.0 44.7,264.0 48.1,264.0 51.6,264.0 55.0,264.0 58.4,264.0 61.9,264.0 65.3,264.0 68.8,264.0 72.2,264.0 75.6,264.0 79.1,264.0 82.5,264.0 85.9,264.0 89.4,264.0 92.8,264.0 96.2,264.0 99.7,264.0 103.1,264.0 106.6,264.0 110.0,264.0 113.4,264.0 116.9,264.0 120.3,264.0 123.8,264.0 127.2,264.0 130.6,264.0 134.1,264.0 137.5,264.0 140.9,264.0 144.4,264.0 147.8,264.0 151.2,264.0 154.7,264.0 158.1,264.0 161.6,264.0 165.0,264.0 168.4,264.0 171.9,264.0 175.3,264.0 178.8,264.0 182.2,264.0 185.6,264.0 189.1,264.0 192.5,264.0 195.9,264.0 199.4,264.0 202.8,264.0 206.2,264.0 209.7,264.0 213.1,264.0 216.6,264.0 220.0,204.0 223.4,204.0 226.9,204.0 230.3,204.0 233.8,204.0 237.2,204.0 240.6,204.0 244.1,204.0 247.5,204.0 250.9,204.0 254.4,204.0 257.8,204.0 261.2,204.0 264.7,204.0 268.1,204.0 271.6,204.0 275.0,204.0 278.4,204.0 281.9,204.0 285.3,204.0 288.8,204.0 292.2,204.0 295.6,204.0 299.1,204.0 302.5,204.0 305.9,204.0 309.4,204.0 312.8,204.0 316.2,204.0 319.7,204.0 323.1,204.0 326.6,204.0 330.0,204.0 333.4,204.0 336.9,204.0 340.3,204.0 343.8,204.0 347.2,204.0 350.6,204.0 354.1,204.0 357.5,204.0 360.9,204.0 364.4,204.0 367.8,204.0 371.2,204.0 374.7,204.0 378.1,204.0 381.6,204.0 385.0,204.0 388.4,204.0 391.9,204.0 395.3,204.0 398.8,204.0 402.2,204.0 405.6,204.0 409.1,204.0 412.5,204.0 415.9,204.0 419.4,204.0 422.8,204.0 426.2,204.0 429.7,204.0 433.1,204.0 436.6,204.0 440.0,204.0" fill="none" stroke="#e5786a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<text x="0" y="286" font-size="16" text-anchor="start" font-weight="400" style="fill:var(--color-muted)">mix starts</text>
<text x="440" y="286" font-size="16" text-anchor="end" font-weight="400" style="fill:var(--color-muted)">26 seconds later</text>
</svg>
</figure>

And if two songs are just too different, it doesn't force it. It stops the first one like a finger on a record and drops the next.

## The songs

I wanted songs you recognise in two seconds. _House of the Rising Sun_ level. The famous recordings aren't mine to give away, so the demo plays five old tunes in new versions that are free to share: rock, metal, electronic, dub and a sailor song. The credits are in the app.

My own playlists stay on my Mac, just for me.

## Who built it

I had the idea and the opinions. AI agents wrote the code. Funny thing: they can't hear. So they measure every mix instead, and in the demo the booms of two songs land within a thousandth of a second of each other, on average.

Whether it sounds good is still my call. And yours.

## Still missing

- My playlists inside the app. That was the whole idea, so it's next.
- A test on a real iPhone. If yours stays silent, tell me.
- The leg. I want a leg and a foot made of audio cables, waving to the beat in the middle of the screen. Don't ask.

[Play it](https://diegosalazarco.github.io/caffeine-dj/). Loud.

Chao! 🎧
