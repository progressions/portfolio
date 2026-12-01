import { Container, Typography, Box, Button, Avatar, Chip } from '@mui/material';
import {
  GitHub,
  LinkedIn,
  Email,
  Person,
  Build,
  Code,
  ContactMail,
  Work,
  AccountTree,
  Article,
  Info,
  Article as BlogIcon,
  ArrowForward,
} from '@mui/icons-material';
import Image from 'next/image';
import Link from 'next/link';
import { getAllBlogPosts } from '@/lib/blog';
import Module from './components/Module';

export default function Home() {
  const recentPosts = getAllBlogPosts().slice(0, 4);

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <Avatar
          src="/IsaacPriestley.jpg"
          alt="Isaac Priestley"
          sx={{ width: 120, height: 120, mx: 'auto', mb: 3 }}
        />
        <Typography variant="h2" component="h1" gutterBottom>
          Isaac Priestley
        </Typography>
        <Typography variant="h5" component="h2" color="text.secondary" gutterBottom>
          Software Engineer
        </Typography>
        <Typography variant="body1" sx={{ maxWidth: 640, mx: 'auto', mb: 4 }}>
          Senior software engineer building scalable web applications, Elixir and TypeScript
          systems, Linux desktop media tools, and 3D games in Godot 4.
        </Typography>

        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Button
            variant="outlined"
            startIcon={<GitHub />}
            href="https://github.com/progressions"
            target="_blank"
          >
            GitHub
          </Button>
          <Button
            variant="outlined"
            startIcon={<LinkedIn />}
            href="https://www.linkedin.com/in/isaac-priestley-coding/"
            target="_blank"
          >
            LinkedIn
          </Button>
          <Button
            variant="outlined"
            startIcon={<Email />}
            href="mailto:progressions@gmail.com"
          >
            Contact
          </Button>
          <Button
            component={Link}
            variant="outlined"
            startIcon={<BlogIcon />}
            href="/blog"
          >
            Blog
          </Button>
          <Button
            variant="contained"
            href="/IsaacPriestleyResumeRailsSep2025.pdf"
            target="_blank"
            download
          >
            Resume
          </Button>
        </Box>
      </Box>

      <Box sx={{ display: 'grid', gap: 4, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
        <Module>
          <Typography variant="h6" component="h3" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Person sx={{ color: '#4CAF50' }} />
            About Me
          </Typography>
          <Typography variant="body2">
            Senior Software Engineer with 10+ years of experience building scalable web applications
            using Ruby on Rails, Elixir/Phoenix, and TypeScript. Skilled in APIs, system integration,
            and front-end frameworks, delivering solutions for e-commerce, education, and home-service
            platforms. Outside of work, I build tabletop RPG tools, Linux desktop utilities, and
            Shadow Kingdom 3D in Godot 4.
          </Typography>
        </Module>

        <Module>
          <Typography variant="h6" component="h3" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Build sx={{ color: '#FF9800' }} />
            Skills
          </Typography>
          <Typography variant="body2">
            <strong>Languages:</strong> Elixir, Ruby, TypeScript, JavaScript, GDScript, Python, SQL<br />
            <strong>Frameworks &amp; Engines:</strong> Phoenix, Ruby on Rails, Next.js, React, Godot 4, GTK / libadwaita<br />
            <strong>Tools:</strong> PostgreSQL, SQLite, Docker, Fly.io, ElasticSearch, Git, Arch Linux<br />
            <strong>AI &amp; Media:</strong> LLM-assisted workflows, ComfyUI, 3D mesh/rig pipelines, Qwen3-TTS, GStreamer, FFmpeg<br />
            <strong>Methodologies:</strong> Agile, TDD, CI/CD, RESTful API design
          </Typography>
        </Module>

        <Module>
          <Typography variant="h6" component="h3" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Code sx={{ color: '#E91E63' }} />
            Recent Projects
          </Typography>
          <Typography variant="body2">
            <strong>Shadow Kingdom 3D:</strong><br />
            Godot 4 3D action RPG with 5 campaign levels, Temple Hub, 14 companion expeditions, and 38 rigged chibi models.<br /><br />

            <strong>Chi War RPG Management System:</strong><br />
            • <a href="https://github.com/progressions/shot-elixir" target="_blank" rel="noopener noreferrer" style={{ color: '#90caf9' }}>Backend (shot-elixir)</a> - Elixir/Phoenix API server<br />
            • <a href="https://github.com/progressions/shot-client-next" target="_blank" rel="noopener noreferrer" style={{ color: '#90caf9' }}>Frontend (shot-client-next)</a> - Next.js TypeScript client<br /><br />

            <strong>Linux Desktop Tools:</strong><br />
            • <a href="https://github.com/progressions/eagle-browse" target="_blank" rel="noopener noreferrer" style={{ color: '#90caf9' }}>eagle-browse</a> &amp; <a href="https://github.com/progressions/clip-editor" target="_blank" rel="noopener noreferrer" style={{ color: '#90caf9' }}>clip-editor</a> (GTK / libadwaita)
          </Typography>
        </Module>

        <Module>
          <Typography variant="h6" component="h3" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <ContactMail sx={{ color: '#9C27B0' }} />
            Get In Touch
          </Typography>
          <Typography variant="body2">
            I&apos;m always interested in new opportunities and collaborations.
            Feel free to reach out if you&apos;d like to connect!
          </Typography>
        </Module>
      </Box>

      {/* Latest Blog Posts */}
      <Box sx={{ mt: 6 }}>
        <Typography variant="h4" component="h2" gutterBottom sx={{ textAlign: 'center', mb: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
          <BlogIcon sx={{ color: '#90caf9' }} />
          Latest Blog Posts
        </Typography>

        <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
          {recentPosts.map((post) => (
            <Module key={post.slug} sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.75 }}>
                  {new Date(post.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </Typography>
                <Link href={`/blog/${post.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                  <Typography
                    variant="h6"
                    component="h3"
                    gutterBottom
                    color="primary"
                    sx={{ '&:hover': { textDecoration: 'underline' } }}
                  >
                    {post.title}
                  </Typography>
                </Link>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  {post.excerpt}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 0.75, flexWrap: 'wrap' }}>
                {post.tags.slice(0, 4).map((tag) => (
                  <Chip key={tag} label={tag} size="small" variant="outlined" color="primary" />
                ))}
              </Box>
            </Module>
          ))}
        </Box>

        <Box sx={{ textAlign: 'center', mt: 3 }}>
          <Button
            component={Link}
            href="/blog"
            variant="outlined"
            endIcon={<ArrowForward />}
          >
            View All Posts
          </Button>
        </Box>
      </Box>

      <Box sx={{ mt: 6 }}>
        <Typography variant="h4" component="h2" gutterBottom sx={{ textAlign: 'center', mb: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
          <Work sx={{ color: '#2196F3' }} />
          Recent Experience
        </Typography>

        <Box sx={{ display: 'grid', gap: 4, gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr 1fr' } }}>
          <Module>
            <Typography variant="h6" component="h3" gutterBottom color="primary">
              Hatch
            </Typography>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Software Engineer | Oct 2025 - Present
            </Typography>
            <Typography variant="body2">
              • Building integrations on the Data Bridge team for AI CSR platform serving 2,000+ home service businesses<br />
              • Maintaining native ServiceTitan integration (Elixir) with bidirectional sync and real-time event streaming<br />
              • Developing Prismatic-powered integration marketplace, reducing onboarding time by 10 days
            </Typography>
            <Box sx={{ mt: 2 }}>
              <Button
                component={Link}
                variant="outlined"
                size="small"
                startIcon={<Article />}
                href="/blog/2025-10-05-joining-hatch-data-bridge-team"
              >
                Read More
              </Button>
            </Box>
          </Module>

          <Module>
            <Typography variant="h6" component="h3" gutterBottom color="primary">
              Babylist, Inc
            </Typography>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Senior Software Engineer | Apr 2023 - Nov 2024
            </Typography>
            <Typography variant="body2">
              • Built RESTful APIs for 1M+ user e-commerce platform, improving response time by 30%<br />
              • Integrated payment and shipping APIs, reducing checkout errors by 15%<br />
              • Automated 20 hours of weekly manual processes with internal tools
            </Typography>
            <Box sx={{ mt: 2 }}>
              <Button
                component={Link}
                variant="outlined"
                size="small"
                startIcon={<Info />}
                href="/babylist-survey-system"
              >
                Survey System Details
              </Button>
            </Box>
          </Module>

          <Module>
            <Typography variant="h6" component="h3" gutterBottom color="primary">
              Teachable, Inc
            </Typography>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Senior Software Engineer | Mar 2018 - May 2022
            </Typography>
            <Typography variant="body2">
              • Architected course creation systems for 10,000+ instructors, increasing efficiency by 40%<br />
              • Built React-based staff app, cutting content moderation time by 35%<br />
              • Enhanced course search with ElasticSearch, improving accuracy by 20%
            </Typography>
            <Box sx={{ mt: 2 }}>
              <Button
                component={Link}
                variant="outlined"
                size="small"
                startIcon={<Info />}
                href="/teachable-bug-triage"
              >
                Bug Triage System Details
              </Button>
            </Box>
          </Module>
        </Box>
      </Box>

      <Box sx={{ mt: 6 }}>
        <Typography variant="h4" component="h2" gutterBottom sx={{ textAlign: 'center', mb: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
          <AccountTree sx={{ color: '#00BCD4' }} />
          Personal Projects
        </Typography>

        {/* Shadow Kingdom 3D */}
        <Module sx={{ p: 4, position: 'relative' }}>
          <Box
            sx={{
              float: { xs: 'none', sm: 'left' },
              mr: { xs: 0, sm: 3 },
              mb: 2,
              '& img': { display: 'block' },
            }}
          >
            <Image
              src="/shadow-kingdom-3d-gameplay.png"
              alt="Shadow Kingdom 3D"
              width={220}
              height={138}
              style={{ borderRadius: '12px', boxShadow: '0 4px 8px rgba(0,0,0,0.3)', objectFit: 'cover' }}
            />
          </Box>

          <Typography variant="h5" component="h3" gutterBottom color="primary">
            Shadow Kingdom 3D - Godot 4 Action RPG
          </Typography>

          <Typography variant="body1" gutterBottom sx={{ mb: 4 }}>
            A 3D tabletop-diorama action RPG built in Godot 4 (~44.8k lines of GDScript), evolving
            the Shadow Kingdom setting from its 2025 text-adventure roots into a full 3D campaign.
          </Typography>

          <Box sx={{ clear: 'both', display: 'grid', gap: 4, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
            <Box>
              <Typography variant="h6" gutterBottom sx={{ mb: 2 }}>
                Key Features
              </Typography>
              <Typography variant="body2">
                • <strong>Campaign &amp; Hub:</strong> Five campaign levels, Level 6 Cleansed Temple Hub, and 14 playable 3-zone companion expeditions (42 zones)<br />
                • <strong>3D Character Pipeline:</strong> 38 rigged chibi .glb models via ComfyUI A-poses, Sorceress mesh/rigging, local decimation, and Blender armor fitting<br />
                • <strong>Party &amp; Combat:</strong> 11 companions with auras/affinity, melee combos, quick-bow aiming, shield-block, 19 conditions, and 5-surface terrain physics<br />
                • <strong>Narrative &amp; Audio:</strong> Native YarnRunner (89 scripts, 35 looping OGV portraits, 362 voiced lines) and threaded generative adaptive music
              </Typography>
            </Box>

            <Box>
              <Typography variant="h6" gutterBottom sx={{ mb: 2 }}>
                Tech Stack
              </Typography>
              <Typography variant="body2" sx={{ mb: 3 }}>
                <strong>Engine:</strong> Godot 4 + GDScript<br />
                <strong>3D &amp; Audio Pipeline:</strong> ComfyUI, Sorceress, Blender, Qwen3-TTS<br />
                <strong>Dialogue &amp; Persistence:</strong> Native YarnRunner + JSON Save/Load<br />
                <strong>Input:</strong> PS5 DualSense glyphs &amp; haptics + Keyboard/Mouse
              </Typography>

              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                <Button
                  component={Link}
                  variant="contained"
                  size="small"
                  startIcon={<Info />}
                  href="/shadow-kingdom"
                >
                  Project Details
                </Button>
                <Button
                  component={Link}
                  variant="outlined"
                  size="small"
                  startIcon={<Article />}
                  href="/blog/2026-12-01-shadow-kingdom-3d-godot-rebuild"
                >
                  4-Day Rebuild Post
                </Button>
                <Button
                  variant="outlined"
                  size="small"
                  startIcon={<GitHub />}
                  href="https://github.com/progressions/shadow_kingdom"
                  target="_blank"
                >
                  2025 Text Repo
                </Button>
              </Box>
            </Box>
          </Box>
        </Module>

        {/* Chi War */}
        <Module sx={{ p: 4, position: 'relative', mt: 4 }}>
          <Box
            sx={{
              float: 'left',
              mr: 3,
              mb: 2,
              '& img': { display: 'block' },
            }}
          >
            <Image
              src="/fs2_gen_07.png"
              alt="Feng Shui 2"
              width={150}
              height={225}
              style={{ borderRadius: '12px', boxShadow: '0 4px 8px rgba(0,0,0,0.3)', objectFit: 'cover' }}
            />
          </Box>

          <Typography variant="h5" component="h3" gutterBottom color="primary">
            Chi War - Feng Shui 2 RPG Management System
          </Typography>

          <Typography variant="body1" gutterBottom sx={{ mb: 4 }}>
            A full-stack real-time web application and CLI for managing Feng Shui 2 RPG sessions
            remotely with live game state synchronization.
          </Typography>

          <Box sx={{ display: 'grid', gap: 4, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
            <Box>
              <Typography variant="h6" gutterBottom sx={{ mb: 2 }}>
                Key Features
              </Typography>
              <Typography variant="body2">
                • <strong>Real-time synchronization:</strong> WebSocket broadcasts keep character stats, notifications, and fight state live across clients<br />
                • <strong>Notion sync &amp; GM-only content:</strong> Bidirectional Notion synchronization with role-based GM visibility and entity backlinks<br />
                • <strong>CLI combat management:</strong> TypeScript CLI with fuzzy combatant matching for running full encounters from the terminal<br />
                • <strong>Shot counter &amp; hotkeys:</strong> Feng Shui 2 action sequence tracking plus vim-style two-key keyboard navigation
              </Typography>
            </Box>

            <Box>
              <Typography variant="h6" gutterBottom sx={{ mb: 2 }}>
                Tech Stack
              </Typography>
              <Typography variant="body2" sx={{ mb: 3 }}>
                <strong>Backend:</strong> Elixir/Phoenix + WebSockets + PostgreSQL<br />
                <strong>Frontend:</strong> Next.js + TypeScript + Material UI<br />
                <strong>CLI:</strong> TypeScript (`chi-war-cli`)<br />
                <strong>Integrations:</strong> Notion API + AI content generation
              </Typography>

              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                <Button
                  variant="outlined"
                  size="small"
                  startIcon={<GitHub />}
                  href="https://github.com/progressions/shot-elixir"
                  target="_blank"
                >
                  Backend Code
                </Button>
                <Button
                  variant="outlined"
                  size="small"
                  startIcon={<GitHub />}
                  href="https://github.com/progressions/shot-client-next"
                  target="_blank"
                >
                  Frontend Code
                </Button>
                <Button
                  component={Link}
                  variant="contained"
                  size="small"
                  startIcon={<Info />}
                  href="/chi-war"
                >
                  Project Details
                </Button>
                <Button
                  component={Link}
                  variant="outlined"
                  size="small"
                  startIcon={<Article />}
                  href="/rpg-management-system"
                >
                  Technical Article
                </Button>
              </Box>
            </Box>
          </Box>
        </Module>

        {/* Eagle Browse & Clip Editor */}
        <Box sx={{ display: 'grid', gap: 4, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, mt: 4 }}>
          <Module sx={{ p: 4, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <Box>
              <Typography variant="h5" component="h3" gutterBottom color="primary">
                Eagle Browse
              </Typography>
              <Typography variant="body2" sx={{ mb: 2 }}>
                Keyboard-first GTK/libadwaita desktop browser for Eagle.cool libraries on Linux,
                distributed as an Arch package. Evaluates nested smart folder rules from metadata,
                supports fast tag/name search and filing, copies absolute paths for upload dialogs,
                and includes `eagle-api` and `eagle-inbox-watch` systemd units.
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 3 }}>
                <Chip label="Python" size="small" variant="outlined" color="primary" />
                <Chip label="GTK / libadwaita" size="small" variant="outlined" color="primary" />
                <Chip label="Arch Linux" size="small" variant="outlined" color="primary" />
              </Box>
            </Box>
            <Box>
              <Button
                variant="outlined"
                size="small"
                startIcon={<GitHub />}
                href="https://github.com/progressions/eagle-browse"
                target="_blank"
              >
                View on GitHub
              </Button>
            </Box>
          </Module>

          <Module sx={{ p: 4, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <Box>
              <Typography variant="h5" component="h3" gutterBottom color="primary">
                Clip Editor
              </Typography>
              <Typography variant="body2" sx={{ mb: 2 }}>
                Focused local video clip editor for Linux packaged for Arch. Opens video clips,
                mixes two audio layers, cover-crops to social aspect ratios, and exports a clean
                H.264/AAC MP4 using GStreamer and FFmpeg without full-NLE overhead.
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 3 }}>
                <Chip label="Python" size="small" variant="outlined" color="primary" />
                <Chip label="GTK / libadwaita" size="small" variant="outlined" color="primary" />
                <Chip label="GStreamer / FFmpeg" size="small" variant="outlined" color="primary" />
              </Box>
            </Box>
            <Box>
              <Button
                variant="outlined"
                size="small"
                startIcon={<GitHub />}
                href="https://github.com/progressions/clip-editor"
                target="_blank"
              >
                View on GitHub
              </Button>
            </Box>
          </Module>
        </Box>
      </Box>
    </Container>
  );
}
