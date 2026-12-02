import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, Lock } from "lucide-react";
import proactivlyPlatformImg from "@assets/projects/proactivly-platform.jpg";
import proactivlyVoiceImg from "@assets/projects/proactivly-voice-agent.jpg";
import mindshareConnectImg from "@assets/projects/mindshare-connect.jpg";
import voiceFormFillerImg from "@assets/projects/voice-form-filler.jpg";
import fursightImg from "@assets/stock_images/e-commerce_online_sh_2188a8e9.jpg";
import arFurnitureImg from "@assets/stock_images/augmented_reality_ar_ba8edd51.jpg";
import naviGoImg from "@assets/stock_images/indoor_navigation_gp_b2c41418.jpg";
import collaborativeNotesImg from "@assets/stock_images/collaboration_teamwo_62b6b743.jpg";
import vrTrainingImg from "@assets/stock_images/virtual_reality_vr_h_b02ada41.jpg";
import overrunGameImg from "@assets/stock_images/mobile_game_smartpho_fe1880b6.jpg";
import arBusinessCardImg from "@assets/stock_images/augmented_reality_bu_72fa92f4.jpg";
import postingAppImg from "@assets/stock_images/social_media_app_sma_6aa4cba3.jpg";
import wordSaberImg from "@assets/stock_images/vr_virtual_reality_e_48e343e9.jpg";

type ProjectStatus = "Live" | "In development";

interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
  /** Shown as a chip over the image. */
  status?: ProjectStatus;
  /** e.g. "Proactivly AI · 2026". Shown above the description. */
  context?: string;
  /** Key engineering outcomes, shown as a short list. */
  highlights?: string[];
  /** Company work whose source can't be shared publicly. */
  privateRepo?: boolean;
  featured?: boolean;
}

const slugify = (value: string) =>
  value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

