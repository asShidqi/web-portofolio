import { Canvas, useFrame } from '@react-three/fiber'
import { BufferAttribute, BufferGeometry, Color, DynamicDrawUsage } from 'three'
import type { LineSegments as ThreeLineSegments } from 'three'
import { useMemo, useRef, useState } from 'react'
import type { CSSProperties } from 'react'

type RippleState = {
  nonce: number
  target: [number, number]
}

type Project = {
  date: string
  category: string
  title: string
  tech: string
  description: string
  actions: {
    label: string
    href: string
    external?: boolean
  }[]
}

type Certificate = {
  title: string
  scope: string
  file: string
}

const projects: Project[] = [
  {
    date: '2025',
    category: 'MULTIMODAL ML',
    title: 'Refund Prediction',
    tech: 'DINO / Qwen / CatBoost / Early Fusion',
    description:
      'Multimodal e-commerce refund prediction system combining text and image data through early fusion. Visual embeddings from DINO and textual analysis from Qwen are fused into a CatBoost classifier, reaching 0.91 F1-score.',
    actions: [
      {
        label: 'VIEW PAPER',
        href: 'https://drive.google.com/file/d/1XOCRLuRoI4-MHpzIivlQxj7vrISJkLQL/view?usp=sharing',
        external: true,
      },
      {
        label: 'VIEW PITCH DECK',
        href: 'https://drive.google.com/file/d/1zVemkfePq6cC4vMSDNJCzX5IXSD_SNXk/view?usp=sharing',
        external: true,
      },
      {
        label: 'VIEW REPOSITORY',
        href: 'https://github.com/asShidqi/return-refund-prediction',
        external: true,
      },
    ],
  },
   {
     date: '2025',
     category: 'REINFORCEMENT LEARNING',
     title: 'Reinforcement Learning Microgrid Energy Management',
     tech: 'PPO / DQN / A2C / Reinforcement Learning',
     description:
       'Residential solar microgrid energy management framed as an MDP in a Gym environment. The setup models stochastic weather, cloud forecasts (okta scale), real-time pricing, and deferrable loads. PPO performs best with an average episode return of 111.17.',
     actions: [
       {
         label: 'VIEW PAPER',
         href: 'https://drive.google.com/file/d/1XXDbHdG0jvJyKPjIqdgZofmcGA-RdeDF/view?usp=sharing',
         external: true,
       },
     ],
   },
  {
    date: '2025',
    category: 'INFORMATION RETRIEVAL',
    title: 'Information Retrieval Engine from Scratch',
    tech: 'Python / BSBI / TF-IDF & BM25 / Pseudo-Relevance Feedback',
    description:
      'Search engine built from scratch in Python using a disk-backed compressed inverted index via Blocked Sort-Based Indexing. Supports ranked retrieval with TF-IDF and BM25 plus WAND-style top-k pruning, and adds a two-stage adaptive BM25 with pseudo-relevance feedback for query expansion. Evaluated with IR metrics such as RBP, DCG, nDCG, and Average Precision.',
    actions: [
      {
        label: 'VIEW REPOSITORY',
        href: 'https://github.com/asShidqi/search-engine-from-scratch/tree/main',
        external: true,
      },
    ],
  },
  {
    date: '2025',
    category: 'HEALTH TECH',
    title: 'SIAGA+: On-Device AI Emergency Assistant',
    tech: 'RAG / Qwen3 / QLoRA / FAISS / Flutter',
    description:
      'Offline mobile emergency assistant running fully on device with hybrid RAG using FAISS and BM25 plus Qwen3 1.7B optimized by Q4_K_M and QLoRA. Delivers WHO Basic Emergency Care guidance in Indonesian with 98.25% format compliance, 0.59s latency, and regex-based PII filtering.',
    actions: [
      {
        label: 'VIEW PROPOSAL',
        href: 'https://drive.google.com/file/d/1eKG0OHBbiLfZmXP85xqeeJn7uay512CW/view?usp=sharing',
        external: true,
      },
      {
        label: 'VIEW REPOSITORY',
        href: 'https://github.com/Attentionmaxxing/SIAGAplus/tree/main',
        external: true,
      },
    ],
  },
  {
    date: '2025',
    category: 'INFORMATION RETRIEVAL',
    title: 'StorySeek: Fiction Information Retrieval System',
    tech: 'OpenSearch / FastAPI / React / BM25 & Dense Vector',
    description:
      'Full-stack IR system for exploring Project Gutenberg literature. Implements lexical BM25, dense vectors with all-MiniLM-L6-v2, and hybrid search via Reciprocal Rank Fusion. Powered by OpenSearch with a FastAPI backend and React frontend, supporting document and passage level search. Evaluated with nDCG@10, MRR@10, and Recall@20.',
    actions: [
      {
        label: 'VIEW REPOSITORY',
        href: 'https://github.com/Hore-Files/StorySeek',
        external: true,
      },
    ],
  },
  {
    date: '2025',
    category: 'CONTENT MODERATION',
    title: 'Judol Detection',
    tech: 'VideoMAE / CLAP / Qwen3 Multimodal',
    description:
      'Short-form video moderation system for detecting online gambling content across Reels, TikTok, and Shorts. The pipeline combines visual, audio, caption, and text-context signals to achieve 0.94 F1-score.',
    actions: [
      {
        label: 'VIEW PAPER',
        href: 'https://drive.google.com/file/d/1Q7VOv_rS_PiD10_v7jLNeIjCEDBrazh7/view?usp=sharing',
        external: true,
      },
    ],
  },
  {
    date: '2025',
    category: 'COMPUTER VISION',
    title: 'Traditional Food Classification',
    tech: 'DINOv3 / Attention Maps / Image Classification',
    description:
      'Traditional food image classification project using DINOv3 for strong visual representation and clearer attention-map explainability compared to baseline models, reaching 0.95 F1-score.',
    actions: [
      {
        label: 'VIEW PAPER',
        href: 'https://drive.google.com/file/d/1Y2k1YPXMdUcrua1AtV-hZdbe47FS583o/view?usp=sharing',
        external: true,
      },
    ],
  },
  {
    date: '2025',
    category: 'NATURAL LANGUAGE PROCESSING',
    title: 'Review AI Sentiment Analysis',
    tech: 'E5-large / ANN / LLM Review Analysis',
    description:
      'Sentiment analysis system for reviews generated by Large Language Models including ChatGPT, Gemini, DeepSeek, Perplexity, and Grok. Uses intfloat/e5-large embeddings with an ANN classifier for sentiment prediction.',
    actions: [
      {
        label: 'VIEW REPORT',
        href: 'https://drive.google.com/file/d/1WSkY2ABVNkU12RRpfCaNEVoTbYAqepJl/view?usp=sharing',
        external: true,
      },
    ],
  },
  {
    date: '2025',
    category: 'MEDICAL IMAGING',
    title: 'AbdoScan DSS: Abdominal Trauma Detection',
    tech: 'EfficientNet-B0 / BiLSTM',
    description:
      'Clinical decision support system for detecting abdominal trauma types and severity from CT imaging. Spatial features from 2.5D representations are extracted with EfficientNet-B0 and paired with a Bidirectional LSTM to model inter-slice dependencies. The system classifies vital organ injuries with sample-weighted log-loss between 0.5687 and 0.6515 in 4-fold cross-validation.',
    actions: [
      {
        label: 'VIEW PAPER',
        href: 'https://drive.google.com/file/d/1cE0LqQ1BzjkD70elYuqCKE5ifZB9zngC/view?usp=sharing',
        external: true,
      },
    ],
  },
  {
    date: '2025',
    category: 'TIME SERIES',
    title: 'Singapore Rainfall Prediction',
    tech: 'OCR / Image Processing / CatBoost / Feature Engineering',
    description:
      'Daily rainfall prediction system for Singapore that extracts values from time-series plots using OCR and image processing. The extracted signals are modeled with CatBoost regression plus cyclical time and lag features, reaching an MSE of 33.23 on validation data and 15.34 on the test set.',
    actions: [
      {
        label: 'VIEW PAPER',
        href: 'https://drive.google.com/file/d/1zCm22zkxGJhDbJmHNVaijtOWo5jL5sdQ/view?usp=sharing',
        external: true,
      },
    ],
  },
  {
    date: '2025',
    category: 'RISK ANALYTICS',
    title: 'COPPA Compliance Risk Analytics',
    tech: 'CatBoost / Feature Engineering / Data Imputation / SHAP',
    description:
      'Early detection system for mobile app COPPA privacy compliance using Gradient Boosting Tree models. The pipeline addresses extreme missing values, creates new features (Genre-Rating interactions and developer demographics), and evaluates LightGBM, XGBoost, and CatBoost. Optuna-tuned CatBoost performs best with a 0.8937 test ROC-AUC, and SHAP values highlight primaryGenreName as the strongest predictor.',
    actions: [
      {
        label: 'VIEW PAPER',
        href: 'https://drive.google.com/file/d/1v_WO-DFn8W27Muy3t-5JieP9dBLwHBgl/view?usp=sharing',
        external: true,
      },
    ],
  },
  {
    date: '2025',
    category: 'TIME SERIES',
    title: 'Food Commodity Price Prediction',
    tech: 'ARIMA / XGBoost / LSTM / CatBoost',
    description:
      'Comparative time-series regression analysis to predict prices of 13 food commodities across 34 Indonesian provinces. The study compares statistical (ARIMA), machine learning (XGBoost, CatBoost), and deep learning (LSTM, GRU) approaches with stochastic feature augmentation. A univariate ARIMA model achieves the best validation MAPE of 0.072, while machine learning methods offer better compute efficiency at scale.',
    actions: [
      {
        label: 'VIEW PAPER',
        href: 'https://drive.google.com/file/d/1-kONIZY6qm4qFHCzjVwHE5dU1UkXoQsj/view?usp=sharing',
        external: true,
      },
    ],
  },
]

