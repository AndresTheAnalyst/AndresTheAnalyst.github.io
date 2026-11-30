---
title: 'Tiredness is decided at the door'
excerpt: I crossed 92 room-cleaning shifts with the data from my watch. I wanted to know how much I was working. I found out the watch doesn't measure that, and that how I leave depends far more on how I arrive.
publishDate: 'Dec 1 2026'
tags:
  - Datos
  - Francia
seo:
  description: I crossed 92 hotel shifts with my Garmin and Clockify. Body Battery doesn't measure how hard I work; it measures how much I walked in with.
  image:
    src: '/hotel-bb-entrada-salida-en.png'
    alt: 'Body Battery when clocking in against Body Battery when clocking out over 92 shifts: the dots follow a line; leaving at 30 or below happened in 12 shifts'
---

Everyone thinks they leave work wrecked because they worked a lot.
It's almost never only that.

A lot of the time you leave wrecked because you walked in that way.

Between May and October this year I cleaned rooms in a hotel in the Alps. Team work, at high-season pace: beds, bathrooms, the cart, the hallway, again. There were days I felt I was doing more than the rest of the group. And almost every day I got home with nothing left for the bike.

I didn't know if that was true or just the feeling. So, the day before starting at a new hotel, I asked Rigo —the coach I built with AI on top of my Garmin data, the same one from the [racing post](/en/blog/a-cuatro-kilometros-de-la-meta/)— to cross my shifts with what the watch had recorded.

These are the questions. And what I didn't expect.

## How much did I really work?

This one was easy, because I had it written down. I use Clockify to track my hours: 104 shifts, 714 hours, from May 14 to October 13.

What Clockify didn't have was the time of day. Only the duration.

## What time did I clock in?

Without the start time there's no way to know which part of the watch's day was work and which part was my life.

The bike helped there. I ride to the hotel, so the end of the ride there marks the start and the beginning of the ride home marks the end. On days without the bike, Rigo looked for the block of hours with the most steps that matched the Clockify duration. The two methods, compared on 27 days where both existed, were a median of 4 minutes apart.

That left 92 shifts with their exact window.

## What happens inside a shift?

A typical seven-hour shift, at the median:

- about 11,200 steps, close to 1,600 per hour,
- heart rate at 84,
- the watch's Body Battery dropping from 74 to 38,
- and about 370 active calories. Estimated: Garmin doesn't give calories hour by hour, so the day's calories were split according to steps.

Almost half the Body Battery I walked in with stayed behind in the rooms.

## Does the watch measure how hard I work?

This was the question about the group. If I was doing more than the others, the watch had to notice.

It didn't. I compared my easiest shifts with my hardest —the 25% at each end—. On the hard ones I took 52% more steps per hour and burned 55% more calories per hour. Body Battery dropped barely one point more per hour.

What did predict how I left was how I arrived. Almost in a straight line.

![Body Battery when clocking in against Body Battery when clocking out over 92 shifts: the dots follow a line, and leaving at 30 or below happened in 12 shifts](/hotel-bb-entrada-salida-en.png)

Out ≈ 0.59 × in − 4. If I arrive with 75, I leave with about 40. If I arrive with less than 58, I leave below 30. In a model of the drop during the shift with both things —how much I walked in with and how fast I worked— 78% of the variation is explained, and almost all of it comes from the starting point.

Body Battery doesn't measure how much I worked. It measures what I arrived with.

## And the next day?

I left with 30 or less in 12 of the 92 shifts. On those nights my body didn't manage to recharge: the next morning Body Battery reached a median of 85, against 95 on days I had left above 40.

The tiredness doesn't stay in the shift. It gets collected the next day.

## And if I train before work?

It only happened five times, so it's too little to draw conclusions. But in those five I walked in with 59 and left with 26.

I don't need more cases to know I don't want to repeat it.

## What went wrong along the way

I'm writing it down because it's part of the record.

The steps in the watch's raw file matched the daily total, but not the time of day: in 15-minute blocks the correlation with the app's steps was practically zero. They were discarded and the app's were used instead, and the app only keeps about five months. That's why only 71 of the 92 shifts have reliable steps.

## What changes at the new hotel?

Today, December 1, I start.

I'll record each shift as its own activity on the watch, with a lap marked when I leave for my break and when I come back. That way there's no guessing the time. In Clockify I'll write down how many rooms I did, how many were check-outs, and how many the team did on average.

Because that's the other lesson. To know whether I work more than the group, the watch alone isn't enough: you have to compare rooms, and effort per room.

And the shift stops counting as training in Rigo's numbers. Walking seven hours between rooms is tiring, but it isn't a workout, and mixing it in would muddy the bike's training load.

The first two weeks are for calibration: new hotel, new rooms. My starting point is the lane from before, between 1,400 and 1,800 steps per hour. It's not a goal. It's the reference to know if I'm overdoing it.

## Where I am

I still don't know if I work more than the group. That answer comes with the rooms written down.

What I do know is that a good part of how I end the day is decided before I walk in: in how I slept, in whether I trained that morning, in what I bring to the door.

Tiredness isn't measured on the way out.

It's decided at the door.

---

*This is part one. Part two comes after the two weeks of calibration, with the rooms written down: that's when we'll actually answer whether I work more than the group.*
