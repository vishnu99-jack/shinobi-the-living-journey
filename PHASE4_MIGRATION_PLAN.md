# Phase 4 Technical Audit and Migration Plan

## Audit snapshot

- Git branch: `main`; latest local commit: `eef496809ba119e16dcf8a72769cab2887a3da4a` (`Add visual cues to story puzzles`). The working tree was clean at audit time.
- Runtime: static `index.html`, two CSS files, and a single approximately 78 KB `game.js` IIFE. There is no package manifest, build step, server, or bundled asset directory. GitHub Pages serves the repository root.
- Rendering: `game.js` owns two Canvas elements. `drawWorld()` paints a fixed 960x540 village or forest from Canvas primitives; `drawHero()` draws both player and NPC figures procedurally. The story map has bounded movement and hard-coded obstacle coordinates, but no camera following, tilemap, external artwork, or sprite-sheet animation.
- Story state: the same closure owns mission definitions/conditions, objectives, navigation, dialogues, puzzles, decisions, rewards, and interaction routing. Mission IDs are `missingSupplies`, `twoVoices`, `forestTrail`, and `villageChoice`. LocalStorage key `shinobiJourney` accepts save versions 1 and 2 and normalizes to version 2; runner records use `shinobiBest` and `shinobiBestRun`.
- Lifecycle: story mode and endless runner each use a token-guarded `requestAnimationFrame` loop. DOM panels provide dialogue and puzzle interactions. The runner has separate state and loop and should remain on Canvas.
- Deployment: relative `style.css`, `phase3.css`, and `game.js` URLs work from the Pages repository root. There are no asset paths or build outputs to fix yet.
- Art direction: existing procedural drawings use a muted forest-and-earth palette with flat, geometric shapes. There are no existing licensed images to preserve. Continue this as an original illustrated 2D style with clearer silhouettes, layered foliage, warm paper-like UI, and limited ambient effects; do not introduce Naruto screenshots, music, or copied art.

## Phaser feasibility and recommendation

Phaser 4.2.1 is the current stable Phaser 4 release verified from the official release history on 2026-12-01. Official sources: [Phaser releases](https://github.com/phaserjs/phaser/releases) and [Phaser documentation](https://docs.phaser.io/).

Phaser is technically compatible with static GitHub Pages. A direct script can be pinned to an explicit version, or a local browser build can be checked into the repository; neither requires a backend. However, a full migration now would replace movement, collisions, world draw ordering, resizing, interaction coordinates, and the story lifecycle while all story/progression code remains entangled in the same IIFE. That is a high-risk change for existing saves and four playable missions. A small hybrid that draws the same story world twice would create competing input and lifecycle loops, which the brief explicitly warns against.

Recommendation: do not switch the production runtime in one jump. First separate the story state boundary from rendering without changing save keys or mission IDs, and establish a single controlled world-render lifecycle. Then bring up one Phaser 4 scene behind the existing DOM shell and adapt the current story state to it. Keep the endless runner on its stable Canvas renderer. Use exact Phaser version `4.2.1`; only remove the legacy story renderer after parity checks on missions, old saves, navigation, and runner behavior. Until that migration passes, the current Canvas story remains the production fallback.

## Compatibility contract

- Keep all four current mission IDs, their stored records, `activeMission`, objective identifiers, and the Journey Record format.
- Keep `shinobiJourney` versions 1 and 2 readable and migrate additively; never replace a valid save during engine startup.
- Keep the independent runner lifecycle, localStorage records, input, and menu entry point.
- Keep `index.html` at the Pages root and use relative, case-correct asset URLs.
- Gate rendering changes behind an adapter; progression and decisions remain serializable plain data and never depend on a Phaser display object.
- Respect reduced motion, keyboard, pointer/touch controls, and browser audio autoplay restrictions.

## Proposed stages

1. **Technical foundation:** this audit and compatibility contract; capture baseline behavior; create a small art/asset specification and a version-pinned Phaser entry point that does not break the current game.
2. **Visual foundation:** build an original lightweight sprite sheet/vector asset pipeline; add directional player idle/walk states, identifiable NPCs, world layers, camera bounds/following, collision layers, and restrained foliage/weather animation.
3. **Cinematic system:** create one timeline runner for fade, camera focus/pan, character gesture, subtitle, skip, cleanup, and completion. Keep story progression callbacks idempotent and save-safe.
4. **Story implementation:** add concise visual openings and connected transitions, then improve each existing mission without changing its ID or reset path.
5. **Gameplay integration:** retain working objective guidance, evidence, repair, route, bridge, allocation, decisions, training, Journey Record, and runner. Add visual feedback at their existing state-change points.
6. **Verification and release:** validate old-save loading and new saves, story controls/interactions, each mission checkpoint, runner lifecycle, relative asset paths, browser console, and the published Pages URL before describing a release as complete.

## Asset specification (initial)

| Asset group | Format / initial target | Intended use |
| --- | --- | --- |
| Player sheet | transparent PNG or SVG source, 4 directions x idle/walk frames, 48x64 logical cell | story avatar; character appearance/outfit palette variants |
| NPC sheet | transparent PNG or SVG source, 4 directions x idle/talk frames, 48x64 logical cell | Iruka, Sakura, officer, villagers, traveler, mentor |
| Portraits | SVG or transparent PNG, 256x256 | dialogue expression states; original stylized silhouettes |
| Village / forest tiles | SVG source or 32x32 atlas cells | paths, grass, roof, water, trees, rocks, landmarks |
| Objects / effects | SVG source or atlas cells, 32-96 px | cart parts, supplies, scroll, bridge, leaves, dust, discovery glint |
| Audio | original generated oscillator effects first; optional licensed audio files later | wind, interaction, discovery, ambient bed |

The visual baseline is an original hand-drawn-inspired vector/Canvas hybrid rather than pixel art: maintain the current 48x64 logical character footprint, warm earth/forest colors, thin dark outlines, and consistent top-down 3/4 perspective. No third-party or franchise artwork is included in the current project.

## Current limitations and release status

This document is an audit and migration plan, not a claim that the Phase 4 transformation or Phaser migration has been completed. At audit time, the game still has a compact single-screen map, procedural character drawings rather than sprite-sheet animation, no true cinematic timeline, and text/DOM puzzles. Phaser version verification is complete; implementation and live Pages verification remain outstanding.
