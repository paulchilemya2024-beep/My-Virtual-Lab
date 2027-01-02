# Guided physics investigations

V4 extends the V2/V3 branch. Deploy the frontend and API together. Use Node 22 or later for the test suite.

## Add the five labs to an existing database

From the configured server directory run `npm run seed -- --physics-v4`. This option upserts only the five new IDs and skips catalogue cleanup. Restart the API or allow five minutes for the experiment cache to expire. The default seed command still removes entries absent from the full seed file.

From my-react-app run `npm test`, then `npm run build` with dependencies installed.

## Classroom walkthrough

Predict before opening the notes. Record the default setup, repeat with the requested change, then choose a different third setup. Use the first pair as evidence in a written explanation. Download CSV before leaving if needed. Finish the quiz and save to persist the notebook. It can be reopened from the ten most recent sessions on the dashboard.

| Lab | First comparison | Follow-up |
|---|---|---|
| Newton | Move from 2 to 4 kg at 8 N. Acceleration falls from 4 to 2 m/s². | Balance both pushes and predict motion from rest. |
| Free-body diagram | Add weight and set support to 20 N. Rotate the 10 N pull to 60° and reduce support to 11.3 N. | Try a vertical pull. Explain why there is no horizontal acceleration. |
| Two resistors | Switch the 6 Ω pair from series to parallel. Total current rises from 0.5 to 2 A. | Change only R₂. Compare the branch currents. |
| Collisions | Change restitution from 0 to 100%. Momentum stays at 6 kg·m/s while final kinetic energy rises from 4.5 to 9 J. | Make B heavier. Look for reversal of A. |
| Springs | Increase stiffness from 10 to 40 N/m. Period falls from about 1.99 to 0.99 s. | Double the release displacement and compare stored energy. |

These are ideal models. The diagram uses g = 10 m/s². Its support must balance weight minus upward pull within rounding tolerance. The circuit is restricted to two ideal resistors and two topologies. The cart collision is one-dimensional. The spring is linear and undamped. The notebook saves inputs and reconstructs outputs using the model. It validates the comparison, not time spent watching. Explanations are ungraded.

The session history endpoint now requires the authenticated owner. Check that two separate accounts cannot view each other's history, and verify saving and reopening on a real database before release.
