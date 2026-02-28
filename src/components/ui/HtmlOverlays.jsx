import FadingHtml from '../canvas/FadingHtml'
import ChatBotUI from './ChatBotUI'
import { SECTIONS } from '../../utils/constants'

function GlassCard({ children, className = '', variant = 'cyan' }) {
  const base = variant === 'purple' ? 'glass-card-purple' : 'glass-card'
  return (
    <div className={`${base} p-6 max-w-sm ${className}`}>
      {children}
    </div>
  )
}

function Tag({ children, color = 'cyan' }) {
  const colors = {
    cyan: 'border-cyber-cyan/30 text-cyber-cyan',
    purple: 'border-cyber-purple/30 text-cyber-purple',
    blue: 'border-cyber-blue/30 text-cyber-blue',
    green: 'border-cyber-green/30 text-cyber-green',
    pink: 'border-cyber-pink/30 text-cyber-pink',
    orange: 'border-orange-400/30 text-orange-400',
    yellow: 'border-yellow-400/30 text-yellow-400',
  }
  return (
    <span className={`inline-block border px-2 py-0.5 rounded-full text-[10px] font-medium tracking-wider uppercase ${colors[color] || colors.cyan}`}>
      {children}
    </span>
  )
}

/* ───────── Section 1 (idx 0): Core Identity ───────── */
export function HeroOverlay() {
  return (
    <FadingHtml position={SECTIONS[0].position} fadeInDistance={20}>
      <div className="w-[550px] text-center select-none">
        <GlassCard className="max-w-none">
          <div className="space-y-3">
            <div className="flex justify-center gap-2 flex-wrap">
              <Tag color="cyan">Frontend</Tag>
              <Tag color="purple">DevOps</Tag>
              <Tag color="pink">Web3</Tag>
            </div>
            <h1 className="text-2xl font-bold text-white text-glow-cyan">
              Iqbal Maulana
            </h1>
            <p className="text-sm text-cyan-200/80 font-medium tracking-wide">
              Informatics Engineering Undergraduate
            </p>
            <p className="text-sm text-cyan-200/60 font-medium">
              Frontend Developer, DevOps & Web3 Enthusiast
            </p>
            <p className="text-xs text-slate-400 leading-relaxed">
              Building scalable payment gateways and transitioning
              to decentralized networks. Passionate about bridging
              traditional fintech with blockchain ecosystems.
            </p>
            <div className="pt-2 flex justify-center gap-3 text-[10px] text-slate-500">
              <span>React</span><span>·</span>
              <span>Next.js</span><span>·</span>
              <span>Three.js</span><span>·</span>
              <span>Docker</span><span>·</span>
              <span>Blockchain</span>
            </div>
          </div>
        </GlassCard>
      </div>
    </FadingHtml>
  )
}

/* ───────── Section 2 (idx 1): The Shield — QA ───────── */
export function ShieldOverlay() {
  return (
    <FadingHtml position={SECTIONS[1].position} fadeInDistance={18}>
      <div className="w-[480px] select-none">
        <GlassCard>
          <div className="space-y-3">
            <div className="flex gap-2">
              <Tag color="green">QA Engineer</Tag>
            </div>
            <h2 className="text-lg font-bold text-white">The Shield Node</h2>
            <p className="text-[11px] text-slate-500 italic">Mid 2024 — Foundation of Software Quality</p>
            <div>
              <p className="text-sm font-semibold text-green-400">
                QA Engineer @ PT OVIA Tech Prima Integra
              </p>
              <p className="text-[11px] text-slate-500">June — September 2024</p>
              <p className="text-xs text-slate-400 mt-1">
                Established a bug-free, security-first mindset. Conducted manual
                & automated testing for production-grade systems. Built the
                discipline foundation before transitioning into heavy development.
              </p>
            </div>
          </div>
        </GlassCard>
      </div>
    </FadingHtml>
  )
}

