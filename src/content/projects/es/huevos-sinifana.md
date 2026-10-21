---
title: 'Huevos Sinifana: 8 años de mi granja, contados con datos'
description: Análisis de 5,3 millones de huevos y 8 años de datos reales de mi propia granja avícola en Colombia. Reconstruí el costo y el margen por huevo de cada lote y lo convertí en un dashboard interactivo.
publishDate: 'Jul 2 2026'
isFeatured: true
seo:
  description: Análisis de 5,3 millones de huevos de mi propia granja en Colombia. Costo y margen por huevo, lote por lote, con Python, pandas, Plotly y Streamlit.
  image:
    src: '/huevos-sinifana-margen.png'
    alt: 'Margen neto por huevo, por lote (G1 a G6), en pesos colombianos'
---

![Margen neto por huevo, por lote (G1 a G6)](/huevos-sinifana-margen.png)

**El proyecto en una frase**

Tomé 8 años de registros (2016–2023) de mi propia granja de gallina ponedora en Colombia y respondí con datos la pregunta que todo productor se hace: **¿qué lote dejó plata y por qué?**

**El contexto**

Durante años fui dueño y operador de **Huevos Sinifana SAS**, en la granja Las Marías (Caldas–Antioquia, Colombia). Por sus galpones pasaron **6 lotes de gallina ponedora (G1 a G6)** que produjeron los **5,3 millones de huevos** que analicé en este proyecto. No es un dataset de Kaggle: son mis propios registros de producción, alimento y costos, con todo lo bonito y lo sucio que tienen los datos reales del campo.

**La pregunta**

Vender huevos no es lo mismo que ganar plata vendiendo huevos. El objetivo fue reconstruir el **costo y el margen por huevo de cada lote**, para entender qué separó a los lotes rentables de los que dieron pérdida.

**Hallazgos principales**

1. **El alimento manda:** el concentrado representa alrededor del **76% del costo de cada huevo**. Cualquier conversación seria de rentabilidad avícola empieza ahí.

2. **Y el alimento se disparó:** el precio del concentrado subió **+79%** entre 2016 y 2023, pasando de **$1.200 a $2.153 COP por kilo**.

3. **La diferencia entre perder y ganar cabe en centavos:** el margen por huevo fue desde **−$37 COP en G1** (pérdida estimada: su precio de venta es una estimación) hasta **+$65 COP en G6**. Con millones de huevos, esos pesitos definen el negocio.

4. **El mercado decide tanto como el manejo:** al cruzar los costos con los precios de venta (SIPSA-DANE), quedó claro que el momento del mercado pesa tanto en el margen como lo que se hace dentro del galpón.

**El resultado**

- **Dashboard interactivo (bilingüe, en vivo):** [huevos-sinifana-data-story.streamlit.app](https://huevos-sinifana-data-story.streamlit.app/)
- **Código y análisis completo:** [github.com/AndresTheAnalyst/huevos-sinifana-data-story](https://github.com/AndresTheAnalyst/huevos-sinifana-data-story)

**Stack técnico**

Python, pandas, Plotly y Streamlit.

**Una nota de honestidad**

Parte de los costos históricos se reconstruyeron a partir de facturas y registros; donde tocó estimar, el análisis lo marca explícitamente como *estimado*. En concreto: las facturas de alimento empiezan en marzo de 2020 (antes, modelo de maíz y soya con R² de 0,74), el precio de venta sale del mayorista de SIPSA-DANE por 0,89, y el precio de G1 es una estimación porque es anterior a esa serie: solo un mes tiene precio real. Prefiero un número honesto con su etiqueta que un número bonito sin respaldo.
