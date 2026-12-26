# LANTERN site

Static site, no build needed to publish: copy the `lantern` folder over the one in the repository.

- `app.js` is the bundled code, `src/` the readable modules it is built from.
- To rebuild: `npm i three@0.188 esbuild`, then `npx esbuild src/main.js --bundle --minify --format=esm --target=es2021 --outfile=app.js`.
- To try it locally: `python -m http.server` in the parent folder, then open `http://localhost:8000/lantern/`. Opening `index.html` directly from disk does not work (browser modules need http).
- Models are glTF with meshopt compression in `assets/models` (metres, +Y up).

## Plain-language layer and languages
- `src/guide.js`: simple texts, captions, labels, landing game and small dictionary, each entry in English, Italian, French, Spanish, German.
- `src/lang.js`: French, Spanish and German for the technical texts, keyed by the English string. English is the default; the choice is kept in the browser.
- The "30 homes" comparison for a 40 kW reactor comes from NASA: https://www.nasa.gov/exploration-systems-development-mission-directorate/fission-surface-power/
- Landing game: real lunar gravity (1.62 m/s²) and the 3.05 m/s touchdown limit of the project; engine acceleration and fuel are illustrative.
- Docking game (`#fly`, `src/dockgame.js`): Flame docks to Ember in first person. A "perfect docking" uses the initial contact limits of the International Docking System Standard, IDSS IDD Rev F, Table 3.3.1.1-2 (closing rate up to 0.10 m/s, lateral misalignment 0.10 m, 4 deg): https://ntrs.nasa.gov/citations/20220011643. The standard also gives a minimum closing rate of 0.05 m/s, not enforced here. Thruster accelerations are illustrative and relative orbital motion is left out.

## Terrain of the base
- `assets/terrain.bin`: elevations of Mons Mouton from LRO LOLA `LDEM_85S_10M` (10 m per pixel, https://imbrium.mit.edu/DATA/LOLA_GDR/POLAR/IMG/), resampled to 12 m over 18 km and 100 m over 45 km. The LROC stereo model `NAC_DTM_NOBILE04` (3 m) refines the hills to the north, about 6 % of the inner square; it covers none of the base sites.
- Sites placed by matching the relief of the PM5 grid map to the elevation model; PV1 agrees with the coordinates in the PM3 report (84.9055 S, 38.1827 E).
- Below about 12 m the relief (small craters, boulders) is illustrative, the ground is levelled within 14 m of each site, and the Sun is raised until all sites are lit.

## Sky objects
- Planets: Schlyter's method, IAU poles and rotation, true phase; drawn larger than in reality. Maps from NASA 3D Resources (https://github.com/nasa/NASA-3D-Resources); Mercury, Uranus and Saturn's rings from Stellarium. Jupiter and Saturn desaturated.
- ISS and Hubble: SGP4 (satellite.js) with elements downloaded by the browser from https://celestrak.org, kept for three hours. Without them they are not drawn in the sky, but the 3D models still open.
- James Webb: geocentric positions from JPL Horizons, valid until 25 December 2027.
- LRO: drawn beside the Moon, position along its orbit illustrative.
- Orion: Easter egg, an invented pass; the unnamed white dot. Capsule from NASA, the rest is simplified.

- The glow of the Milky Way is computed once at start; the terrain is drawn in tiles, only those in view.
- Text about personal data: `priv*` in `src/guide.js`, shown by `privacy()` in `src/ui.js`. Update it if location, storage or outside services change.

## Flight view

- `follow()` in `src/main.js` is the only camera of the flight. It turns with the spacecraft and changes distance slowly; phases that need another scale are joined by a short dissolve. Drag and zoom are added on top and are kept from one phase to the next.
- `src/mini.js` draws the small map. A click on it switches between the close view and the wide view.
- `climb()` in `src/journey.js` is the ascent: a gravity turn whose nose always follows the velocity. The profile is illustrative.
- `earthPad()` in `src/surface.js` builds the three launch sites. Coastlines are GSHHG data; pads, runways and main buildings are placed from their coordinates; the courses of the roads and the shape of the smaller structures are simplified.
- `inTour()` in `src/main.js` decides which phases of each delivery belong to the whole mission.

## Spacecraft models
Exported from the project CAD; `L` marks the Light version, `0` the launch configuration with arrays and legs stowed.

| Files | Content |
|---|---|
| `spark0`, `flame0`, `ember0`, `ember0L`, `silk0`, `silk0L` | Inside the fairing |
| `burn1`, `burn2`, `burn3`, `burn3L` | Spark, Flame and Ember in flight |
| `folded`, `foldedL` | Silk in flight, legs stowed |
| `silk`, `silkL` | Silk on the surface |
| `lux`, `umbra` | Relays |

- Deliveries D1, D2 and D4 use the Light version, the others the standard one (`light()` in `src/world.js`).
- `assets/cargo.json`: position and mass of every item on the Silk deck.
- The reactor stays on the Silk deck and works from there. `reactor()` in `src/surface.js` draws its radiator and controller boom, `cover()` the thermal cover used for the flight on D6 to D8. The motion is illustrative.
