# TRAP WARRIOR

TRAP WARRIOR is a single-screen 2D action game built with HTML5 Canvas, CSS, and vanilla JavaScript. Lure pursuing enemies through traps, survive the arena, and clear all four levels of the campaign.

## Objective

Capture every enemy in a level before time runs out or the warrior's health reaches zero. Traps are placed at the warrior's current position and need time to arm. Enemies pursue the player, not the traps: place a trap, then move to lead pursuers through its trigger radius.

## Features

- Responsive 960 × 540 Canvas arena with boundaries, floor detail, and obstacles.
- Warrior movement, facing, walking and damage feedback, health, and temporary invulnerability.
- Three distinguishable enemy types with different movement and pursuit behaviors.
- Traps with arming time, trigger radius, active capacity, cooldown, and lifetime.
- Four-level campaign with distinct enemy waves, objectives, timers, trap limits, and timed hazards.
- Hazard warning indicators before danger zones activate.
- HUD for health, level, score, time, available traps, enemies defeated, and objective progress.
- Title, pause, level-complete, game-over, and victory screens, with resume, retry, restart, continue, replay, and new-campaign actions.
- Campaign score carryover and per-level state reset.
- Synthesized sound effects, a sound toggle, particles, score feedback, and subtle screen effects.
- Keyboard and mobile touch controls. Game artwork is drawn on Canvas; no image or audio asset downloads are required.

## Campaign

Capture the full enemy roster in each level. Hazard zones are disabled in Level 1 and warn before activating in Levels 2–4.

| Level | Enemy waves | Time limit | Simultaneous traps | Hazards |
| --- | --- | ---: | ---: | --- |
| 1 — TRAP TRAINING | 2 Raiders | 2:30 | 4 | None; introduces movement, traps, and luring |
| 2 — HAZARD SHIFT | 2 Raiders → Raider + Brute | 2:00 | 3 | Timed danger zones |
| 3 — ENEMY MIX | Raider + Skirmisher → Brute + Raider → Skirmisher + Raider + Brute | 2:30 | 2 | Timed danger zones and mixed enemy behaviors |
| 4 — FINAL ARENA | Raider + Raider + Brute → Raider + Skirmisher + Brute → Skirmisher + Raider + Brute → Brute + Skirmisher + Brute | 3:30 | 2 | More frequent timed danger zones and the final wave |

The objective targets match each level's full roster: 2, 4, 7, and 12 captures. Enemy speed and behavior, hazard timing, and trap resources scale across the campaign.

## Controls

| Action | Keyboard | Touch |
| --- | --- | --- |
| Move | W, A, S, D or arrow keys | Direction pad |
| Place a trap at the warrior's position | Space | PLACE TRAP |
| Pause or resume | Escape | PAUSE / RESUME buttons |
| Toggle sound | SOUND button | SOUND button |

Use the on-screen buttons to start, continue, retry or restart a level, replay the final level, or begin a new campaign. Enemies chase the warrior, so retreat across a placed trap to lure them into range.

## Technologies

- HTML5 for the page and Canvas element.
- Canvas 2D API and vanilla JavaScript for rendering, input, game logic, and audio effects.
- CSS for responsive layout, visual styling, and interface animations.
- Web Audio API for synthesized sound effects.

No JavaScript packages, build tools, or installation steps are required. The interface requests Google Fonts when online and includes local font-family fallbacks.

## Project structure

```text
trap-warrior/
├── index.html   # Game page, HUD, overlay screens, and touch controls
├── style.css    # Responsive layout, arena presentation, and UI styling
├── script.js    # Canvas rendering, game loop, levels, input, and game systems
└── README.md    # Project guide and testing instructions
```

## Installation and setup

1. Download or copy the project files into one folder.
2. Open `index.html` in a modern browser to play directly. There is no package installation or build step.

To run it from a local HTTP server, open PowerShell or a terminal in the project folder and run:

```powershell
py -m http.server 8000
```

If the `py` launcher is unavailable and Python 3 is installed, use:

```powershell
python -m http.server 8000
```

Then open <http://localhost:8000> in a browser. Stop the local server with **Ctrl+C**. Sound is optional; the game remains playable with sound off.

## Testing

There is no automated test runner or build script in this project. Test in a current desktop or mobile browser:

1. Open `index.html` or serve the project locally using the setup command above. Check that the title screen and arena render and that the browser console has no JavaScript errors.
2. Start a campaign. Verify WASD/arrow movement, arena boundaries, trap placement and cooldown, enemy pursuit, trap activation, captures, score, health, and the countdown timer.
3. Pause and resume with Escape and the on-screen button. Verify the timer and simulation stop while paused.
4. Play through Levels 1–4. Check hazard warnings and activation in Levels 2–4, level-complete and continue transitions, campaign score carryover, and the final victory screen.
5. From the available screens, test retry/restart, replay final level, and new campaign. Confirm that a new campaign returns to Level 1 with a reset score and that level-specific state is refreshed on restart.
6. Toggle sound off and on; repeat movement and trap placement. On a touch device, try the direction pad and PLACE TRAP button.
7. Check a narrow viewport and, when available, a reduced-motion browser preference.

### Phase completion checklist

The following checklist records the 24 gameplay and testing requests followed by this documentation and final-verification phase:

1. [x] Responsive single-screen HTML, CSS, JavaScript, and Canvas project.
2. [x] Bounded arena, floor detail, obstacles, lighting, and readable playable space.
3. [x] Distinct warrior character with movement, health, facing, and damage feedback.
4. [x] Normalized keyboard movement with arena-boundary collision.
5. [x] Visually distinct enemy types with different stats.
6. [x] Enemy pursuit and collision-aware navigation.
7. [x] Player-position trap placement with cooldown and capacity.
8. [x] Trap arming, activation, capture, and one-time scoring.
9. [x] Player-led enemy luring; enemies pursue the player rather than traps.
10. [x] Entity and arena collision handling with player invulnerability.
11. [x] Health display and game-over state.
12. [x] Capture scoring, score feedback, and objective progress.
13. [x] Dynamic HUD, countdown, and clear objective/time outcomes.
14. [x] Reusable four-level configurations and level-state resets.
15. [x] Level 1: TRAP TRAINING tutorial and basic objective.
16. [x] Level 2: HAZARD SHIFT with timed hazard warnings.
17. [x] Level 3: ENEMY MIX with multiple enemy types and waves.
18. [x] Level 4: FINAL ARENA with mixed waves and victory sequence.
19. [x] Level-complete/continue flow, score carryover, and final victory.
20. [x] Progressive objectives, hazards, enemy behavior, timers, and trap limits.
21. [x] Title, pause/resume, restart, game-over, level-complete, and victory UI.
22. [x] Sound toggle, synthesized effects, particles, and screen feedback.
23. [x] Pause/restart/new-campaign state handling without duplicate game loops.
24. [x] Browser play-through of all four levels and checks of campaign transitions.
25. [x] Project documentation, setup instructions, and final browser/placeholder checks.