const certificates: Certificate[] = [
  {
    title: 'Hackathon Ipfest ITB 2026 1st Runner Up',
    scope: 'International',
    file: 'ipfest-itb.png',
  },
  {
    title: 'Data Science Logika UI 2025 Finalist',
    scope: 'National',
    file: 'logika-ui.jpg',
  },
  {
    title: 'Hology UB 2025 Second Runner Up',
    scope: 'National',
    file: 'hology-ub.jpg',
  },
  {
    title: 'Data Science PRS 2025 1st Champion',
    scope: 'ASEAN',
    file: 'prs-its.png',
  },
  {
    title: 'Data Science Airnology Unair 2025 Finalist',
    scope: 'National',
    file: 'airnology-unair.png',
  },
  {
    title: 'Data Science SSDS UNS 2025 2nd Champion',
    scope: 'National',
    file: 'ssds-uns.png',
  },
  {
    title: 'Datathon UI 2025 Honorable Mention',
    scope: 'National',
    file: 'datathon-ui.png',
  },
  {
    title: 'Data Science Find-IT UGM 2025 2nd Champion',
    scope: 'National',
    file: 'find-it.jpg',
  },
  {
    title: 'Data Science Gelar Rasa UPN "Veteran" Jawa Timur 2024 1st Champion',
    scope: 'National',
    file: 'gelar-rasa-upjatim.png',
  },
  {
    title: 'Data Science Gelar Rasa UPN "Veteran" Jawa Timur 2024 Best Project',
    scope: 'National',
    file: 'proj-gelar-rasa-upnjatim.png',
  },
  {
    title: 'ICPC Asia Jakarta 2023 Honorable Mention',
    scope: 'Asia',
    file: 'icpc.jpeg',
  },
]

