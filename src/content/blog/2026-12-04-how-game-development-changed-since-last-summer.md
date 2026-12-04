---
title: "From GameMaker Tutorials to Gemini 4 Neon: How Game Development Changed in 18 Months"
date: "2026-12-04T12:00:00"
excerpt: "In the summer of 2025, adding an options menu to my game meant watching a YouTube tutorial to code button movement, settings variables, and gameplay hooks by hand. This week, I asked Gemini 4 Neon for subdivided volume controls and a save/load screen—and got a complete, persisted subsystem ready to iterate on."
tags: ["shadow-kingdom", "godot", "game-development", "ai", "workflow"]
---

# From GameMaker Tutorials to Gemini 4 Neon: How Game Development Changed in 18 Months

*December 4, 2026*

When I was working on the 2D GameMaker version of *Shadow Kingdom* in the summer of 2025, adding an options screen meant opening YouTube and following a GameMaker video tutorial: how to code the menu buttons and cursor focus to move cleanly, how to store setting variables in memory and on disk, and how to thread those settings into gameplay and sound calls. None of it was conceptually difficult, and all of it was normal solo game development—learning an engine's UI idioms and spending an afternoon or weekend wiring standard plumbing together by hand.

This week, while building [Shadow Kingdom 3D](/blog/2026-12-01-shadow-kingdom-3d-godot-rebuild) in Godot 4, I gave Gemini 4 Neon a single prompt: *"make an options page with volume control, subdivided by sfx and music, and make a save/load page."*

That contrast sums up how dramatically software and game development have changed over the past 18 months. Subsystems that used to require hours of manual tutorial-driven boilerplate now land end to end in minutes, which in turn changes what the rest of the day-to-day development workflow looks like.

## What One Prompt Wired Up End to End

An options screen and a save/load menu look simple on the surface, but in an action RPG they touch almost every layer of the client: audio routing, background threads, controller focus state, file persistence, and world serialization.

From that single prompt, Gemini 4 Neon implemented and connected the full stack across the project:

- **Audio Bus Topology:** Programmatic setup of Godot's `AudioServer` buses at startup, placing a `-0.5 dB` hard limiter on `Master` and routing dedicated `Music` and `SFX` buses (along with spectral-variation SFX sub-buses) into `Master`. Slider values step linearly in the UI (`0%` to `100%`), convert logarithmically into decibels via `linear_to_db`, and mute the underlying bus cleanly at zero.
- **Live Gameplay and Thread Integration:** Hooking those buses into both the 100+ WAV combat, UI, and environmental sound effects and the custom generative adaptive music engine running on its own background thread via `AudioStreamGenerator`. User levels persist automatically through Godot's `ConfigFile` (`user://settings.cfg`) and apply before the title screen or opening scene plays a note.
- **Gamepad and Mouse Menu Controls:** Full focus traversal and value stepping that work identically on a PS5 DualSense controller (D-pad and stick navigation, left/right slider stepping, bumper tab switching) and with keyboard and mouse, styled to match the game's obsidian-and-gold UI theme.
- **Multi-Slot JSON Save and Load:** Five manual save slots alongside Quick Save and a rolling two-deep autosave (`Autosave (Latest)` and `Autosave (Previous)`), written to disk using atomic `.tmp`-to-`.json` swaps with `.bak` fallbacks so an interrupted write cannot corrupt an existing save. Each slot serializes player position, HP, inventory, equipped weapons and armor, active status conditions, cleared encounters, quest flags, minimap fog of war, and the recruitment state, formation slot, and affinity of all 11 companions—rendered in the slot picker with party portraits, region summaries, difficulty, and timestamps.

![Pause menu Save & Load screen with rolling autosaves, manual slots, and party portrait summaries](/shadow-kingdom-3d-save-load.png)

## Iterating Through Playtesting

Getting a working baseline from one prompt does not mean shipping the first draft untouched. Instead, it compresses the distance between having an idea and testing it with a controller in hand. Over the next three days, as new features went into the game, that initial pause-menu implementation went through three focused follow-up passes:

