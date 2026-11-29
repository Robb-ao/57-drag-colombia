---
name: "+57 Drag Colombia — Design System"
description: "Sistema de diseño editorial de alto contraste en modo oscuro para +57 Drag Colombia, reality de drag con sello colombiano."
---

## Overview

**+57 Drag Colombia** ("Un reality de drag con sello colombiano") es una plataforma digital de entretenimiento y certamen prevista para marzo–abril de 2027, actualmente en etapa promocional y teaser. Su identidad visual combina la opulencia editorial de los grandes certámenes internacionales con símbolos culturales colombianos: corona dorada, orquídeas, sombrero vueltiao y la pincelada tricolor.

La estética es **High-Contrast / Editorial** sobre lienzos negro profundo (`#050508` y `#0b090e`), acentuada con fucsia/magenta vibrante y dorado brillante, logrando una experiencia dramática, rápida, modular y mobile-first.

## Colors

La paleta parte de fondos oscuros profundos para hacer brillar los tonos fucsia/magenta y dorado inspirados en el emblema oficial de **+57 Drag Colombia**, manteniendo contraste accesible WCAG AA en todo texto e interacción. Los colores de la bandera tricolor colombiana se reservan exclusivamente para detalles identitarios y la pincelada del pie de página.

- **Primario (`primary` / `primary-container`):** Fucsia y magenta vibrante para acciones principales, indicadores en directo y énfasis de certamen.
- **Secundario (`secondary`):** Dorado brillante para coronas, insignias de prestigio, títulos destacados y bordes de acento.
- **Superficies oscuras (`surface`, `void-black`, `obsidian-surface`):** Negro profundo `#050508` y `#0b090e` con elevación tonal sutil para tarjetas y modales.

```yaml
colors:
  void-black: "#050508"
  obsidian-surface: "#0b090e"
  fuchsia-vibrant: "#E11D74"
  gold-bright: "#F5C451"
  tricolor-yellow: "#FCD116"
  tricolor-blue: "#003893"
  tricolor-red: "#CE1126"
  primary: "#FFB1C5"
  on-primary: "#65002F"
  primary-container: "#E11D74"
  on-primary-container: "#FFFFFF"
  secondary: "#F5C451"
  on-secondary: "#3F2E00"
  secondary-container: "#B58A18"
  on-secondary-container: "#221700"
  tertiary: "#6DDE75"
  on-tertiary: "#00390D"
  error: "#FFB4AB"
  on-error: "#690005"
  background: "#050508"
  on-background: "#F5EFF6"
  surface: "#0b090e"
  surface-dim: "#050508"
  surface-bright: "#2C292F"
  surface-container-lowest: "#050508"
  surface-container-low: "#151218"
  surface-container: "#1D1B20"
  surface-container-high: "#2C292F"
  surface-container-highest: "#373439"
  on-surface: "#F5EFF6"
  surface-variant: "#5A4046"
  on-surface-variant: "#E2BDC5"
  outline: "#A98890"
  outline-variant: "#5A4046"
  inverse-surface: "#F5EFF6"
  inverse-on-surface: "#1D1B20"
  shadow: "#000000"
  scrim: "#000000"
```

## Typography

Se emplea una estrategia tipográfica de alto contraste editorial: **Bodoni Moda** para titulares de gran formato con aire de certamen y moda, **Raleway** para cuerpo de texto, navegación y controles con máxima legibilidad en pantallas móviles y escritorio, y **Source Code Pro** para códigos de episodio, duraciones y metadatos tabulares.

```yaml
typography:
  display-lg:
    fontFamily: "Bodoni Moda"
    fontSize: 56px
    fontWeight: 800
    lineHeight: 62px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Bodoni Moda"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Bodoni Moda"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Bodoni Moda"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Bodoni Moda"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Raleway"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Raleway"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 22px
    letterSpacing: 0.1px
  body-lg:
    fontFamily: "Raleway"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0.1px
  body-md:
    fontFamily: "Raleway"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0.15px
  label-lg:
    fontFamily: "Raleway"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 18px
    letterSpacing: 0.4px
  label-sm:
    fontFamily: "Raleway"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.5px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.5px
```

## Layout & Spacing

El diseño es **mobile-first** con rejilla fluida de 1 columna en móvil (`< 768px`), 2 columnas en tablet (`768px–1023px`) y rejilla de hasta 12 columnas con ancho máximo de `1280px` en escritorio (`>= 1024px`). Se sigue una escala estricta de `4px` / `8px` para mantener ritmo visual uniforme entre tarjetas de reinas, episodios, aliados y secciones editoriales.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 20px
```

## Elevation & Depth

La jerarquía visual se construye mediante **capas tonales** (`void-black` `#050508` → `obsidian-surface` `#0b090e` → `surface-container-low` `#151218` → `surface-container` `#1D1B20`) combinadas con bordes sutiles de bajo contraste (`outline-variant`) y acentos dorados o fucsia únicamente en estados activos, foco o tarjetas destacadas. Sobre fotografía o video se aplica un degradado oscuro (`scrim`) para garantizar la lectura de títulos y controles.

## Shapes

Las tarjetas de reinas, episodios y reproductores utilizan radios medios (`12px` a `16px`) que enmarcan la fotografía editorial sin restar protagonismo, mientras que botones principales, insignias ("En Directo / Próximamente") y controles circulares de reproducción emplean `full` (`9999px`) para evocar medallas y botones de escenario.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Las transiciones son ágiles y teatrales sin distraer del contenido audiovisual: cambios de estado en botones y enlaces ocurren en `150ms`, mientras que las transiciones del slider principal y la apertura de modales de detalle o video toman `300ms` con desaceleración suave. Se respeta `prefers-reduced-motion` y solo se animan `transform`, `opacity` y colores.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 300ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tono de voz:** Seguro, glamuroso, cercano y orgullosamente colombiano; combina la emoción de un gran reality show con calidez y respeto por el arte drag.
- **Capitalización:** Oración normal en párrafos y descripciones; título corto y contundente en nombres de reinas, secciones y botones.
- **Terminología:** Usar siempre **Reinas** (no "concursantes" genérico), **Episodios**, **Partners** y **En Directo / Próximamente**.
- **Etiquetas de acción:** Verbos claros y directos (`Ver presentación`, `Ver detalle`, `Ver todas`, `Activar audio`).
- **Idioma:** Todo el contenido visible se redacta en español natural de Colombia/Latinoamérica.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Modal** → `@components/modal.html` — `modal-standard`, `modal-alert`, `modal-drawer`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
