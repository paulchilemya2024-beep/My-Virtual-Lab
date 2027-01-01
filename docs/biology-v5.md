# Biology investigations

The six activities extend the existing osmosis lab. Each student predicts an outcome, reads a short lesson, records three observations, writes an explanation and reviews a quiz. Prediction accuracy does not affect grades. The final save stores the prediction, observation inputs and explanation. Recent dashboard entries reconstruct the readings and offer CSV export. Unfinished work stays in memory.

## Classroom guide

| Activity | First comparison | What to ask next |
| --- | --- | --- |
| Virtual microscope | At 4× objective, focus the leaf slide near 45. At 40× the field narrows from 4,500 to 450 µm. The eyepiece adds a factor of ten. | Move the stage. Use the 100 µm bar at high power to estimate a cell width. Compare the animal slide near focus 65. |
| 3D cells | Select the nucleus in each model. Select a chloroplast in the leaf cell. | Rotate and tilt. Which structures belong to both cells? |
| Photosynthesis | Increase light from 20 to 80 with carbon fixed at 80. | Lower the carbon setting. Explain why the curve changes. |
| Punnett square | Compare Aa × Aa and Aa × aa. The probability of aa rises from 25% to 50%. | Find a pairing with no chance of aa. |
| Mitosis and meiosis | Compare completed mitosis with completed meiosis II. The per-cell chromosome count falls from two to one. | Revisit meiosis I. What changed in the number of chromatids per chromosome? |
| Ecosystem dynamics | At capacity 100, increase foxes from zero to six. Expected rabbits after one season fall from 49.6 to 42.4. | Change capacity and compare season 12. |

The slides are drawn illustrations. The cell viewer uses a perspective projection of simplified structures with illustrative sizes and counts. The rate index and population parameters are teaching assumptions. The flower example assumes complete dominance, and division uses a single homologous pair without crossing over.

## Installation and checks

Build from V4 or a branch that includes it. With Node 22 or later and dependencies installed, run `npm test` and `npm run build` from `my-react-app`. Deploy the client and server together.

For a database with the previous labs, run `npm run seed -- --biology-v5` from `server` with the intended database configured. This option upserts only the six V5 IDs and skips catalogue pruning. A new empty database needs the full catalogue. The unfiltered seed removes records outside its catalogue, so reserve it for a fresh database or one you intend to reconcile. Restart the API after seeding or wait for the five-minute cache expiry.

Before release, check the seven biology cards, keyboard and touch controls, signed-in save and reload, dashboard notebooks and the live tutor. Test at phone and desktop widths.