- **Adding a Dedicated Voice Channel:** Once spoken dialogue lines (and an optional Japanese voice-over track) were added to the visual novel encounters, dialogue needed independent mix control against combat effects and music. A follow-up pass added a `Voice` bus sending to `Master`, moved the voice-over player off `Master` onto `Voice`, exposed a fourth `Voice Volume` slider, and persisted it alongside the existing channels.
- **Refactoring Into a Categorized Settings Modal:** As additional preferences accumulated—graphics quality presets, live three-tier text and UI scaling (`Small`, `Medium`, `Large`), combat difficulty, camera distance, screen shake, controller rumble, and input customization—a flat list inside the pause menu became too crowded. Settings were extracted into a dedicated `SettingsUI` modal reachable from both the Title Screen and Pause Menu and organized into four tabs: **Audio**, **Display & UI**, **Gameplay**, and **Controls**.
- **Offloading Autosave Disk I/O:** During 144Hz playtesting, synchronous JSON serialization and file writes at zone transitions produced brief frame hitches. Moving autosave writes onto a mutex-guarded background worker thread—paired with 3D physics interpolation—eliminated the stutter on high-refresh-rate displays while keeping atomic rolling saves intact.

![Categorized Settings modal open to the Audio tab with Master, Music, SFX, and Voice sliders](/shadow-kingdom-3d-settings-audio.png)

## The Day-to-Day Workflow Behind Fast Iteration

In my [previous post](/blog/2026-12-01-shadow-kingdom-3d-godot-rebuild), I mentioned writing up the day-to-day workflow behind `shadow-kingdom-3d` (which has since grown to roughly 85,600 lines of GDScript across 520 commits). When implementation speed increases by an order of magnitude, the bottleneck moves from typing code to scoping behavior cleanly, isolating concurrent changes, and verifying that nothing regressed.

Four practices keep that loop reliable day to day:

- **Upfront Trade-Off Scoping Before Code:** Before dispatching Gemini 4 Neon on features with real UX edge cases, I have it inspect the codebase and lay out concrete options to decide between first. When adding the **Controls** tab to Settings, for instance, we weighed curated gamepad presets only, full button remapping across both controller and keyboard, or a hybrid model—settling on curated gamepad layouts (plus PlayStation/Xbox glyph switching) paired with full keyboard and mouse remapping with conflict swapping, avoiding analog-axis and menu-navigation traps on controller while giving PC players standard key rebinding.
- **Isolated Git Worktrees:** Feature work never happens directly on the main checkout. Every change runs on a dedicated branch inside its own `git worktree`, leaving `master` clean and playable so I can keep playtesting with a controller while one or more features are being built and verified in parallel directories.
- **Deterministic Headless Smoke Tests:** Clicking through every menu and campaign interaction manually does not scale when UI modals, audio buses, save schemas, and 11 companion kits are changing daily. Every feature ships with automated headless verification executed via `./run.sh --headless -- --smoke-test`. The repository currently runs 55 headless smoke-test suites—including dedicated `settings_and_controls` and `title_and_settings` suites that programmatically step sliders, assert `AudioServer` bus decibel and mute states, test key-remapping conflict swaps, reload `ConfigFile` preferences, and round-trip save files without opening a window.
- **Scripted CLI Screenshot Harnesses:** Headless tests catch logic regressions, not cramped spacing or clipped labels. Built-in CLI flags (`--screenshot` paired with modes such as `--settings-shot`, `--settings-controls-shot`, and `--ui-save-shot`) boot the engine straight into a deterministic state—spawning companions, equipping gear, populating save slots, or opening a specific Settings tab—and save a PNG for visual inspection across UI scale tiers before merging.

## What Changed in 18 Months

None of the underlying engineering inside an options menu or save system went away between last summer and today. Decibel conversion curves, audio bus limiters, focus neighbors, atomic file swaps, and background I/O threads all still exist in the codebase and still have to be right.

What changed in 18 months is that standard engine subsystems no longer require watching tutorials and assembling every state variable and widget callback by hand. With Gemini 4 Neon handling that implementation directly inside an established architecture, solo development time shifts almost entirely to playtesting the game, making explicit design decisions, and maintaining the automated test and screenshot harnesses that keep a large codebase cohesive at speed.
