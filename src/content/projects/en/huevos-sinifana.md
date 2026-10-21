---
title: 'Huevos Sinifana: 8 years of my farm, told through data'
description: Analysis of 5.3 million eggs and 8 years of real data from my own poultry farm in Colombia. I reconstructed the cost and margin per egg for each flock and turned it into an interactive dashboard.
publishDate: 'Jul 2 2026'
isFeatured: true
seo:
  description: Analysis of 5.3 million eggs from my own farm in Colombia. Cost and margin per egg, flock by flock, with Python, pandas, Plotly, and Streamlit.
  image:
    src: '/huevos-sinifana-margen.png'
    alt: 'Net margin per egg, by flock (G1 to G6), in Colombian pesos'
---

![Net margin per egg, by flock (G1 to G6)](/huevos-sinifana-margen.png)

**The project in one sentence**

I took 8 years of records (2016–2023) from my own laying hen farm in Colombia and used data to answer the question every producer asks: **which flock made money, and why?**

**The context**

For years I owned and operated **Huevos Sinifana SAS**, on the Las Marías farm (Caldas–Antioquia, Colombia). **6 flocks of laying hens (G1 to G6)** passed through its henhouses, producing the **5.3 million eggs** I analyzed in this project. This isn't a Kaggle dataset: it's my own production, feed, and cost records, with all the mess that real-world farm data comes with.

**The question**

Selling eggs is not the same as making money selling eggs. The goal was to reconstruct the **cost and margin per egg for each flock**, to understand what separated the profitable flocks from the ones that lost money.

**Key findings**

1. **Feed rules everything:** feed accounts for around **76% of the cost of every egg**. Any serious conversation about poultry profitability starts there.

2. **And feed prices shot up:** feed prices rose **+79%** between 2016 and 2023, going from **1,200 to 2,153 COP per kilo**.

3. **The difference between losing and winning fits in cents:** margin per egg ranged from **−37 COP in G1** (an estimated loss: its selling price is an estimate) to **+65 COP in G6**. With millions of eggs, those few pesos define the business.

4. **The market decides as much as management does:** crossing costs with selling prices (SIPSA-DANE) made it clear that market timing weighs on margin just as heavily as what happens inside the henhouse.

**The output**

- **Interactive dashboard (bilingual, live):** [huevos-sinifana-data-story.streamlit.app](https://huevos-sinifana-data-story.streamlit.app/)
- **Full code and analysis:** [github.com/AndresTheAnalyst/huevos-sinifana-data-story](https://github.com/AndresTheAnalyst/huevos-sinifana-data-story)

**Tech stack**

Python, pandas, Plotly, and Streamlit.

**A note on honesty**

Some of the historical costs were reconstructed from invoices and records; where estimation was necessary, the analysis explicitly labels it as *estimated*. Specifically: feed invoices start in March 2020 (before that, a maize and soy model with an R² of 0.74), the selling price comes from the SIPSA-DANE wholesale price times 0.89, and G1's price is an estimate because it predates that series: only one month has a real price. I'd rather have an honest number with its label than a pretty number with no backup.