const rippleTargets: [number, number][] = [
  [-5.5, -2.5],
  [3.2, -1.9],
  [-2.8, 2.4],
  [5.1, 1.8],
]

function mixColor(a: string, b: string, amount: number) {
  return new Color(a).lerp(new Color(b), amount)
}

function gradientColor(x: number, z: number, size: number) {
  const normalized = Math.max(0, Math.min(1, (x + z + size) / (size * 2)))

  if (normalized < 0.55) {
    return mixColor('#476BAC', '#8AA89D', normalized / 0.55)
  }

  return mixColor('#8AA89D', '#F89B13', (normalized - 0.55) / 0.45)
}

function createTopographyGeometry() {
  const grid = 54
  const size = 18
  const step = size / grid
  const segmentCount = grid * (grid + 1) * 2
  const totalVertices = segmentCount * 2
  const positions = new Float32Array(totalVertices * 3)
  const base = new Float32Array(totalVertices * 3)
  const colors = new Float32Array(totalVertices * 3)
  let cursor = 0

  const addVertex = (x: number, z: number) => {
    const color = gradientColor(x, z, size)
    positions[cursor * 3] = x
    positions[cursor * 3 + 1] = 0
    positions[cursor * 3 + 2] = z
    base[cursor * 3] = x
    base[cursor * 3 + 1] = 0
    base[cursor * 3 + 2] = z
    colors[cursor * 3] = color.r
    colors[cursor * 3 + 1] = color.g
    colors[cursor * 3 + 2] = color.b
    cursor += 1
  }

  for (let row = 0; row <= grid; row += 1) {
    const z = -size / 2 + row * step
    for (let column = 0; column < grid; column += 1) {
      const x = -size / 2 + column * step
      addVertex(x, z)
      addVertex(x + step, z)
    }
  }

  for (let column = 0; column <= grid; column += 1) {
    const x = -size / 2 + column * step
    for (let row = 0; row < grid; row += 1) {
      const z = -size / 2 + row * step
      addVertex(x, z)
      addVertex(x, z + step)
    }
  }

  const geometry = new BufferGeometry()
  const positionAttribute = new BufferAttribute(positions, 3)
  positionAttribute.setUsage(DynamicDrawUsage)
  geometry.setAttribute('position', positionAttribute)
  geometry.setAttribute('color', new BufferAttribute(colors, 3))

  return { geometry, base, vertexCount: cursor }
}

