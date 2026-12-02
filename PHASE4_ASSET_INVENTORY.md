# Phase 4.2 Asset Inventory

## Existing artwork audit

Before this asset phase, the project contained no image, sprite, portrait, audio, or environment asset files. The player, NPCs, buildings, trees, cart, puzzle diagrams, and runner were drawn with Canvas or HTML/CSS shapes. Those are procedural drawings and UI, not illustrated assets.

## New original assets

| Asset | File | Dimensions / format | Animation | Intended use and status |
| --- | --- | --- | --- | --- |
| Player shinobi sprite atlas | assets/characters/player-sheet.png | 1254 × 1254 PNG, transparent; 4 × 4 cells (313.5 px nominal cell) | 16 actual poses: four directions × idle and three walk frames | Integrated into Canvas story rendering for the default Warm + Leaf character palette. Other appearance/outfit selections keep the previous procedural character fallback. |
| Village panorama | assets/environments/village-background.jpg | 960 × 540 JPEG, opaque | Static | Integrated as a full-canvas illustrated backdrop under the existing interactive village map. |
| Forest trail panorama | assets/environments/forest-background.jpg | 960 × 540 JPEG, opaque | Static | Integrated as a full-canvas illustrated backdrop under the existing interactive forest map. |
| Cart inspection story illustration | assets/cinematics/missing-supplies-inspection.jpg | 960 × 540 JPEG, opaque | Static | Used in the Mission 1 interactive repair scene above the inspect, collect, inventory, and assembly workbench. |

The sprite atlas has a transparent corner pixel. The three scene illustrations were generated at 1672 × 941, then downscaled to the game canvas size and encoded as JPEG at quality 88. Their combined deployed size is about 0.48 MB; the transparent character atlas is about 1.16 MB. Lazy loading avoids downloading story images on the title screen.

## Art direction and provenance

The assets use one original hand-painted anime RPG direction: warm earth and forest colors, dark inked edges, soft cel shading, and consistent rust-red / muted-teal protagonist clothing. The sprite prompt specified a 4 × 4 transparent atlas with down, left, right, and back-facing rows, and idle plus three walk poses per row. The story illustration used that sprite sheet as a character reference.

All four images were generated for this project. No Naruto screenshots, official anime frames, copyrighted music, logos, or third-party art were used. The original generated PNG renders remain in the Codex generated-images folder outside the repository; the repository contains the optimized final JPEG scene assets and transparent PNG atlas.

## Suitability and current limits

- The player sprite atlas supplies actual directional and walk frames. It currently renders only for appearance 0 / outfit 0 so existing custom palette choices remain visible through the previous renderer; alternate player palettes do not yet have matching painted sprite atlases.
- The village and forest JPEGs are single static scenic layers, not tilemaps or parallax layers. Existing collision boundaries, NPC locations, interactables, mission markers, and gameplay drawings are still rendered by the current Canvas system over the art.
- Mission 1 has one integrated story illustration. Mission 2, Mission 3, Mission 4, character portraits, NPC sprite sheets, individual puzzle-part art, animated resolutions, and cinematic sequences still need assets.
- These are production assets for the currently integrated scenes, not evidence that the complete Phase 4.2 story-visual transformation is finished.

## Checks

- PNG/JPEG dimensions and file sizes inspected.
- Transparent sprite atlas alpha checked.
- Every manifest image path resolves from the repository root.
- JavaScript syntax checks and Git whitespace checks passed.
- Phase 4.2 assets are present on `main`; GitHub Pages run #19 succeeded. Phase 4.3 commit `edad117` was deployed successfully by Pages run #20.

## Phase 4.3 interaction update

Mission 1 now uses the illustration in a functional repair scene with reusable interaction handling. The player can inspect and collect the loose parts, then place them in validated assembly stations. The repair interface and component drawings are HTML/CSS; dedicated illustrated puzzle-part assets remain future work. See PHASE4_PROGRESS.md for the test record and scope limits.