function ProjectCard({
  title,
  description,
  technologies,
  githubUrl,
  liveUrl,
  image,
  status,
  context,
  highlights,
  privateRepo,
}: ProjectCardProps) {
  const titleSlug = slugify(title);
  return (
    <Card className="hover-elevate active-elevate-2 transition-all duration-300 flex flex-col h-full group" data-testid={`card-project-${titleSlug}`}>
      {/* Project Image */}
      <div className="relative aspect-[4/3] overflow-hidden border-b border-border rounded-t-xl" data-testid={`img-project-${titleSlug}`}>
        {image ? (
          <img
            src={image}
            alt={title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary/20 via-primary/10 to-primary/5 flex items-center justify-center transition-all duration-300 group-hover:from-primary/30 group-hover:via-primary/15 group-hover:to-primary/10">
            <div className="text-7xl md:text-8xl font-bold text-primary/40 transition-all duration-300 group-hover:text-primary/60 group-hover:scale-110">{title.charAt(0)}</div>
          </div>
        )}
        {status && (
          <span
            className="absolute top-4 right-4 inline-flex items-center gap-2 rounded-full bg-background/90 backdrop-blur px-3 py-1 text-xs font-semibold shadow-md"
            data-testid={`status-project-${titleSlug}`}
          >
            <span className={`h-2 w-2 rounded-full ${status === "Live" ? "bg-green-500" : "bg-primary"}`} />
            {status}
          </span>
        )}
      </div>

      <div className="p-8 flex flex-col flex-grow">
        <h3 className="text-xl md:text-2xl font-bold mb-2" data-testid={`text-project-title-${titleSlug}`}>{title}</h3>
        {context && (
          <p className="text-xs uppercase tracking-[0.15em] text-primary mb-4" data-testid={`text-project-context-${titleSlug}`}>
            {context}
          </p>
        )}
        <p className="text-base text-muted-foreground mb-5 leading-relaxed" data-testid={`text-project-desc-${titleSlug}`}>
          {description}
        </p>

        {highlights && highlights.length > 0 && (
          <ul className="space-y-2 mb-5" data-testid={`list-project-highlights-${titleSlug}`}>
            {highlights.map((item) => (
              <li key={item} className="text-sm flex gap-2">
                <span className="text-primary mt-0.5">◦</span>
                <span className="flex-1">{item}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="flex flex-wrap gap-2 mb-5 mt-auto">
          {technologies.map((tech) => (
            <Badge
              key={tech}
              variant="secondary"
              className="bg-primary/10 text-primary hover:bg-primary/20 font-mono text-xs px-3 py-1"
              data-testid={`badge-project-${titleSlug}-tech-${slugify(tech)}`}
            >
              {tech}
            </Badge>
          ))}
        </div>

        <div className="flex flex-col gap-2">
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-primary underline flex items-center gap-1"
              data-testid={`link-github-${titleSlug}`}
            >
              <Github className="w-4 h-4" />
              Github URL
            </a>
          )}
          {privateRepo && !githubUrl && (
            <p className="text-sm text-muted-foreground flex items-center gap-1" data-testid={`text-private-${titleSlug}`}>
              <Lock className="w-4 h-4" />
              Private company repository, code walkthrough on request
            </p>
          )}
          {liveUrl && (
            <Button
              variant="default"
              size="sm"
              className="gap-2 w-full"
              asChild
              data-testid={`button-live-${titleSlug}`}
            >
              <a href={liveUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-4 h-4" />
                Visit live site
              </a>
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}

function ProjectGrid({ projects }: { projects: ProjectCardProps[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 lg:gap-12">
      {projects.map((project, index) => (
        <div key={project.title} className={`animate-fade-in-up stagger-${(index % 10) + 1}`}>
          <ProjectCard {...project} />
        </div>
      ))}
    </div>
  );
}

export default function Portfolio() {
  const projects: ProjectCardProps[] = [
    {
      title: "MindShare Connect",
      context: "Proactivly AI · client build · Oct 2026",
      status: "Live",
      featured: true,
      description:
        "The official networking app for the 17th Canadian EdTech Leadership AI Summit at the University of Toronto Mississauga. An installable mobile web app where attendees sign in with their ticket email, follow the live agenda, chat, get AI-suggested people to meet and share a personalised LinkedIn poster.",
      highlights: [
        "Passwordless email-link sign-in that kept working across iPhone, Android and in-app browsers, with each person's last 10 links valid until the summit ended",
        "Rate limits sized for a whole venue sharing one Wi-Fi address (raised to 1,500 sign-in checks per 10 minutes) and guarded by Firebase App Check",
        "Volunteer tools (sign-in help, adding speakers and sponsor reps) with server-side role checks, so volunteers never needed organizer access",
        "Push notifications that sound for every chat message, an Add to Home Screen flow and a role-aware poster picker",
      ],
      technologies: ["React", "TypeScript", "Firebase", "Cloud Functions", "Firestore Rules", "Gemini API", "PWA", "Playwright"],
      liveUrl: "https://connect.mindsharelearning.ca",
      privateRepo: true,
      image: mindshareConnectImg,
    },
    {
      title: "Proactivly",
      context: "Co-founder & full stack developer · 2025 to now",
      status: "Live",
      featured: true,
      description:
        "An AI business-coaching platform used by partner organisations to run small-business programs. Participants work through a milestone roadmap (target market, product mix, success factors, marketing plan, a 13-step cash flow and loan journey) with an AI coach, coaches grade each submission, and everything rolls into a business plan exported to Word or Google Docs.",
      highlights: [
        "Built the Financial Projections milestone: a guided cash flow journey with deterministic Year 1 cash flow and loan math, AI-seeded expenses and Gemini search-grounded product suggestions",
        "White-label multi-tenancy: organisations and programs with their own branding, schedules, coach scoping, analytics and branded emails",
        "Rebuilt AI cost tracking after finding it captured only ~10% of the real bill; every Gemini call is now metered, rolled up and guarded in CI",
        "Led a security audit of ~250 routes and 2 WebSockets that closed IDOR, XSS and path-traversal holes, plus one timeout, retry and circuit-breaker policy for every Gemini call",
      ],
      technologies: ["React", "TypeScript", "Node.js", "Express", "Firebase", "Gemini API", "Stripe", "GitHub Actions"],
      liveUrl: "https://proactivly.app",
      privateRepo: true,
      image: proactivlyPlatformImg,
    },
    {
      title: "Proactivly Voice Agent",
      context: "Proactivly AI · 2026",
      status: "Live",
      featured: true,
      description:
        "A real-time voice coach that talks a participant through each milestone and fills the form as they speak. It streams microphone audio to Gemini Live over WebSockets, reads the page through a DOM field contract and writes answers with tool calls, while the person stays in control of submitting.",
      highlights: [
        "Rebuilt the original ~8.6k-line voice agent at about 1/20th the size around a self-verifying DOM field scanner, removing an extra speech-to-text relay and a per-utterance audit model",
        "AudioWorklet mic capture with barge-in, automatic reconnects when the model drops a session and noise filtering of transcripts",
        "Research-as-a-field: the agent prepares web research but a human runs it, keeping the most expensive call behind a click",
        "Live Playwright voice smoke tests and scheduled latency probes in GitHub Actions",
      ],
      technologies: ["Gemini Live", "WebSockets", "AudioWorklet", "React", "Node.js", "Playwright"],
      liveUrl: "https://proactivly.app",
      privateRepo: true,
      image: proactivlyVoiceImg,
    },
    {
      title: "Voice Form Filler",
      context: "Proactivly AI · Chrome extension · 2026",
      status: "In development",
      featured: true,
      description:
        "A Chrome extension that fills any web form by voice: speak, review, submit. Aimed at field-service workers such as home inspectors and HVAC technicians who fill the same reports many times a day with their hands full.",
      highlights: [
        "Manifest V3 side panel with an offscreen document for microphone capture, bridged to Gemini Live through a small Express and WebSocket server",
        "Content-script scanner that finds fields, labels, radios and checkboxes on any page and fills them from the conversation, working end to end on Google Forms",
        "Never presses Submit: every answer is reviewed by the person first",
      ],
      technologies: ["Chrome MV3", "WXT", "React 19", "TypeScript", "Gemini Live", "WebSockets"],
      privateRepo: true,
      image: voiceFormFillerImg,
    },
    {
      title: "Fursight",
      description: "AI content automation platform for e-commerce merchants that generates SEO-optimized blogs and Pinterest pins from research documents using RAG and semantic search.",
      technologies: ["React", "TypeScript", "Qdrant", "Gemini API", "Shopify", "Pinterest API"],
      githubUrl: "https://github.com/ArijitBhardwaj/MoriCat-KCAT",
      image: fursightImg,
    },
    {
      title: "AR Furniture Showcase",
      description: "Augmented reality application for realistic virtual furniture placement with accurate scaling, occlusion, and lighting using ARKit/ARCore integration.",
      technologies: ["Unity", "AR Foundation", "Blender", "C#"],
      image: arFurnitureImg,
    },
    {
      title: "NaviGo",
      description: "Real-time indoor navigation web app providing turn-by-turn directions via QR calibration and device sensors with optimized A* pathfinding algorithm.",
      technologies: ["React", "Material-UI", "Node.js", "Firebase", "A* Algorithm"],
      githubUrl: "https://github.com/ArijitBhardwaj/Navigo",
      image: naviGoImg,
    },
    {
      title: "Collaborative Notes",
      description: "Multi-platform note-taking app with sub-second real-time collaboration across web and Chrome extension using Socket.IO and role-based access control.",
      technologies: ["React", "Node.js", "Socket.IO", "AWS DynamoDB", "Chrome Extension"],
      githubUrl: "https://github.com/ArijitBhardwaj/note-app",
      image: collaborativeNotesImg,
    },
    {
      title: "Virtual Reality Industrial Training",
      description: "Immersive VR training simulation platform designed to provide hands-on learning experiences in virtual environments with interactive scenarios and real-time feedback.",
      technologies: ["Unity", "C#", "VR SDK", "3D Modeling", "Oculus"],
      image: vrTrainingImg,
    },
    {
      title: "OverRun Android Game",
      description: "Action-packed Android endless runner game featuring dynamic obstacle generation, progressive difficulty scaling, power-ups, and leaderboard integration for competitive gameplay.",
      technologies: ["Java", "Android SDK", "SQLite", "Canvas API", "Game Development"],
      githubUrl: "https://github.com/Travis975/Team-Null-CSTP2205-Android-Programming",
      image: overrunGameImg,
    },
    {
      title: "AR Business Card",
      description: "Innovative augmented reality business card experience that displays interactive 3D models and portfolio content when scanned, creating memorable networking moments.",
      technologies: ["Unity", "AR Foundation", "Vuforia", "C#", "3D Modeling"],
      githubUrl: "https://github.com/ArijitBhardwaj/AR_Business_Card",
      image: arBusinessCardImg,
    },
    {
      title: "Posting App",
      description: "Modern social media platform inspired by Threads with real-time posting, following system, personalized feed algorithm, and engaging user interactions.",
      technologies: ["React", "Node.js", "MongoDB", "Socket.IO", "Express", "JWT"],
      githubUrl: "https://github.com/lordbomebob/Posting_App",
      image: postingAppImg,
    },
    {
      title: "Word Saber VR",
      description: "Immersive VR word-slicing game combining rhythm-based mechanics with language learning, featuring gesture recognition and adaptive difficulty for engaging educational gameplay.",
      technologies: ["Unity", "C#", "VR SDK", "Oculus Integration", "Motion Tracking"],
      githubUrl: "https://github.com/ArijitBhardwaj/TeamXRProject",
      image: wordSaberImg,
    },
  ];

  const featuredProjects = projects.filter((project) => project.featured);
  const otherProjects = projects.filter((project) => !project.featured);

  return (
    <div className="min-h-screen pb-16">
      {/* Header Section */}
      <section className="py-16 px-8 bg-gradient-to-br from-primary/10 via-background to-background">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in">Portfolio</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto animate-fade-in-up stagger-1">
            From engineering roots at IIT Delhi to co-founding an AI SaaS startup, software development has been my greatest pivot yet. These 13 projects span AI products in production, real-time voice agents, a live event app, full-stack web apps, augmented and virtual reality experiences, and mobile games. Every build sharpened a new edge. Every challenge was worth showing up for.
          </p>
        </div>
      </section>

      {/* Latest work */}
      <section className="pt-16 pb-8 px-8" data-testid="section-featured-projects">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10">
            <h2 className="text-3xl font-semibold mb-2">Latest work</h2>
            <p className="text-muted-foreground">
              What I have been building at Proactivly AI: products in production and one still in the lab.
            </p>
          </div>
          <ProjectGrid projects={featuredProjects} />
        </div>
      </section>

      {/* More projects */}
      <section className="pt-8 pb-16 px-8" data-testid="section-more-projects">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-semibold mb-10">More projects</h2>
          <ProjectGrid projects={otherProjects} />
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-8 bg-card border-t border-border">
        <div className="max-w-6xl mx-auto flex justify-between items-center text-sm text-muted-foreground">
          <p>Made with 💛 by Arijit</p>
          <p>Email: arijit.bhardwaj@gmail.com</p>
        </div>
      </footer>
    </div>
  );
}
