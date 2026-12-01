# SHINOBI — The Living Journey

A lightweight static Canvas game built with HTML, CSS and vanilla JavaScript. Open `index.html` in a modern browser or publish the repository root with GitHub Pages. No build step, backend or external assets are required.

## Story Journey

- **WASD / Arrow Keys:** move
- **E / Space:** interact
- **Touch:** hold the directional pad and use the interaction prompt
- **Mission Board:** view or resume missions and open the Journey Record
- **Settings:** toggle sound, return to the menu or reset the story save
- The story HUD shows the active mission, current objective, destination and live distance. The compass and world marker follow the objective; **GUIDE ON/OFF** persists with the save.
- Objective changes are saved in the journey state and surfaced with short completion/new-objective notifications.
- The Mission Board marks completed, current and upcoming steps for each of the four story missions.
- Interaction prompts name the action available nearby. The cart repair, evidence sequence and bridge puzzles pair their existing rules and retry controls with visual diagrams.
- Story movement is time-based, so walking speed remains consistent across different frame rates.

The first journey contains four D-rank missions: **The Missing Supplies**, **Two Voices**, **The Forest Trail**, and **A Choice for the Village**. Training Ground exercises are optional. Character, location, mission progress, choices, rewards, training and records save in this browser’s localStorage.

## Endless Journey

- **Space / Up:** jump
- **Down:** slide
- **P:** pause or resume
- **R:** restart

Run until a collision or fall. Terrain speed and obstacle patterns increase over time. Chakra Orbs add 10 points; scrolls add 50. Best score and survival time save locally.

## GitHub Pages

Publish from the `main` branch and repository root in **Settings → Pages**.