function LatentSurface({ ripple }: { ripple: RippleState }) {
  const lineRef = useRef<ThreeLineSegments>(null)
  const rippleRef = useRef({ nonce: ripple.nonce, startedAt: -10, target: ripple.target })
  const { geometry, base, vertexCount } = useMemo(() => createTopographyGeometry(), [])

  useFrame(({ clock }) => {
    if (rippleRef.current.nonce !== ripple.nonce) {
      rippleRef.current = {
        nonce: ripple.nonce,
        startedAt: clock.elapsedTime,
        target: ripple.target,
      }
    }

    const position = geometry.getAttribute('position') as BufferAttribute
    const positions = position.array as Float32Array
    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1)
    const scrollDepth = window.scrollY / maxScroll
    const t = clock.elapsedTime * 0.38
    const rippleAge = clock.elapsedTime - rippleRef.current.startedAt

    for (let index = 0; index < vertexCount; index += 1) {
      const baseIndex = index * 3
      const x = base[baseIndex]
      const z = base[baseIndex + 2]
      const broadWave = Math.sin(x * 0.72 + t + scrollDepth * 5.2) * 0.35
      const crossWave = Math.cos(z * 0.58 - t * 1.4 + scrollDepth * 3.4) * 0.24
      const ridge = Math.sin((x + z) * 0.34 + scrollDepth * 7.2) * 0.16
      let y = broadWave + crossWave + ridge

      if (rippleAge >= 0 && rippleAge < 2.2) {
        const [targetX, targetZ] = rippleRef.current.target
        const distance = Math.hypot(x - targetX, z - targetZ)
        const ring = Math.sin(distance * 4.6 - rippleAge * 7.8)
        const falloff = Math.exp(-distance * 0.62) * Math.exp(-rippleAge * 1.25)
        y += ring * falloff * 0.95
      }

      positions[baseIndex + 1] = y
    }

    position.needsUpdate = true

    if (lineRef.current) {
      lineRef.current.rotation.z = Math.sin(t * 0.28) * 0.035
      lineRef.current.position.x = Math.sin(scrollDepth * Math.PI) * 0.5
    }
  })

  return (
    <lineSegments
      ref={lineRef}
      geometry={geometry}
      position={[0, -1.45, 0]}
      rotation={[-Math.PI / 3.05, 0, -0.08]}
    >
      <lineBasicMaterial vertexColors transparent opacity={0.8} depthWrite={false} />
    </lineSegments>
  )
}

