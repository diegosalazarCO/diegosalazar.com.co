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

So I put the idea on paper, and now it's [caffeine-dj](https://diegosalazarco.github.io/caffeine-dj/). Pick a mood or just press Start, turn it up, do nothing. In about a minute the first song melts into the next one.

Bored? Drag the pad. Pull it down and you get a flanger, the same effect I put on my bass when I [remade a movie soundtrack](/blog/remaking-a-movie-soundtrack-and-crafting-a-video-pt-1/). Let go and it goes back to normal.

And yes, that's a leg made of audio cables. Don't ask.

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

Every song goes boom, boom, boom, but never at the same speed. So the next song gets a little faster or slower, same notes, until the booms land together.

<figure style="margin:32px 0;max-width:560px">
<svg viewBox="0 0 440 286" role="img" aria-label="Two rows of dots, one dot per beat. Before, the dots of the two songs drift apart. After slowing down Night Owl from 129 to 122 beats a minute, every dot has a partner." style="width:100%;height:auto;display:block;font-family:var(--font-body)">
<text x="0" y="16" font-size="19" text-anchor="start" font-weight="700" style="fill:var(--color-text)">Before: shoes in a dryer</text>
<text x="0" y="46" font-size="16" text-anchor="start" font-weight="400" style="fill:var(--color-muted)">Discipline, 122 beats a minute</text>
<circle cx="9.0" cy="66" r="8" fill="#009FD4"/><circle cx="50.5" cy="66" r="8" fill="#009FD4"/><circle cx="92.1" cy="66" r="8" fill="#009FD4"/><circle cx="133.6" cy="66" r="8" fill="#009FD4"/><circle cx="175.2" cy="66" r="8" fill="#009FD4"/><circle cx="216.7" cy="66" r="8" fill="#009FD4"/><circle cx="258.3" cy="66" r="8" fill="#009FD4"/><circle cx="299.8" cy="66" r="8" fill="#009FD4"/><circle cx="341.4" cy="66" r="8" fill="#009FD4"/><circle cx="382.9" cy="66" r="8" fill="#009FD4"/><circle cx="424.5" cy="66" r="8" fill="#009FD4"/>
<circle cx="9.0" cy="94" r="8" fill="#e5786a"/><circle cx="48.3" cy="94" r="8" fill="#e5786a"/><circle cx="87.6" cy="94" r="8" fill="#e5786a"/><circle cx="126.9" cy="94" r="8" fill="#e5786a"/><circle cx="166.2" cy="94" r="8" fill="#e5786a"/><circle cx="205.5" cy="94" r="8" fill="#e5786a"/><circle cx="244.8" cy="94" r="8" fill="#e5786a"/><circle cx="284.1" cy="94" r="8" fill="#e5786a"/><circle cx="323.4" cy="94" r="8" fill="#e5786a"/><circle cx="362.7" cy="94" r="8" fill="#e5786a"/><circle cx="402.0" cy="94" r="8" fill="#e5786a"/>
<text x="0" y="124" font-size="16" text-anchor="start" font-weight="400" style="fill:var(--color-muted)">Night Owl, 129 beats a minute</text>
<text x="0" y="172" font-size="19" text-anchor="start" font-weight="700" style="fill:var(--color-text)">After: one drummer</text>
<text x="0" y="202" font-size="16" text-anchor="start" font-weight="400" style="fill:var(--color-muted)">Discipline, 122 beats a minute</text>
<circle cx="9.0" cy="222" r="8" fill="#009FD4"/><circle cx="50.5" cy="222" r="8" fill="#009FD4"/><circle cx="92.1" cy="222" r="8" fill="#009FD4"/><circle cx="133.6" cy="222" r="8" fill="#009FD4"/><circle cx="175.2" cy="222" r="8" fill="#009FD4"/><circle cx="216.7" cy="222" r="8" fill="#009FD4"/><circle cx="258.3" cy="222" r="8" fill="#009FD4"/><circle cx="299.8" cy="222" r="8" fill="#009FD4"/><circle cx="341.4" cy="222" r="8" fill="#009FD4"/><circle cx="382.9" cy="222" r="8" fill="#009FD4"/><circle cx="424.5" cy="222" r="8" fill="#009FD4"/>
<circle cx="9.0" cy="250" r="8" fill="#e5786a"/><circle cx="50.5" cy="250" r="8" fill="#e5786a"/><circle cx="92.1" cy="250" r="8" fill="#e5786a"/><circle cx="133.6" cy="250" r="8" fill="#e5786a"/><circle cx="175.2" cy="250" r="8" fill="#e5786a"/><circle cx="216.7" cy="250" r="8" fill="#e5786a"/><circle cx="258.3" cy="250" r="8" fill="#e5786a"/><circle cx="299.8" cy="250" r="8" fill="#e5786a"/><circle cx="341.4" cy="250" r="8" fill="#e5786a"/><circle cx="382.9" cy="250" r="8" fill="#e5786a"/><circle cx="424.5" cy="250" r="8" fill="#e5786a"/>
<text x="0" y="280" font-size="16" text-anchor="start" font-weight="400" style="fill:var(--color-muted)">Night Owl, 122 beats a minute</text>
</svg>
</figure>

