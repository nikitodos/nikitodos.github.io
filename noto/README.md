# Noto site

Static page: publish by copying the `noto` folder into the repository. `app.js` is the bundled code.

Concept study by Giovanni Nicola D'Aloisio. The craft and its unfolding are simplified illustrations: the mechanisms are not shown. Every figure is a preliminary estimate.

- **Maps of Titan** (`assets/infrared.webp`, `radar.webp`, `pole.webp`, `coast.webp`):
  - radar: Cassini SAR and HiSAR mosaic up to flyby T104, 351 m per pixel, USGS. Here about 5 km per pixel for the globe and 1.2 km for the north.
  - infrared: Cassini ISS mosaic of June 2015 (PIA19658), 4 km per pixel. The steps between pictures were removed by computer, so wide brightness differences are not measurements.
  - Both were read through the HiPS service of CDS, Strasbourg (ODbL 1.0): keep the credit.
  - Radar speckle was filtered. Holes between the strips are filled with the infrared map. The coast is where the smoothed radar brightness drops, held close to the earlier outline: good to a few kilometres, worse where the radar is noisy (east of Kraken Mare).
- Wave height follows Hs = 0.2 U^2 (Lorenz and Hayes 2012). Colours, coasts seen from the sea, the descent and the game are illustration.

Font: Jost, SIL Open Font License 1.1 (`assets/Jost-LICENSE.txt`).
