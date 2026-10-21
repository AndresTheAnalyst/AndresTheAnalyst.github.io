---
title: '5.3 million eggs and one question: which ones made money?'
excerpt: I analyzed 8 years of data from my own poultry farm in Colombia to answer what every producer wonders and few ever calculate; which flock was profitable, and why. Here's what I found.
publishDate: 'Jul 2 2026'
tags:
  - Datos
  - Avícola
seo:
  description: I analyzed 5.3 million eggs from my own farm in Colombia to find out which flock made money and why. Findings and lessons, told for non-technical readers.
  image:
    src: '/huevos-sinifana-costo.png'
    alt: 'Cost per egg by flock, broken down into feed, labor, and other costs'
---

![Cost per egg, by flock: feed, labor, and other costs](/huevos-sinifana-costo.png)

How much does it cost to produce an egg? Sounds like a simple question. I produced eggs for years, and I'll confess something: answering it precisely, flock by flock, is a lot harder than it sounds. This post is the story of how I finally answered it, with data.

## The starting point

Between 2016 and 2023, **6 flocks of laying hens** passed through the henhouses of my farm — Las Marías, in Caldas–Antioquia, the operation known as **Huevos Sinifana SAS** — which I called G1 through G6. Together they produced **5.3 million eggs**.

From those years I still had production records, feed invoices, costs of every kind. When I decided to build my data analyst portfolio, the choice was obvious: instead of practicing on some generic dataset from the internet, I was going to analyze my own business. The question that guided the whole project was one I could never fully calculate in the day-to-day of the farm: **which flock made money, and why?**

Because here's the thing: selling eggs is not the same as making money selling eggs.

## What I found

I reconstructed the cost and the margin **per egg** for each of the 6 flocks. Three findings steal the show:

**1. Feed rules everything.** Around **76% of the cost of every egg** is feed. Everything else — labor, health, packaging, utilities — splits the rest. If you want to understand the profitability of a laying farm, start with the feed sack.

**2. And feed prices shot up.** The price per kilo of feed went from **1,200 to 2,153 Colombian pesos** between 2016 and 2023: a **79%** increase. Producing the same egg got a lot more expensive, and the selling price didn't always keep up.

**3. The difference between losing and winning fits in cents.** Margin per egg ranged from **−37 pesos in G1** (a loss, yes, but with an asterisk: the selling price for that flock is an estimate, more on that below) to **+65 pesos in G6**. They look like ridiculous numbers, but multiply them by hundreds of thousands of eggs and you understand why some farms go under doing seemingly the same thing as farms that thrive.

And a cross-cutting lesson that hit me as a producer: when I crossed my costs with historical market prices (SIPSA-DANE), I saw that **the market decides the margin just as much as management does**. You can do everything right inside the henhouse and still suffer if you happen to sell at a bad moment for prices.

## What I learned from the process (the data side)

This project taught me as much about analysis as it did about poultry farming:

- **Real data comes dirty.** Eight years of records means formats that change, gaps, figures jotted down in a hurry on a busy day. Cleaning and reconstructing that history was half the project, and it's exactly the work no practice dataset ever teaches you.
- **Honesty is part of the analysis.** Not every historical cost had an invoice behind it. Where I had to estimate, I marked it explicitly as *estimated* and kept it separate from what had documented backup. I'd rather have an honest number with its label than a pretty number with no source. I go through those holes one by one in [Where I don't know](/en/blog/donde-no-se/).
- **Telling the story matters as much as calculating it.** A finding nobody understands is useless. That's why the final output isn't a notebook, it's an interactive story anyone can walk through.

## See it for yourself

The full project is published and live:

- **Interactive dashboard** (bilingual, built with Python, pandas, Plotly, and Streamlit): [huevos-sinifana-data-story.streamlit.app](https://huevos-sinifana-data-story.streamlit.app/)
- **Full code and analysis:** [github.com/AndresTheAnalyst/huevos-sinifana-data-story](https://github.com/AndresTheAnalyst/huevos-sinifana-data-story)

If you work in agriculture and this sounds like your own reality, or if you just enjoyed the story, [write to me](/contact). I love talking about this.
