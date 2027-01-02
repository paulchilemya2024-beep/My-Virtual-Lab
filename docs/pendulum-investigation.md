# Does a heavier swing return sooner?

Use the pendulum lab to compare one variable at a time. A prediction is a starting idea and carries no points.

1. Predict the effect of increasing mass, then open the notes and experiment.
2. On Earth, record two or more cycles at 1 m, 1 kg and 10°. Expect about 2.006 seconds per cycle.
3. Change mass to 3 kg and record again. The ideal period should stay the same.
4. Restore baseline, change length to 2 m and record. Expect about 2.837 seconds.
5. Explain both comparisons with your data. Export CSV, finish the procedure, check the quiz and save. The dashboard can reopen notebooks from the ten most recent sessions.
6. As a follow-up, predict the length needed to double the period starting from 0.5 m. Test your idea.

## Scope and verification

The trace and clock both use the small-angle model with no drag. Timing records whole cycles at their model boundaries. This demonstrates a mathematical relationship and does not independently verify it. Changes reset the clock. The notebook is held in memory until final submission. Download the CSV before leaving an unfinished lab.

Deploy client and server together. The server requires all quiz responses and matching procedure counts. Pendulum also requires a complete notebook. Other simulations still report their own actions. Written responses are stored for reflection and excluded from grading. Procedure and objective quiz count equally, rounded to the nearest point. Older scores are unchanged.

Run `npm test` from `my-react-app` on Node 22 or newer. Keep `server/src/data/quizKeys.json` aligned with the questions. Each entry is a zero-based answer index paired with option count, a true/false value, or null for a written answer. Run tests after changing question order or options.

For manual verification, try changing both length and mass together. The comparison should remain incomplete. Undo a trial, restore the baseline and vary only one control. Test on a narrow screen, confirm that the quiz remains scrollable and verify that the notebook survives signing out and back in after saving.
