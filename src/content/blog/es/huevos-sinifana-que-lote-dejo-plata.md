---
title: '5,3 millones de huevos y una pregunta: ¿cuáles dejaron plata?'
excerpt: Analicé 8 años de datos de mi propia granja avícola en Colombia para responder lo que todo productor se pregunta y pocos calculan; qué lote fue rentable y por qué. Esto fue lo que encontré.
publishDate: 'Jul 2 2026'
tags:
  - Datos
  - Avícola
seo:
  description: Analicé 5,3 millones de huevos de mi propia granja en Colombia para saber qué lote dejó plata y por qué. Hallazgos y lecciones, contados para no técnicos.
  image:
    src: '/huevos-sinifana-costo.png'
    alt: 'Costo por huevo por lote, desglosado en alimento, mano de obra y otros'
---

![Costo por huevo, por lote: alimento, mano de obra y otros](/huevos-sinifana-costo.png)

¿Cuánto cuesta producir un huevo? Parece una pregunta simple. Yo produje huevos durante años y te confieso algo: responderla con precisión, lote por lote, es mucho más difícil de lo que suena. Este post es la historia de cómo por fin la respondí, con datos.

## El punto de partida

Entre 2016 y 2023, por los galpones de mi granja —Las Marías, en Caldas–Antioquia, la operación de **Huevos Sinifana SAS**— pasaron **6 lotes de gallina ponedora**, que llamé G1 a G6. Entre todos produjeron **5,3 millones de huevos**.

De esos años me quedaron registros de producción, facturas de alimento, costos de todo tipo. Cuando decidí construir mi portafolio como analista de datos, la elección fue obvia: en vez de practicar con un dataset genérico de internet, iba a analizar mi propio negocio. La pregunta que guio todo el proyecto fue una que en el día a día de la granja nunca alcanzaba a calcular completa: **¿qué lote dejó plata y por qué?**

Porque ojo: vender huevos no es lo mismo que ganar plata vendiendo huevos.

## Lo que encontré

Reconstruí el costo y el margen **por huevo** de cada uno de los 6 lotes. Tres hallazgos se llevan la película:

**1. El alimento manda.** Alrededor del **76% del costo de cada huevo** es alimento. Todo lo demás —mano de obra, sanidad, empaque, servicios— se reparte el resto. Si quieres entender la rentabilidad de una granja de ponedoras, empieza por el bulto de concentrado.

**2. Y el alimento se disparó.** El kilo de concentrado pasó de **$1.200 a $2.153 pesos colombianos** entre 2016 y 2023: una subida del **79%**. Producir el mismo huevo se volvió muchísimo más caro, y el precio de venta no siempre acompañó.

**3. La diferencia entre perder y ganar cabe en centavos.** El margen por huevo fue desde **−$37 pesos en G1** (una pérdida, sí, pero con asterisco: el precio de venta de ese lote es una estimación, más abajo te cuento por qué) hasta **+$65 pesos en G6**. Parecen cifras ridículas, pero multiplícalas por cientos de miles de huevos y entiendes por qué hay granjas que quiebran haciendo aparentemente lo mismo que las que prosperan.

Y un aprendizaje transversal que me removió como productor: al cruzar mis costos con los precios históricos del mercado (SIPSA-DANE), vi que **el mercado decide el margen tanto como el manejo**. Puedes hacer las cosas bien dentro del galpón y aun así sufrir si te toca vender en un mal momento de precios.

## Lo que aprendí del proceso (la parte de datos)

Este proyecto me enseñó tanto de análisis como de avicultura:

- **Los datos reales vienen sucios.** Ocho años de registros significan formatos que cambian, huecos, cifras anotadas de afán un día de mucho trabajo. Limpiar y reconstruir esa historia fue la mitad del proyecto, y es exactamente el trabajo que ningún dataset de práctica te enseña.
- **La honestidad es parte del análisis.** No todos los costos históricos tenían factura. Donde tocó estimar, lo marqué explícitamente como *estimado* y lo separé de lo que sí tenía respaldo documental. Prefiero un número honesto con su etiqueta que un número bonito sin origen. Cuento esos huecos uno por uno en [Dónde no sé](/blog/donde-no-se/).
- **Contar la historia importa tanto como calcularla.** Un hallazgo que no se entiende no sirve. Por eso el resultado final no es un notebook, es una historia interactiva que cualquier persona puede recorrer.

## Míralo con tus propios ojos

El proyecto completo está publicado y en vivo:

- **El dashboard interactivo** (bilingüe, hecho con Python, pandas, Plotly y Streamlit): [huevos-sinifana-data-story.streamlit.app](https://huevos-sinifana-data-story.streamlit.app/)
- **El código y el análisis completo:** [github.com/AndresTheAnalyst/huevos-sinifana-data-story](https://github.com/AndresTheAnalyst/huevos-sinifana-data-story)

Si trabajas en el sector agropecuario y esto te suena a tu propia realidad, o si simplemente te gustó la historia, [escríbeme](/contact). Me encanta hablar de esto.