function LatentSpaceBackground({ ripple }: { ripple: RippleState }) {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 opacity-[0.14]" aria-hidden="true">
      <Canvas camera={{ position: [0, 6.5, 11], fov: 44 }} gl={{ antialias: true, alpha: true }}>
        <LatentSurface ripple={ripple} />
      </Canvas>
    </div>
  )
}

function Navbar() {
  const links = ['Projects', 'Honors', 'Contact']

  return (
    <header className="fixed left-0 top-0 z-30 w-full border-b border-metro-muted-blue/20 bg-bg-base/90 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-5 font-display text-sm font-semibold uppercase tracking-[0.22em] text-metro-blue lg:px-12">
        <div className="flex items-center gap-8">
          {links.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="transition-colors hover:text-metro-orange">
              {link}
            </a>
          ))}
        </div>
      </nav>
    </header>
  )
}

function ProfilePhoto() {
  return (
    <div className="profile-photo mx-auto h-48 w-48 overflow-hidden rounded-full border border-metro-muted-blue/20 bg-white p-1 sm:h-56 sm:w-56 lg:h-64 lg:w-64">
      <img src="/profile.jpg" alt="Profile portrait" className="h-full w-full rounded-full object-cover" />
    </div>
  )
}

function ProjectCard({ project, index, onRipple }: { project: Project; index: number; onRipple: (index: number) => void }) {
  return (
    <article className="group flex min-h-[360px] flex-col border-t border-metro-muted-blue/20 bg-white/60 pt-8 transition-transform duration-300 hover:-translate-y-1 hover:shadow-metro">
      <h3 className="mt-5 font-display text-[1.75rem] font-semibold leading-snug tracking-[-0.03em] text-text-main md:text-[2rem]">
        {project.title}
      </h3>
      <p className="mt-4 font-mono text-[0.8125rem] leading-6 text-metro-muted-blue">{project.tech}</p>
      <p className="mt-6 max-w-xl font-sans text-base font-normal leading-7 text-text-muted">{project.description}</p>
      <div className="mt-auto flex flex-wrap gap-x-6 gap-y-3 pt-10 font-mono text-sm text-metro-blue">
        {project.actions.map((action) => (
          <a
            key={action.label}
            href={action.href}
            target={action.external ? '_blank' : undefined}
            rel={action.external ? 'noreferrer' : undefined}
            onMouseEnter={() => onRipple(index)}
            onFocus={() => onRipple(index)}
            className="border-b border-transparent pb-1 transition-colors hover:border-metro-orange hover:text-metro-orange focus:border-metro-orange focus:text-metro-orange focus:outline-none"
          >
            [ {action.label} ]
          </a>
        ))}
      </div>
    </article>
  )
}

