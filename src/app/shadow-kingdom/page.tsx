import { Container, Typography, Box, Button, Chip } from '@mui/material';
import { ArrowBack, GitHub, Article, Code, Build, SportsEsports } from '@mui/icons-material';
import Image from 'next/image';
import Link from 'next/link';
import Module from '../components/Module';

export default function ShadowKingdomPage() {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 3 }}>
        <Link href="/" style={{ textDecoration: 'none' }}>
          <Button startIcon={<ArrowBack />} variant="outlined" sx={{ mb: 2 }}>
            Back to Home
          </Button>
        </Link>
      </Box>

      <Typography variant="h2" component="h1" gutterBottom sx={{ mb: 2, textAlign: 'center' }}>
        Shadow Kingdom 3D
      </Typography>

      <Typography
        variant="h5"
        component="h2"
        gutterBottom
        sx={{ mb: 6, textAlign: 'center', color: 'text.secondary', fontWeight: 300 }}
      >
        A 3D tabletop-diorama action RPG built in Godot 4
      </Typography>

      <Module sx={{ p: 4, mb: 4 }}>
        <Typography variant="h4" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
          <SportsEsports color="primary" />
          Project Overview
        </Typography>

        <Typography variant="body1" paragraph>
          Shadow Kingdom 3D is a Godot 4 action RPG (~44,800 lines of GDScript) built over four days
          starting November 27, 2026, translating months of prior worldbuilding, character sheets,
          and level specs into a playable 3D tabletop-diorama game.
        </Typography>

        <Typography variant="body1" paragraph>
          The project includes a five-level campaign (Greenwood, Amberlands, Graywater Fens,
          Bellstone, and the Concentric Temple of Aurelion), a Level 6 Cleansed Temple Hub, and
          14 playable 3-zone companion and artisan expeditions (42 zones total).
        </Typography>

        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 4 }}>
          <Button
            component={Link}
            variant="contained"
            startIcon={<Article />}
            href="/blog/2026-12-01-shadow-kingdom-3d-godot-rebuild"
          >
            Read the 4-Day Rebuild Post
          </Button>
          <Button
            variant="outlined"
            startIcon={<GitHub />}
            href="https://github.com/progressions/shadow_kingdom"
            target="_blank"
          >
            2025 Text Adventure Repo
          </Button>
        </Box>

        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 4 }}>
          <Chip label="Godot 4" color="primary" variant="outlined" />
          <Chip label="GDScript" color="primary" variant="outlined" />
          <Chip label="3D Action RPG" color="primary" variant="outlined" />
          <Chip label="Yarn Dialogue" color="primary" variant="outlined" />
          <Chip label="ComfyUI + Sorceress" color="primary" variant="outlined" />
          <Chip label="Blender" color="primary" variant="outlined" />
          <Chip label="Generative Adaptive Music" color="primary" variant="outlined" />
          <Chip label="PS5 DualSense" color="primary" variant="outlined" />
        </Box>

        <Box
          sx={{
            position: 'relative',
            width: '100%',
            aspectRatio: '16 / 10',
            borderRadius: 2,
            overflow: 'hidden',
          }}
        >
          <Image
            src="/shadow-kingdom-3d-gameplay.png"
            alt="Shadow Kingdom 3D gameplay"
            fill
            style={{ objectFit: 'cover' }}
          />
        </Box>
      </Module>

      <Module sx={{ p: 4, mb: 4 }}>
        <Typography variant="h4" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
          <Code color="primary" />
          Key Systems
        </Typography>

        <Box sx={{ display: 'grid', gap: 4, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
          <Box>
            <Typography variant="h6" gutterBottom color="primary">
              11 Playable Companions &amp; Party Synergies
            </Typography>
            <Typography variant="body2" paragraph>
              Three-companion party formation with stacked passive auras, combat triggers (shields,
              wind deflection, dust veils, chain-bounce dashes, multishot), and per-companion
              affinity tracking from 1.0 to 10.0.
            </Typography>

            <Typography variant="h6" gutterBottom color="primary">
              Action-RPG Combat &amp; 5-Surface Terrain Physics
            </Typography>
            <Typography variant="body2" paragraph>
              Light/heavy melee combos, invulnerable dash and dash-strike, hold-R2 quick-bow with a
              parabolic arc reticle, L2 crouch shield-block, 19 status conditions, and five terrain
              surfaces (Water, Lava, Ice, Deep Sand, and Quicksand).
            </Typography>
          </Box>

          <Box>
            <Typography variant="h6" gutterBottom color="primary">
              Native Yarn VN &amp; Voiced Encounters
            </Typography>
            <Typography variant="body2" paragraph>
              A native GDScript YarnRunner drives 89 Yarn scripts with controller-navigable choices,
              first-sight chibi camera zooms, 35 looping OGV animated portraits, and 362 Qwen3-TTS
              voiced lines across Levels 1–6.
            </Typography>

            <Typography variant="h6" gutterBottom color="primary">
              Threaded Generative Adaptive Music
            </Typography>
            <Typography variant="body2" paragraph>
              Custom generative music engine isolated on a background thread via AudioStreamGenerator,
              handling suites for all five levels, boss themes, heavy combat stems, regional
              affliction layers, and a proximity-based Temple Hub musical garden.
            </Typography>
          </Box>
        </Box>
      </Module>

      <Module sx={{ p: 4, mb: 4 }}>
        <Typography variant="h4" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
          <Build color="primary" />
          Decoupled 3D Pipeline
        </Typography>

        <Typography variant="body1" paragraph>
          Gameplay entities are decoupled from visual rigs via <code>actor_config.gd</code>. The
          project started with parametric wooden-peg figures (<code>PegFigure3D</code>) on Day 1 and
          swapped in 38 rigged chibi <code>.glb</code> models generated via local ComfyUI A-poses,
          Sorceress mesh/auto-rigging, local decimation (~30k tris, 1024px PBR), and Blender
          bone-fitted armor with tuck blend shapes.
        </Typography>

        <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
          <Box>
            <Box
              sx={{
                position: 'relative',
                width: '100%',
                aspectRatio: '16 / 10',
                borderRadius: 2,
                overflow: 'hidden',
                mb: 1,
              }}
            >
              <Image
                src="/shadow-kingdom-3d-day1-pegs.png"
                alt="Day 1 Greenwood PegFigure3D prototype"
                fill
                style={{ objectFit: 'cover' }}
              />
            </Box>
            <Typography variant="caption" color="text.secondary">
              Day 1 proof of concept with parametric PegFigure3D figures.
            </Typography>
          </Box>

          <Box>
            <Box
              sx={{
                position: 'relative',
                width: '100%',
                aspectRatio: '16 / 10',
                borderRadius: 2,
                overflow: 'hidden',
                mb: 1,
              }}
            >
              <Image
                src="/shadow-kingdom-3d-temple-hub.png"
                alt="Cleansed Temple Hub"
                fill
                style={{ objectFit: 'cover' }}
              />
            </Box>
            <Typography variant="caption" color="text.secondary">
              Cleansed Temple Hub — rigged 3D characters alongside peg-figure cloister artisans.
            </Typography>
          </Box>
        </Box>
      </Module>

      <Module sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom>
          Earlier Iteration (2025)
        </Typography>
        <Typography variant="body1" paragraph>
          Shadow Kingdom originally began in 2025 as an open-source Node.js, TypeScript, and SQLite
          text adventure with AI-driven region-based world generation, followed by a 2D GameMaker
          prototype before moving to Godot 4 in 3D.
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <Button
            variant="outlined"
            startIcon={<GitHub />}
            href="https://github.com/progressions/shadow_kingdom"
            target="_blank"
          >
            2025 Source Code
          </Button>
          <Button
            component={Link}
            variant="outlined"
            startIcon={<Article />}
            href="/blog/2025-08-24-region-based-world-generation-system"
          >
            Region Generation Post
          </Button>
        </Box>
      </Module>
    </Container>
  );
}
