# G. N. D'Aloisio — Personal Portfolio

Source code and assets for the personal portfolio of G. N. D'Aloisio, documenting research and design at the intersection of space engineering, astrophysics, and space architecture.

Hosted via GitHub Pages: [nikitodos.github.io](https://nikitodos.github.io)

## Architecture & Design System

The website is developed using pure HTML5 and CSS3, operating with zero external dependencies or JavaScript frameworks to ensure maximum performance and longevity. The design language emphasizes academic rigor and engineering precision through a custom aesthetic.

* **Color Palette:** Custom CSS variables utilizing paper-like backgrounds (`--paper`, `#f0ede6`) and blueprint accents (`--blueprint`, `#0d2b52`) to emulate interactive technical schematics.
* **Typography:** Mixed typographic hierarchy pairing *EB Garamond* for narrative prose with *DM Mono* for technical data, specifications, and telemetry.
* **UI/UX Elements:**
    * Hardware-accelerated SVG fractal noise filter (`feTurbulence`) applied globally for visual texture.
    * Responsive CSS Grid and Flexbox architectures for project cards and publication lists.
    * Custom dynamic cursor mapped to interactive elements.

## Content Structure

1.  **Research & Reports:** Chronological repository of technical reports and academic publications, featuring detailed abstracts, venue data, and categorical tagging (e.g., *HyperLander*, *Ikarus* series, *KLT* thesis).
2.  **Projects:** Grid-based overview of hardware and conceptual projects, incorporating quick-reference technical specifications (`pc-specs`).
3.  **The Space Framework:** A dedicated, dark-themed breakdown of the long-range architectural concept for a post-OST interplanetary economy.
4.  **Collaborations:** Summary of relevant academic, research, and technical roles.
5.  **Interactive 3D sections:** `lantern/` (lunar mission study) and `fulvus/` (Snowfinch and Fulvus spaceplane study, with two small games). Each has its own README.

## Repository Layout

* `index.html`: The core single-page application and stylesheet.
* `content/`: Directory hosting all static assets, including project logos, vector marks, and downloadable PDF reports.
* `assets/`: Stylesheet, theme script and web font (Jost, SIL OFL 1.1) of the main page.
* `lantern/`, `fulvus/`: Self-contained interactive sections. Built files are included, so no build step is needed to publish.

## License

Copyright (c) Giovanni Nicola D'Aloisio.

This work is licensed under the Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International License (CC BY-NC-ND 4.0).

You are free to:
* **Share** — copy and redistribute the material in any medium or format.

Under the following terms:
* **Attribution** — You must give appropriate credit, provide a link to the license, and indicate if changes were made. You may do so in any reasonable manner, but not in any way that suggests the licensor endorses you or your use.
* **NonCommercial** — You may not use the material for commercial purposes.
* **NoDerivatives** — If you remix, transform, or build upon the material, you may not distribute the modified material.

No additional restrictions — You may not apply legal terms or technological measures that legally restrict others from doing anything the license permits. 

Notices:
* You do not have to comply with the license for elements of the material in the public domain or where your use is permitted by an applicable exception or limitation. 
* No warranties are given. The license may not give you all of the permissions necessary for your intended use. For example, other rights such as publicity, privacy, or moral rights may limit how you use the material.

Full legal text: https://creativecommons.org/licenses/by-nc-nd/4.0/legalcode.