### 2. Wait

Music comes in groups of bars. Come in at the start of a group and it sounds planned. Come in anywhere else and it sounds like you sat on the keyboard.

### 3. Swap

One song goes down while the other comes up. Except the bass. I recorded the bass for that soundtrack myself, so I care about this one: two basses at once is mud. They trade places in one go.

<figure style="margin:32px 0;max-width:560px">
<svg viewBox="0 0 440 294" role="img" aria-label="Two charts of one mix of 33 seconds. The next song comes up while the first one is still loud, then the first one goes down. The bass changes from the first song to the next at once, in the middle." style="width:100%;height:auto;display:block;font-family:var(--font-body)">
<text x="0" y="16" font-size="19" text-anchor="start" font-weight="700" style="fill:var(--color-text)">Volume: slow, so you don’t notice</text>
<line x1="0" y1="142" x2="440" y2="142" stroke="var(--color-border)" stroke-width="1"/>
<polyline points="0.0,58.0 3.4,58.1 6.9,58.3 10.3,58.4 13.8,58.5 17.2,58.7 20.6,58.8 24.1,58.9 27.5,59.0 30.9,59.2 34.4,59.3 37.8,59.4 41.3,59.6 44.7,59.7 48.1,59.8 51.6,60.0 55.0,60.1 58.4,60.2 61.9,60.4 65.3,60.5 68.8,60.6 72.2,60.8 75.6,60.9 79.1,61.0 82.5,61.1 85.9,61.3 89.4,61.4 92.8,61.5 96.3,61.7 99.7,61.8 103.1,61.9 106.6,62.1 110.0,62.2 113.4,62.3 116.9,62.5 120.3,62.6 123.8,62.7 127.2,62.9 130.6,63.0 134.1,63.1 137.5,63.3 140.9,63.4 144.4,63.5 147.8,63.6 151.3,63.8 154.7,63.9 158.1,64.0 161.6,64.2 165.0,64.3 168.4,64.4 171.9,64.6 175.3,64.7 178.8,64.8 182.2,65.0 185.6,65.1 189.1,65.2 192.5,65.4 195.9,65.5 199.4,65.6 202.8,65.7 206.3,65.9 209.7,66.0 213.1,66.1 216.6,66.3 220.0,66.4 223.4,66.4 226.9,66.5 230.3,66.6 233.8,66.8 237.2,67.0 240.6,67.2 244.1,67.5 247.5,67.9 250.9,68.2 254.4,68.7 257.8,69.1 261.3,69.7 264.7,70.2 268.1,70.8 271.6,71.5 275.0,72.2 278.4,72.9 281.9,73.7 285.3,74.5 288.8,75.3 292.2,76.2 295.6,77.2 299.1,78.1 302.5,79.1 305.9,80.2 309.4,81.3 312.8,82.4 316.3,83.6 319.7,84.8 323.1,86.0 326.6,87.2 330.0,88.5 333.4,89.9 336.9,91.2 340.3,92.6 343.8,94.0 347.2,95.5 350.6,97.0 354.1,98.5 357.5,100.0 360.9,101.6 364.4,103.1 367.8,104.7 371.3,106.4 374.7,108.0 378.1,109.7 381.6,111.4 385.0,113.1 388.4,114.8 391.9,116.5 395.3,118.3 398.8,120.1 402.2,121.8 405.6,123.6 409.1,125.4 412.5,127.3 415.9,129.1 419.4,130.9 422.8,132.7 426.3,134.6 429.7,136.4 433.1,138.3 436.6,140.1 440.0,142.0" fill="none" stroke="#009FD4" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<polyline points="0.0,142.0 3.4,140.1 6.9,138.3 10.3,136.4 13.8,134.6 17.2,132.7 20.6,130.9 24.1,129.1 27.5,127.3 30.9,125.4 34.4,123.6 37.8,121.8 41.3,120.1 44.7,118.3 48.1,116.5 51.6,114.8 55.0,113.1 58.4,111.4 61.9,109.7 65.3,108.0 68.8,106.4 72.2,104.7 75.6,103.1 79.1,101.6 82.5,100.0 85.9,98.5 89.4,97.0 92.8,95.5 96.3,94.0 99.7,92.6 103.1,91.2 106.6,89.9 110.0,88.5 113.4,87.2 116.9,86.0 120.3,84.8 123.8,83.6 127.2,82.4 130.6,81.3 134.1,80.2 137.5,79.1 140.9,78.1 144.4,77.2 147.8,76.2 151.3,75.3 154.7,74.5 158.1,73.7 161.6,72.9 165.0,72.2 168.4,71.5 171.9,70.8 175.3,70.2 178.8,69.7 182.2,69.1 185.6,68.7 189.1,68.2 192.5,67.9 195.9,67.5 199.4,67.2 202.8,67.0 206.3,66.8 209.7,66.6 213.1,66.5 216.6,66.4 220.0,66.4 223.4,66.3 226.9,66.1 230.3,66.0 233.8,65.9 237.2,65.7 240.6,65.6 244.1,65.5 247.5,65.4 250.9,65.2 254.4,65.1 257.8,65.0 261.3,64.8 264.7,64.7 268.1,64.6 271.6,64.4 275.0,64.3 278.4,64.2 281.9,64.0 285.3,63.9 288.8,63.8 292.2,63.6 295.6,63.5 299.1,63.4 302.5,63.3 305.9,63.1 309.4,63.0 312.8,62.9 316.3,62.7 319.7,62.6 323.1,62.5 326.6,62.3 330.0,62.2 333.4,62.1 336.9,61.9 340.3,61.8 343.8,61.7 347.2,61.5 350.6,61.4 354.1,61.3 357.5,61.1 360.9,61.0 364.4,60.9 367.8,60.8 371.3,60.6 374.7,60.5 378.1,60.4 381.6,60.2 385.0,60.1 388.4,60.0 391.9,59.8 395.3,59.7 398.8,59.6 402.2,59.4 405.6,59.3 409.1,59.2 412.5,59.0 415.9,58.9 419.4,58.8 422.8,58.7 426.3,58.5 429.7,58.4 433.1,58.3 436.6,58.1 440.0,58.0" fill="none" stroke="#e5786a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="6" cy="43" r="5" fill="#009FD4"/>
<text x="18" y="48" font-size="16" text-anchor="start" font-weight="400" style="fill:var(--color-muted)">first song</text>
<circle cx="354" cy="43" r="5" fill="#e5786a"/>
<text x="366" y="48" font-size="16" text-anchor="start" font-weight="400" style="fill:var(--color-muted)">next song</text>
<text x="0" y="186" font-size="19" text-anchor="start" font-weight="700" style="fill:var(--color-text)">Bass: swaps in one go</text>
<line x1="0" y1="264" x2="440" y2="264" stroke="var(--color-border)" stroke-width="1"/>
<polyline points="0.0,204.0 3.4,204.0 6.9,204.0 10.3,204.0 13.8,204.0 17.2,204.0 20.6,204.0 24.1,204.0 27.5,204.0 30.9,204.0 34.4,204.0 37.8,204.0 41.2,204.0 44.7,204.0 48.1,204.0 51.6,204.0 55.0,204.0 58.4,204.0 61.9,204.0 65.3,204.0 68.8,204.0 72.2,204.0 75.6,204.0 79.1,204.0 82.5,204.0 85.9,204.0 89.4,204.0 92.8,204.0 96.2,204.0 99.7,204.0 103.1,204.0 106.6,204.0 110.0,204.0 113.4,204.0 116.9,204.0 120.3,204.0 123.8,204.0 127.2,204.0 130.6,204.0 134.1,204.0 137.5,204.0 140.9,204.0 144.4,204.0 147.8,204.0 151.2,204.0 154.7,204.0 158.1,204.0 161.6,204.0 165.0,204.0 168.4,204.0 171.9,204.0 175.3,204.0 178.8,204.0 182.2,204.0 185.6,204.0 189.1,204.0 192.5,204.0 195.9,204.0 199.4,204.0 202.8,204.0 206.2,204.0 209.7,204.0 213.1,204.0 216.6,204.0 220.0,264.0 223.4,264.0 226.9,264.0 230.3,264.0 233.8,264.0 237.2,264.0 240.6,264.0 244.1,264.0 247.5,264.0 250.9,264.0 254.4,264.0 257.8,264.0 261.2,264.0 264.7,264.0 268.1,264.0 271.6,264.0 275.0,264.0 278.4,264.0 281.9,264.0 285.3,264.0 288.8,264.0 292.2,264.0 295.6,264.0 299.1,264.0 302.5,264.0 305.9,264.0 309.4,264.0 312.8,264.0 316.2,264.0 319.7,264.0 323.1,264.0 326.6,264.0 330.0,264.0 333.4,264.0 336.9,264.0 340.3,264.0 343.8,264.0 347.2,264.0 350.6,264.0 354.1,264.0 357.5,264.0 360.9,264.0 364.4,264.0 367.8,264.0 371.2,264.0 374.7,264.0 378.1,264.0 381.6,264.0 385.0,264.0 388.4,264.0 391.9,264.0 395.3,264.0 398.8,264.0 402.2,264.0 405.6,264.0 409.1,264.0 412.5,264.0 415.9,264.0 419.4,264.0 422.8,264.0 426.2,264.0 429.7,264.0 433.1,264.0 436.6,264.0 440.0,264.0" fill="none" stroke="#009FD4" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<polyline points="0.0,264.0 3.4,264.0 6.9,264.0 10.3,264.0 13.8,264.0 17.2,264.0 20.6,264.0 24.1,264.0 27.5,264.0 30.9,264.0 34.4,264.0 37.8,264.0 41.2,264.0 44.7,264.0 48.1,264.0 51.6,264.0 55.0,264.0 58.4,264.0 61.9,264.0 65.3,264.0 68.8,264.0 72.2,264.0 75.6,264.0 79.1,264.0 82.5,264.0 85.9,264.0 89.4,264.0 92.8,264.0 96.2,264.0 99.7,264.0 103.1,264.0 106.6,264.0 110.0,264.0 113.4,264.0 116.9,264.0 120.3,264.0 123.8,264.0 127.2,264.0 130.6,264.0 134.1,264.0 137.5,264.0 140.9,264.0 144.4,264.0 147.8,264.0 151.2,264.0 154.7,264.0 158.1,264.0 161.6,264.0 165.0,264.0 168.4,264.0 171.9,264.0 175.3,264.0 178.8,264.0 182.2,264.0 185.6,264.0 189.1,264.0 192.5,264.0 195.9,264.0 199.4,264.0 202.8,264.0 206.2,264.0 209.7,264.0 213.1,264.0 216.6,264.0 220.0,204.0 223.4,204.0 226.9,204.0 230.3,204.0 233.8,204.0 237.2,204.0 240.6,204.0 244.1,204.0 247.5,204.0 250.9,204.0 254.4,204.0 257.8,204.0 261.2,204.0 264.7,204.0 268.1,204.0 271.6,204.0 275.0,204.0 278.4,204.0 281.9,204.0 285.3,204.0 288.8,204.0 292.2,204.0 295.6,204.0 299.1,204.0 302.5,204.0 305.9,204.0 309.4,204.0 312.8,204.0 316.2,204.0 319.7,204.0 323.1,204.0 326.6,204.0 330.0,204.0 333.4,204.0 336.9,204.0 340.3,204.0 343.8,204.0 347.2,204.0 350.6,204.0 354.1,204.0 357.5,204.0 360.9,204.0 364.4,204.0 367.8,204.0 371.2,204.0 374.7,204.0 378.1,204.0 381.6,204.0 385.0,204.0 388.4,204.0 391.9,204.0 395.3,204.0 398.8,204.0 402.2,204.0 405.6,204.0 409.1,204.0 412.5,204.0 415.9,204.0 419.4,204.0 422.8,204.0 426.2,204.0 429.7,204.0 433.1,204.0 436.6,204.0 440.0,204.0" fill="none" stroke="#e5786a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<text x="0" y="286" font-size="16" text-anchor="start" font-weight="400" style="fill:var(--color-muted)">mix starts</text>
<text x="440" y="286" font-size="16" text-anchor="end" font-weight="400" style="fill:var(--color-muted)">33 seconds later</text>
</svg>
</figure>

And if two songs are just too different, it doesn't force it. It stops the first one like a finger on a record and drops the next. Or its own little band takes you there.

## The songs

I wanted songs you recognise in two seconds. _House of the Rising Sun_ level. The famous recordings aren't mine to give away, and old tunes in new versions were boring. So the demo has twelve songs by artists who share them, Nine Inch Nails included. The credits are in the app.

My own playlists stay on my Mac, just for me. It plays them on my phone, even locked.

## Who built it

I had the idea and the opinions. AI agents wrote the code. Funny thing: they can't hear. So they measure every mix instead.

Then they went in rounds: play fake nights with my songs, count what goes wrong, change something, count again. Only better numbers stay.

- Three of four mixes jumped to another genre. Now one of four, on purpose.
- 30 of 102 test mixes sank by more than 3 dB. Now 5.
- The ruler was wrong too. It skipped the mixes that fell apart, so a broken DJ could have scored 100%.

That's on my Mac, with my songs. The demo is simpler.

Whether it sounds good is still my call. And yours.

## Still missing

Drummers who speed up and slow down. It follows them, and sometimes it gets lost.

[Play it](https://diegosalazarco.github.io/caffeine-dj/). Loud.

Chao! 🎧
