---
title: "Shadow Kingdom 3D: Rebuilding the Game in Godot 4 in Four Days"
date: "2026-12-01T12:00:00"
excerpt: "After months of prep work and hitting a wall with 2D pixel art, I pivoted Shadow Kingdom to 3D in Godot 4. Using Gemini 4 Neon and a hybrid 3D asset pipeline, the project reached 44,800 lines of GDScript across 250 commits in four days."
tags: ["shadow-kingdom", "godot", "game-development", "3d", "ai"]
---

# Shadow Kingdom 3D: Rebuilding the Game in Godot 4 in Four Days

*December 1, 2026*

It has been a while since my last post here. Over the past four days (November 27 to December 1, 2026), I rebuilt Shadow Kingdom as a 3D action RPG in Godot 4. The repository is currently at 250 commits and roughly 44,800 lines of GDScript, covering a five-level campaign, a hub area, 14 companion expeditions, 38 rigged 3D character models, a visual novel dialogue system, and a generative adaptive music engine.

This post is a factual overview of how the project got here, why moving to 3D unblocked development, and what is currently implemented.

## From Text Adventure and 2D Pixel Art to 3D

Shadow Kingdom has gone through three distinct versions:

1. **2025 — Text Adventure:** A Node.js and TypeScript text adventure using AI-driven region-based world generation.
2. **Last year — Prep Work and 2D GameMaker:** Months of worldbuilding, character sheets, dialogue rules, companion kit designs, and a 2D implementation in GameMaker (*Shadow Work*).
3. **November 27, 2026 — Godot 4 3D Pivot:** A top-down 3D tabletop-diorama rebuild in Godot 4 (`shadow-kingdom-3d`).

The main bottleneck on the 2D version was pixel art. Producing directional sprite sheets, walk cycles, attack frames, and consistent silhouettes for dozens of characters by hand was too time-consuming. Generating usable 2D pixel art with AI proved nearly impossible to keep consistent across poses and animations.

Switching to 3D removed that bottleneck. A single rigged 3D mesh can be viewed from any angle, animated with shared skeletal clips, lit dynamically, and outfitted with bone-attached equipment. In practice, 3D has been much easier to produce and iterate on than 2D sprites.

## The 3D Character and Equipment Pipeline

To avoid blocking gameplay on art, the initial proof of concept used parametric wooden-peg figures (`PegFigure3D`) modeled after tabletop pawns. Gameplay entities (`player.gd`, `companion.gd`, `enemy.gd`) were kept decoupled from their visual rigs, with stats and model paths defined in a single configuration file (`actor_config.gd`).

![Day 1 Greenwood proof of concept with PegFigure3D wooden-peg figures](/shadow-kingdom-3d-day1-pegs.png)

Once the core movement, combat, and companion loop worked, I locked in a hybrid pipeline for replacing peg figures with rigged chibi 3D models (~2.6-head proportions so silhouettes stay readable from a high-angle ¾ camera):

1. **2D A-Pose Reference (Local ComfyUI):** Generate a clean open A-pose chibi reference using Qwen Image 2.1, anchored to each character's existing canonical reference sheet.
2. **3D Mesh Generation (Sorceress):** Convert the 2D A-pose into a textured 3D mesh with `hunyuan3d-3.1`.
3. **Local Optimization:** Decimate the mesh locally from ~1.5M triangles down to ~30k triangles and resize embedded PBR textures to 1024×1024 (~5–7 MB per `.glb`).
4. **Auto-Rigging:** Upload the decimated mesh for auto-rigging onto a 24-bone Mixamo skeleton, paired with lightweight armature-only walk and run clips (~80 KB each).

Because the visual layer is decoupled, swapping any character from a peg figure to a rigged `.glb` requires changing a single `model_path` entry. The game currently has 38 rigged 3D character models across the player, 11 companions, bosses, guardians, and enemy archetypes.

Armor and shields use the same mesh generation and decimation steps without rigging, then get bone-fitted onto the player skeleton in Blender. The player rig includes `helmet_tuck`, `torso_tuck`, and `legs_tuck` blend shapes so hair and base clothing do not clip through equipped armor.

![Current Greenwood Clearing gameplay with 3D chibi cast, hammered-brass HUD, and party medallions](/shadow-kingdom-3d-gameplay.png)

## Campaign and Gameplay Scope

Over four days of development, the project expanded from a single Greenwood clearing into the full campaign structure:

- **Five Main Campaign Levels:** The Greenwood, The Amberlands, Graywater Fens, Bellstone, and the Concentric Temple of Aurelion.
- **Level 6 Cleansed Temple Hub:** A home base featuring Queen Rose, Ell (sanctuary healing and affliction cleansing), an interactive War Table, an Armory Rack, progressive fortification props across four tiers, and four cloister artisans with evolving workshops.
- **14 Hub Expeditions (42 Zones):** Talking to any of the 11 companions in the Temple Hub stages a 3-zone expedition (approach, guardian/key gate, and 2-phase boss). Eleven flagship companion adventures and three artisan rescue expeditions are built and playable.

![Cleansed Temple Hub with Queen Rose, Ell, War Table, Armory Rack, and cloister artisans](/shadow-kingdom-3d-temple-hub.png)

The core gameplay systems currently in place include:

- **11 Playable Companions:** Party formation of up to three active companions, stacked passive auras with global caps, combat triggers (shields, wind deflection, rear dust puffs, chain-bounce dashes, multishot), and per-companion affinity tracking (`1.0–10.0`).
- **Action-RPG Combat:** Light and heavy melee combos with rhythm timing, invulnerable dash and dash-strike, hold-R2 quick-bow aiming with a parabolic arrow arc reticle, L2 crouch shield-blocking, critical hits, and a 3-tier knockback system.
- **Conditions and Scaling:** 19 status conditions (Burning, Blessed, Cursed, Frozen, Blind, Sundered, and others) with HUD pills and 3D visual cues, plus centralized enemy power scaling and A* grid pathfinding.
- **Terrain Movement Physics:** Five distinct surface types with feathered 3D ground geometry — Water (wading drag, ignored on bridges or with Tin's Water Affinity), Lava (heavy drag and burning damage, negated by Twil's Cinderwalk), Ice (low-friction momentum slide), Deep Sand (reduced movement speed), and Quicksand (progressive sink and inward pull until dashing free).
- **Controls and Persistence:** Full PS5 DualSense support (native PlayStation button glyphs and haptics) alongside keyboard/mouse, per-region loot tables, a live 3D paper-doll inventory screen, minimap fog of war, and multi-slot JSON Save/Load.

## Visual Novel Dialogue, Portraits, and Audio

Narrative scenes use a native `YarnRunner` implementation in GDScript rather than an external plugin, reading 89 `.yarn` dialogue scripts across the main story, companion affinity branches, and Hub expeditions.

When encountering an unrecruited companion, guardian, or boss for the first time, the camera performs a smooth zoom onto the 3D character before opening the controller-navigable VN overlay. The dialogue UI pairs typewriter text and affinity heart meters with 35 looping `.ogv` animated video portraits. Main-story encounters across Levels 1–6 currently include 362 voiced lines generated via Qwen3-TTS through my local PromptForge tooling.

![Visual Novel dialogue overlay with Canopy portrait, affinity hearts, and controller-navigable choices](/shadow-kingdom-3d-vn.png)

For audio, the game uses a custom generative adaptive music engine isolated onto a dedicated background thread via Godot's `AudioStreamGenerator`. It handles distinct musical suites for all five campaign levels, boss themes, a dynamic heavy-combat stem layer, regional affliction layers, and a proximity-based musical garden in the Temple Hub. Sound effects are backed by 104 WAV assets.

## Working with Gemini 4 Neon

The speed of the past four days came down to two things: having months of written design material already finished, and using Gemini 4 Neon to implement it.

Because the lore, character bios, companion aura kits, level layouts, and tone guidelines were already documented from last year's prep work, Gemini 4 Neon was able to read those specs and translate them directly into working Godot 4 systems with minimal back-and-forth. Instead of spending sessions explaining what a zone or companion was supposed to do, I could point it at an existing spec and get a functional, data-driven implementation wired into the game.

There is more to cover on the day-to-day workflow and tooling setup, which I plan to write up in a separate post.

## What's Next

The project is still in alpha and under active development. The remaining milestones on the roadmap include:

- **Boss Identity and Counter-Synergy Passes:** Mechanical and visual polish for Luula (Level 3), Vanificia (Level 4), Vorthak (Level 5), and the final antagonist Urathar.
- **Urathar Character Bible:** Full narrative and visual specification for the main antagonist, plus foreshadowing across Levels 1–6.
- **Sculpted 3D Weapons:** Generating `.glb` weapon models for the canonical arsenal (swords, spears, axes, bows, crossbows) anchored in `RightHand`.
- **Polish and Tuning:** Map-edge borders across biomes, remaining artisan 3D models, and balance tuning across the 14 Hub expeditions.
