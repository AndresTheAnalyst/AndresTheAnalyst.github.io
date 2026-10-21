---
title: 'Huevos Sinifana : 8 ans de ma ferme, racontés par les données'
description: Analyse de 5,3 millions d'œufs et de 8 années de données réelles issues de ma propre ferme avicole en Colombie. J'ai reconstitué le coût et la marge par œuf pour chaque lot et j'en ai fait un tableau de bord interactif.
publishDate: 'Jul 2 2026'
isFeatured: true
seo:
  description: Analyse de 5,3 millions d'œufs issus de ma propre ferme en Colombie. Coût et marge par œuf, lot par lot, avec Python, pandas, Plotly et Streamlit.
  image:
    src: '/huevos-sinifana-margen.png'
    alt: 'Marge nette par œuf, par lot (G1 à G6), en pesos colombiens'
---

![Marge nette par œuf, par lot (G1 à G6)](/huevos-sinifana-margen.png)

**Le projet en une phrase**

J'ai pris 8 années de relevés (2016-2023) de ma propre ferme de poules pondeuses en Colombie et j'ai répondu, avec des données, à la question que tout producteur se pose : **quel lot a rapporté de l'argent, et pourquoi ?**

**Le contexte**

Pendant des années, j'ai été propriétaire et exploitant de **Huevos Sinifana SAS**, sur la ferme Las Marías (Caldas–Antioquia, en Colombie). **6 lots de poules pondeuses (G1 à G6)** sont passés par ses poulaillers, produisant les **5,3 millions d'œufs** analysés dans ce projet. Ce n'est pas un jeu de données trouvé sur Kaggle : ce sont mes propres relevés de production, d'aliment et de coûts, avec tout ce que les données réelles du terrain comportent de brut et d'imparfait.

**La question**

Vendre des œufs, ce n'est pas la même chose que gagner de l'argent en vendant des œufs. L'objectif était de reconstituer le **coût et la marge par œuf pour chaque lot**, afin de comprendre ce qui séparait les lots rentables de ceux qui étaient déficitaires.

**Principaux résultats**

1. **L'aliment mène la danse :** l'aliment concentré représente environ **76 % du coût de chaque œuf**. Toute conversation sérieuse sur la rentabilité avicole commence là.

2. **Et l'aliment s'est envolé :** le prix de l'aliment a augmenté de **+79 %** entre 2016 et 2023, passant de **1 200 à 2 153 COP le kilo**.

3. **La différence entre perdre et gagner tient en quelques centimes :** la marge par œuf est allée de **−37 COP pour G1** (une perte estimée : son prix de vente est une estimation) à **+65 COP pour G6**. Avec des millions d'œufs, ces quelques pesos définissent l'entreprise.

4. **Le marché décide autant que la gestion :** en croisant les coûts avec les prix de vente (SIPSA-DANE), il est apparu clairement que le moment du marché pèse sur la marge autant que ce qui se passe dans le poulailler.

**Le résultat**

- **Tableau de bord interactif (bilingue, en ligne) :** [huevos-sinifana-data-story.streamlit.app](https://huevos-sinifana-data-story.streamlit.app/)
- **Code et analyse complète :** [github.com/AndresTheAnalyst/huevos-sinifana-data-story](https://github.com/AndresTheAnalyst/huevos-sinifana-data-story)

**Stack technique**

Python, pandas, Plotly et Streamlit.

**Une note d'honnêteté**

Une partie des coûts historiques a été reconstituée à partir de factures et de relevés ; là où il a fallu estimer, l'analyse le signale explicitement comme *estimé*. Concrètement : les factures d'aliment commencent en mars 2020 (avant, un modèle maïs et soja avec un R² de 0,74), le prix de vente vient du prix de gros SIPSA-DANE multiplié par 0,89, et le prix de G1 est une estimation parce qu'il est antérieur à cette série : un seul mois a un prix réel. Je préfère un chiffre honnête avec son étiquette qu'un joli chiffre sans justificatif.
