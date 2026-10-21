---
title: '5,3 millions d''œufs et une question : lesquels ont rapporté de l''argent ?'
excerpt: J'ai analysé 8 années de données de ma propre ferme avicole en Colombie pour répondre à ce que tout producteur se demande et que peu calculent vraiment ; quel lot a été rentable, et pourquoi. Voici ce que j'ai trouvé.
publishDate: 'Jul 2 2026'
tags:
  - Datos
  - Avícola
seo:
  description: J'ai analysé 5,3 millions d'œufs de ma propre ferme en Colombie pour savoir quel lot avait rapporté de l'argent, et pourquoi. Résultats racontés simplement.
  image:
    src: '/huevos-sinifana-costo.png'
    alt: 'Coût par œuf par lot, réparti entre aliment, main-d''œuvre et autres postes'
---

![Coût par œuf, par lot : aliment, main-d'œuvre et autres postes](/huevos-sinifana-costo.png)

Combien coûte la production d'un œuf ? Ça a l'air d'une question simple. J'ai produit des œufs pendant des années et je te fais une confidence : y répondre avec précision, lot par lot, est bien plus difficile que ça n'en a l'air. Cet article raconte comment j'y suis enfin parvenu, avec des données.

## Le point de départ

Entre 2016 et 2023, dans les poulaillers de ma ferme — Las Marías, à Caldas–Antioquia, l'exploitation **Huevos Sinifana SAS** — sont passés **6 lots de poules pondeuses**, que j'ai appelés G1 à G6. À eux tous, ils ont produit **5,3 millions d'œufs**.

De ces années-là, il me restait des relevés de production, des factures d'aliment, des coûts de toutes sortes. Quand j'ai décidé de construire mon portfolio d'analyste de données, le choix a été évident : plutôt que de m'entraîner sur un jeu de données générique trouvé sur internet, j'allais analyser ma propre entreprise. La question qui a guidé tout le projet était une question que je n'arrivais jamais à calculer complètement dans le quotidien de la ferme : **quel lot a rapporté de l'argent, et pourquoi ?**

Parce qu'attention : vendre des œufs, ce n'est pas la même chose que gagner de l'argent en vendant des œufs.

## Ce que j'ai trouvé

J'ai reconstitué le coût et la marge **par œuf** pour chacun des 6 lots. Trois résultats dominent tout le reste :

**1. L'aliment mène la danse.** Environ **76 % du coût de chaque œuf** vient de l'aliment. Tout le reste — main-d'œuvre, santé, emballage, services — se partage le reliquat. Si tu veux comprendre la rentabilité d'une ferme de poules pondeuses, commence par le sac d'aliment concentré.

**2. Et l'aliment s'est envolé.** Le kilo d'aliment concentré est passé de **1 200 à 2 153 pesos colombiens** entre 2016 et 2023 : une hausse de **79 %**. Produire le même œuf est devenu bien plus cher, et le prix de vente n'a pas toujours suivi.

**3. La différence entre perdre et gagner tient en quelques centimes.** La marge par œuf est allée de **−37 pesos pour G1** (une perte, oui, mais avec un astérisque : le prix de vente de ce lot est une estimation, j'y reviens plus bas) à **+65 pesos pour G6**. Ça a l'air de chiffres dérisoires, mais multiplie-les par des centaines de milliers d'œufs et tu comprends pourquoi certaines fermes font faillite en faisant apparemment la même chose que celles qui prospèrent.

Et un enseignement transversal qui m'a marqué en tant que producteur : en croisant mes coûts avec les prix historiques du marché (SIPSA-DANE), j'ai vu que **le marché décide de la marge autant que la gestion**. Tu peux bien faire les choses dans le poulailler et quand même en souffrir si tu tombes sur un mauvais moment côté prix.

## Ce que j'ai appris du processus (le côté données)

Ce projet m'a autant appris sur l'analyse que sur l'aviculture :

- **Les données réelles arrivent sales.** Huit ans de relevés, ça veut dire des formats qui changent, des trous, des chiffres notés à la va-vite un jour de coup de feu. Nettoyer et reconstituer cette histoire a représenté la moitié du projet, et c'est exactement le travail qu'aucun jeu de données d'entraînement ne t'enseigne.
- **L'honnêteté fait partie de l'analyse.** Tous les coûts historiques n'avaient pas de facture derrière eux. Là où il a fallu estimer, je l'ai marqué explicitement comme *estimé* et je l'ai séparé de ce qui avait un justificatif documenté. Je préfère un chiffre honnête avec son étiquette qu'un joli chiffre sans origine. Je passe ces trous en revue un par un dans [Là où je ne sais pas](/fr/blog/donde-no-se/).
- **Raconter l'histoire compte autant que la calculer.** Un résultat que personne ne comprend ne sert à rien. C'est pour ça que le résultat final n'est pas un notebook, mais une histoire interactive que n'importe qui peut parcourir.

## Vois-le de tes propres yeux

Le projet complet est publié et en ligne :

- **Le tableau de bord interactif** (bilingue, réalisé avec Python, pandas, Plotly et Streamlit) : [huevos-sinifana-data-story.streamlit.app](https://huevos-sinifana-data-story.streamlit.app/)
- **Le code et l'analyse complète :** [github.com/AndresTheAnalyst/huevos-sinifana-data-story](https://github.com/AndresTheAnalyst/huevos-sinifana-data-story)

Si tu travailles dans le secteur agricole et que ça résonne avec ta propre réalité, ou si tu as simplement aimé l'histoire, [écris-moi](/contact). J'adore parler de ça.