/* ───────── Section 3 (idx 2): AI Core — Data Science ───────── */
export function AICoreOverlay() {
  return (
    <FadingHtml position={SECTIONS[2].position} fadeInDistance={18}>
      <div className="w-[500px] select-none">
        <GlassCard>
          <div className="space-y-3">
            <div className="flex gap-2 flex-wrap">
              <Tag color="yellow">Data Science</Tag>
              <Tag color="green">AI / CV</Tag>
              <Tag color="cyan">MBKM</Tag>
            </div>
            <h2 className="text-lg font-bold text-white">The AI Core</h2>
            <div>
              <p className="text-sm font-semibold text-yellow-400">
                MBKM Data Science @ TIA Academy
              </p>
              <p className="text-[11px] text-slate-500">September — December 2024</p>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Intensive industry-exposure program through Kampus Merdeka.
              Deepened skills in Java and Python with a focus on machine
              learning pipelines and computer vision applications.
            </p>
            <div className="border-t border-white/5 pt-2">
              <p className="text-sm font-semibold text-green-400">
                Neochloris — AI Plant Disease Detection
              </p>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Built an AI-powered mobile application for real-time plant
                disease detection using Computer Vision. Supports two modes:{' '}
                <span className="text-yellow-300 font-medium">direct camera scan</span> for
                instant field diagnosis and{' '}
                <span className="text-yellow-300 font-medium">image upload</span> for
                detailed lab analysis. Trained on curated agricultural datasets
                for high-accuracy classification.
              </p>
            </div>
            <div className="flex gap-2 pt-1 flex-wrap">
              {['Python', 'Java', 'TensorFlow', 'OpenCV', 'Flask', 'Computer Vision'].map((t) => (
                <span key={t} className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-slate-400 border border-white/5">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </GlassCard>
      </div>
    </FadingHtml>
  )
}

/* ───────── Section 4 (idx 3): Command Center — Frontend & DevOps ───────── */
export function HubOverlay() {
  return (
    <FadingHtml position={SECTIONS[3].position} fadeInDistance={18}>
      <div className="w-[500px] select-none">
        <GlassCard>
          <div className="space-y-3">
            <div className="flex gap-2 flex-wrap">
              <Tag color="blue">Frontend Dev</Tag>
              <Tag color="purple">DevOps</Tag>
              <Tag color="orange">Payment Gateway</Tag>
            </div>
            <h2 className="text-lg font-bold text-white">The Command Center</h2>
            <div>
              <p className="text-sm font-semibold text-blue-400">
                Frontend Developer & DevOps @ PT Inpam Tekno Solusindo
              </p>
              <p className="text-[11px] text-slate-500">April 2025 — Present</p>
            </div>
            <div className="space-y-1.5 text-xs text-slate-400">
              <p>
                <span className="text-cyan-400 font-medium">Paynext</span> —
                Multi-partner payment gateway handling KAI, PDAM, and more.
              </p>
              <p>
                <span className="text-purple-400 font-medium">Centralbiller</span> —
                Centralized billing platform with multi-role ERP capabilities.
              </p>
              <p>
                <span className="text-orange-400 font-medium">Omnicore</span> —
                Unified core engine powering cross-platform settlement and reconciliation.
              </p>
              <p>
                <span className="text-green-400 font-medium">DevOps</span> —
                CI/CD pipelines, Docker orchestration, SSH-based production deployments.
              </p>
            </div>
          </div>
        </GlassCard>
      </div>
    </FadingHtml>
  )
}

/* ───────── Section 5 (idx 4): Data Matrix — ERP Bacameter ───────── */
export function MatrixOverlay() {
  return (
    <FadingHtml position={SECTIONS[4].position} fadeInDistance={18}>
      <div className="w-[480px] select-none">
        <GlassCard variant="purple">
          <div className="space-y-3">
            <div className="flex gap-2">
              <Tag color="purple">ERP</Tag>
              <Tag color="blue">Frontend</Tag>
              <Tag color="cyan">Field Data</Tag>
            </div>
            <h2 className="text-lg font-bold text-white">The Data Matrix</h2>
            <p className="text-[11px] text-slate-500 italic">Late 2025 — Present</p>
            <div>
              <p className="text-sm font-semibold text-purple-400">
                ERP Bacameter — Frontend Developer
              </p>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Building complex multi-role UI for the Bacameter ERP system.
                Handling field agent image/data management with real-time
                synchronization, multi-tenant data flows, and optimized
                image processing pipelines for distributed collection points.
              </p>
            </div>
            <div className="border-t border-white/5 pt-2">
              <p className="text-[11px] text-slate-500 font-medium mb-1.5">Key Responsibilities</p>
              <div className="space-y-1 text-xs text-slate-400">
                <p>Multi-role dashboard with dynamic permission layers</p>
                <p>Field agent data capture with offline-first architecture</p>
                <p>Image management pipeline with compression and CDN delivery</p>
                <p>Report generation and data export workflows</p>
              </div>
            </div>
            <div className="flex gap-2 pt-1 flex-wrap">
              {['React', 'Tailwind', 'REST API', 'Image Processing', 'Multi-tenant'].map((t) => (
                <span key={t} className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-slate-400 border border-white/5">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </GlassCard>
      </div>
    </FadingHtml>
  )
}

/* ───────── Section 6 (idx 5): Relational Node — Database TA ───────── */
export function RelationalOverlay() {
  return (
    <FadingHtml position={SECTIONS[5].position} fadeInDistance={18}>
      <div className="w-[480px] select-none">
        <GlassCard>
          <div className="space-y-3">
            <div className="flex gap-2">
              <Tag color="cyan">Database</Tag>
              <Tag color="blue">Teaching</Tag>
              <Tag color="purple">SQL</Tag>
            </div>
            <h2 className="text-lg font-bold text-white">The Relational Node</h2>
            <div>
              <p className="text-sm font-semibold text-cyan-400">
                Database Teaching Assistant
              </p>
              <p className="text-[11px] text-slate-500">Universitas Al-Ghifari</p>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Mentoring students through the complete spectrum of relational
              database fundamentals. Conducting lab sessions on ER diagram design,
              normalization theory (1NF through BCNF), advanced SQL query
              construction, and transaction management.
            </p>
            <div className="border-t border-white/5 pt-2">
              <p className="text-[11px] text-slate-500 font-medium mb-1.5">Topics Covered</p>
              <div className="space-y-1 text-xs text-slate-400">
                <p>Entity-Relationship modeling & schema design</p>
                <p>Normalization: 1NF → 2NF → 3NF → BCNF</p>
                <p>Query optimization & indexing strategies</p>
                <p>Transaction isolation levels & concurrency control</p>
                <p>Stored procedures, triggers, and views</p>
              </div>
            </div>
            <div className="flex gap-2 pt-1 flex-wrap">
              {['PostgreSQL', 'MySQL', 'ERD Design', 'Query Tuning', 'ACID'].map((t) => (
                <span key={t} className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-slate-400 border border-white/5">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </GlassCard>
      </div>
    </FadingHtml>
  )
}

/* ───────── Section 7 (idx 6): Web3 / DeFify ───────── */
export function Web3Overlay() {
  return (
    <FadingHtml position={SECTIONS[6].position} fadeInDistance={18}>
      <div className="w-[540px] select-none">
        <GlassCard variant="purple">
          <div className="space-y-3">
            <div className="flex gap-2 flex-wrap">
              <Tag color="pink">Web3</Tag>
              <Tag color="purple">DeFi</Tag>
              <Tag color="cyan">Thesis Project</Tag>
            </div>
            <h2 className="text-lg font-bold text-white">
              DeFify — Web3 Multi-Chain
            </h2>
            <div>
              <p className="text-sm font-semibold text-pink-400">2026 — Thesis Research</p>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              <span className="text-white font-medium">Full Title:</span>{' '}
              "Rancang Bangun Payment Gateway Cryptocurrency Multi-Chain
              Menggunakan Mekanisme Hybrid Address Pool"
            </p>
            <p className="text-xs text-slate-400 leading-relaxed">
              DeFify bridges traditional payment gateway architecture into the
              blockchain ecosystem. Features a hybrid address pool mechanism
              for deterministic wallet derivation, supporting{' '}
              <span className="text-pink-300 font-medium">12 EVM-compatible blockchains</span>{' '}
              with unified settlement and real-time exchange rate aggregation.
            </p>
            <div className="border-t border-white/5 pt-2">
              <p className="text-[11px] text-slate-500 font-medium mb-1.5">Tech Stack</p>
              <div className="flex gap-2 flex-wrap">
                {[
                  'Next.js',
                  'Express.js',
                  'PostgreSQL',
                  'Redis',
                  'Ethers.js',
                  'Solidity',
                  'Hardhat',
                  'Docker',
                ].map((tech) => (
                  <span
                    key={tech}
                    className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-slate-400 border border-white/5"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex gap-2 pt-1 flex-wrap">
              {['Ethereum', 'BSC', 'Polygon', 'Arbitrum', 'Optimism', 'Avalanche'].map((chain) => (
                <span
                  key={chain}
                  className="text-[9px] px-1.5 py-0.5 rounded-full border border-pink-400/20 text-pink-300/70"
                >
                  {chain}
                </span>
              ))}
            </div>
          </div>
        </GlassCard>
      </div>
    </FadingHtml>
  )
}

/* ───────── Section 8 (idx 7): Contact Hub + AI Assistant ───────── */
export function ContactOverlay() {
  return (
    <FadingHtml position={SECTIONS[7].position} fadeInDistance={18}>
      <div className="flex gap-5 items-start select-none">
        {/* Contact card */}
        <div className="w-[400px]">
          <GlassCard>
            <div className="space-y-4 text-center">
              <div className="flex justify-center gap-2">
                <Tag color="orange">Connect</Tag>
                <Tag color="cyan">Collaborate</Tag>
              </div>
              <h2 className="text-xl font-bold text-white text-glow-cyan">
                Let's Connect & Build Together
              </h2>
              <div className="space-y-3">
                <a
                  href="mailto:iqbalmaulana6069@gmail.com"
                  className="flex items-center justify-center gap-2 text-sm text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  <span className="text-[10px] text-slate-600">EMAIL</span>
                  iqbalmaulana6069@gmail.com
                </a>
                <a
                  href="https://wa.me/6281321896707"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 text-sm text-green-400 hover:text-green-300 transition-colors"
                >
                  <span className="text-[10px] text-slate-600">WA</span>
                  +62 813-2189-6707
                </a>
              </div>
              <p className="text-[11px] text-slate-500">
                Open for collaboration, freelance projects, and research opportunities
                in fintech & Web3.
              </p>
            </div>
          </GlassCard>
        </div>

        {/* AI ChatBot */}
        <ChatBotUI />
      </div>
    </FadingHtml>
  )
}
