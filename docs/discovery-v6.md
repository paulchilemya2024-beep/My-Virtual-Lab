# V6 chemistry and mathematics

Each activity starts with an ungraded prediction. Read the notes and use the controls to complete three observations. Explain the results and check your quiz before saving. Download CSV during the investigation or from a saved notebook in the ten most recent dashboard sessions. Work in progress is held in memory.

## Teaching guide

| Investigation | Guided comparison | Try next |
| --- | --- | --- |
| Periodic table | Sodium has 11 protons and potassium has 19. Both are in group 1. | Compare two elements in one period. |
| Molecular shapes | Rotate water (104.5°) and carbon dioxide (180°). | Compare methane and ammonia. The model uses illustrative distances. |
| Balancing | Use the smallest coefficients for water (2,1,2), ammonia (1,3,2) and aluminium oxide (4,3,2). | Explain why a common multiple balances counts but is not the simplest answer. |
| Gas laws | At 300 K, pressure halves as one mole expands from 10 to 20 L. | Change temperature. Find two settings with equal pressure. |
| Calorimetry | At 20 and 80 °C, doubling only the warmer mass changes the final reading from 50 to 60 °C. | Change a starting temperature. The container absorbs no heat. |
| Stoichiometry | At 2 mol O₂, raising H₂ from 2 to 4 mol doubles the theoretical yield. | Identify the excess at 6 mol H₂. |
| Algebra | Balance at x = 4, subtract three from both sides and divide both by two. | Test x = 3 at each stage. Does it ever balance? |
| Unit circle | Sine increases from 0.5 at 30° to 1 at 90°. | Compare 30° and 150°. |
| Vector addition | The resultant length increases from 5 to 7 when B turns to the right. | Make the resultant zero. |
| Probability | At 50%, expected heads increase from 10 to 100. | Change sample number to replay another simulated sequence. |
| Matrices | Double the first basis vector to double the area. | Compare reflection, shear and collapse. |
| Triangle geometry | Moving the apex from 3 to 6 preserves area 12. | Change height and compare perimeter. |

## Rollout

This branch includes V2–V5. Use Node 22 or later with the project dependencies installed. Run `npm test` and `npm run build` in my-react-app. Ship client and API together. Before release verify the signed-in workflow on desktop and mobile, including quiz retry, recent notebooks and live tutor behaviour.

In the server directory, with the intended database configured, run `npm run seed -- --discovery-v6` to upsert only the twelve V6 activities. If the database still has the original 14 labs, first run `npm run seed -- --physics-v4` and `npm run seed -- --biology-v5` separately. Restart the API after seeding or wait for its five-minute catalogue cache. An empty database needs a full seed. The unfiltered seed prunes records outside the catalogue.

The client and standalone API keep matching plan definitions. The tests compare them and check the quiz keys against the current curriculum. When changing a plan, keep observation formats compatible with old notebooks.