function CertificateDeck({
  activeIndex,
  onAdvance,
}: {
  activeIndex: number
  onAdvance: () => void
}) {
  const orderedCertificates = certificates.map((certificate, index) => ({
    ...certificate,
    stackOffset: (index - activeIndex + certificates.length) % certificates.length,
  }))

  return (
    <button
      type="button"
      className="certificate-stage"
      onClick={onAdvance}
      aria-label="Show next certificate"
    >
      <span className="certificate-stack">
        {orderedCertificates.map((certificate) => (
          <span
            key={certificate.file}
            className={`certificate-card ${certificate.stackOffset === 0 ? 'is-front' : ''} ${
              certificate.stackOffset > 5 ? 'is-hidden' : ''
            }`}
            style={
              {
                '--stack-offset': certificate.stackOffset,
                '--stack-depth': certificates.length - certificate.stackOffset,
              } as CSSProperties
            }
          >
            <span className="certificate-image-wrap">
              <img src={`/${certificate.file}`} alt="" className="certificate-image" loading="lazy" />
            </span>
            <span className="certificate-copy">
              <span className="certificate-scope">{certificate.scope}</span>
              <span className="certificate-title">{certificate.title}</span>
            </span>
          </span>
        ))}
      </span>
    </button>
  )
}

function App() {
  const [ripple, setRipple] = useState<RippleState>({ nonce: 0, target: rippleTargets[0] })
  const [activeCertificateIndex, setActiveCertificateIndex] = useState(0)
  const [projectPage, setProjectPage] = useState(0)
  const projectsPerPage = 4
  const projectPageCount = Math.max(1, Math.ceil(projects.length / projectsPerPage))
  const pagedProjects = projects.slice(
    projectPage * projectsPerPage,
    projectPage * projectsPerPage + projectsPerPage,
  )
  const projectSlots = Array.from({ length: projectsPerPage }, (_, slot) => pagedProjects[slot] ?? null)

  const pulseTerrain = (index: number) => {
    setRipple((current) => ({
      nonce: current.nonce + 1,
      target: rippleTargets[index] ?? rippleTargets[0],
    }))
  }

  const advanceCertificate = () => {
    setActiveCertificateIndex((current) => (current + 1) % certificates.length)
  }

  return (
    <>
      <LatentSpaceBackground ripple={ripple} />
      <Navbar />

      <main id="top" className="relative z-10">
        <section className="mx-auto grid min-h-[78vh] max-w-[1200px] items-center gap-12 px-6 pb-16 pt-32 lg:grid-cols-[1fr_auto] lg:px-12">
          <div className="reveal order-2 max-w-3xl lg:order-1">
            <p className="font-mono text-sm font-medium uppercase tracking-[0.24em] text-metro-orange">
              &gt; PORTFOLIO // INTRODUCTION
            </p>
            <h1 className="mt-7 max-w-2xl font-display text-[clamp(1.9rem,4.2vw,3.3rem)] font-bold uppercase leading-[1.04] tracking-[-0.055em] text-metro-blue">
              Software Engineer Focused on Applied AI.
            </h1>
            <p className="mt-7 max-w-[680px] font-sans text-xl font-light leading-9 text-text-muted">
              I am a software engineer specializing in AI, building systems across computer vision, NLP,
              information retrieval, reinforcement learning, multimodal learning, and data science. My work is shaped by awards,
              research-driven experiments, and practical products that turn ideas into usable technology,
              with 3+ years of focused software engineering experience.
            </p>
            <a
              href="#projects"
              className="group mt-10 inline-flex items-center gap-4 font-mono text-sm font-medium uppercase tracking-[0.12em] text-metro-yellow transition-colors hover:text-metro-orange"
            >
              View Projects
              <span className="translate-x-0 text-xl transition-transform duration-300 group-hover:translate-x-2">-&gt;</span>
            </a>
          </div>
          <div className="reveal order-1 hero-visual lg:order-2 lg:justify-self-end">
            <ProfilePhoto />
          </div>
        </section>

        <section id="projects" className="mx-auto max-w-[1200px] border-t border-metro-muted-blue/20 px-6 py-24 lg:px-12">
          <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.24em] text-metro-orange">
                01 // PROJECTS
              </p>
              <h2 className="mt-4 font-display text-[clamp(2.05rem,4.4vw,2.85rem)] font-bold uppercase leading-none tracking-[-0.05em] text-metro-blue">
                Work I Have Built
              </h2>
            </div>
            <div className="flex flex-col items-start gap-4 md:items-end">
              <p className="max-w-sm font-mono text-xs uppercase leading-6 tracking-[0.2em] text-metro-sage">
                Research, engineering systems, and product experiments in one clean archive.
              </p>
            </div>
          </div>
          <div className="grid gap-x-12 gap-y-20 lg:grid-cols-2">
            {projectSlots.map((project, slotIndex) => {
              if (!project) {
                return <div key={`empty-${slotIndex}`} className="min-h-[360px]" aria-hidden="true" />
              }

              const projectIndex = projects.findIndex((item) => item.title === project.title)

              return (
                <ProjectCard
                  key={project.title}
                  project={project}
                  index={projectIndex}
                  onRipple={pulseTerrain}
                />
              )
            })}
          </div>
          <div className="mt-12 flex items-center justify-center gap-4 font-mono text-xs uppercase tracking-[0.2em] text-metro-yellow">
            <button
              type="button"
              onClick={() => setProjectPage((current) => Math.max(0, current - 1))}
              disabled={projectPage === 0}
              className="flex h-10 w-10 items-center justify-center border border-metro-yellow/60 transition-colors hover:border-metro-orange hover:text-metro-orange disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Previous projects"
            >
              &lt;
            </button>
            <span className="text-metro-yellow">
              {projectPage + 1} / {projectPageCount}
            </span>
            <button
              type="button"
              onClick={() => setProjectPage((current) => Math.min(projectPageCount - 1, current + 1))}
              disabled={projectPage >= projectPageCount - 1}
              className="flex h-10 w-10 items-center justify-center border border-metro-yellow/60 transition-colors hover:border-metro-orange hover:text-metro-orange disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Next projects"
            >
              &gt;
            </button>
          </div>
        </section>

        <section id="honors" className="mx-auto max-w-[1200px] border-t border-metro-muted-blue/20 px-6 py-24 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:items-center">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.24em] text-metro-orange">
                02 // HONORS
              </p>
              <h2 className="mt-4 font-display text-[clamp(2rem,4.3vw,2.75rem)] font-bold uppercase leading-none tracking-[-0.05em] text-metro-blue">
                Honors
              </h2>
              <p className="mt-6 max-w-md font-sans text-base leading-8 text-text-muted">
                Hackathon, data science, and programming awards from international, ASEAN, national, and Asia-level
                competitions.
              </p>
            </div>
            <CertificateDeck
              activeIndex={activeCertificateIndex}
              onAdvance={advanceCertificate}
            />
          </div>
        </section>

        <section id="contact" className="mx-auto flex max-w-[1200px] flex-col items-center border-t border-metro-muted-blue/20 px-6 py-32 text-center lg:px-12">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.24em] text-metro-orange">03 // CONTACT</p>
          <h2 className="mt-5 font-display text-[clamp(2.15rem,5.2vw,3rem)] font-bold uppercase leading-none tracking-[-0.055em] text-metro-blue">
            Open to Collaboration.
          </h2>
          <p className="mt-6 max-w-2xl font-mono text-sm leading-7 text-metro-sage">
            For project discussion, research collaboration, or software engineering opportunities.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 font-display text-lg font-semibold uppercase tracking-[0.18em] text-metro-blue">
            <a className="transition-colors hover:text-metro-orange" href="https://github.com/asShidqi" target="_blank" rel="noreferrer">
              Github
            </a>
            <span className="text-metro-sage">/</span>
            <a
              className="transition-colors hover:text-metro-orange"
              href="https://www.linkedin.com/in/muhammad-fayyed-as-shidqi-983377288/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <span className="text-metro-sage">/</span>
            <a className="transition-colors hover:text-metro-orange" href="mailto:fayyed76@gmail.com">
              Email
            </a>
          </div>
        </section>
      </main>
    </>
  )
}

export default App
