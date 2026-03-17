import Link from "next/link";
import Image from "next/image";
import {
  Mic, Video, BarChart3, Brain, FileText, CheckCircle2,
  Star, Zap, Users, Shield, Trophy, ChevronRight,
  Play, Globe, Clock, TrendingUp, MessageSquare, Target
} from "lucide-react";
import styles from "./page.module.css";

// ─── Static Data ─────────────────────────────────────────────────────────────

const features = [
  {
    icon: <Brain size={28} />,
    title: "Dynamic Question Generation",
    desc: "AI generates contextual questions in real-time based on your role, experience, and previous answers.",
    color: "#2196F3",
  },
  {
    icon: <Video size={28} />,
    title: "Video & Body Language Analysis",
    desc: "Real-time eye contact tracking, posture analysis, and facial expression feedback.",
    color: "#7C3AED",
  },
  {
    icon: <Mic size={28} />,
    title: "Speech & Voice Analytics",
    desc: "Measure speech pace, filler words, tone confidence, and clarity per response.",
    color: "#059669",
  },
  {
    icon: <BarChart3 size={28} />,
    title: "Detailed Performance Analytics",
    desc: "Track trends across communication, technical depth, confidence, and STAR method usage.",
    color: "#D97706",
  },
  {
    icon: <FileText size={28} />,
    title: "AI Resume Builder & ATS Checker",
    desc: "Upload your resume for ATS scoring, keyword gap analysis, and one-click tailoring.",
    color: "#DC2626",
  },
  {
    icon: <Target size={28} />,
    title: "Adaptive Difficulty Engine",
    desc: "Questions automatically get harder or easier based on how well you're doing.",
    color: "#0891B2",
  },
  {
    icon: <Globe size={28} />,
    title: "500+ Job Roles, 12 Industries",
    desc: "Software Engineer, Product Manager, Data Scientist, UX Designer, and hundreds more.",
    color: "#7C3AED",
  },
  {
    icon: <Trophy size={28} />,
    title: "Company-Specific Modes",
    desc: "Practice with the exact hiring bar of Google, Amazon, Microsoft, Meta, or Netflix.",
    color: "#059669",
  },
];

const steps = [
  {
    num: "01",
    title: "Select Your Role & Company",
    desc: "Choose from 500+ job roles across 12 industries. Optionally target a specific company's interview style.",
  },
  {
    num: "02",
    title: "Upload Your Resume",
    desc: "Our AI reads your resume and tailors questions specifically to your experience and skill gaps.",
  },
  {
    num: "03",
    title: "Start Your AI Interview",
    desc: "Respond via voice or text. The AI adapts dynamically to your answers with follow-up questions.",
  },
  {
    num: "04",
    title: "Get Instant AI Feedback",
    desc: "Receive a full report: scores, enhanced answers, missing concepts, and a personalised practice plan.",
  },
];

const testimonials = [
  {
    text: "I went from bombing every interview to landing a senior SWE role at Google in 8 weeks. The adaptive difficulty and company-specific mode were game-changers.",
    name: "Priya K.",
    role: "Senior Software Engineer @ Google",
    stars: 5,
  },
  {
    text: "The communication analytics showed me I was using filler words 12 times per answer. After two weeks of practice, I nailed my PM interview.",
    name: "James L.",
    role: "Product Manager @ Spotify",
    stars: 5,
  },
  {
    text: "I loved how it generated AI-enhanced versions of my weak answers. I literally copied that structure in my real interview and got the offer!",
    name: "Aisha M.",
    role: "Data Scientist @ Meta",
    stars: 5,
  },
];

const pricingPlans = [
  {
    name: "Free",
    price: "₹0",
    period: "forever",
    highlight: false,
    badge: null,
    features: [
      "5 AI Mock Interviews / month",
      "Basic performance report",
      "Text-based practice",
      "3 Job roles",
      "Community support",
    ],
    cta: "Start Free",
    href: "/auth/signup",
  },
  {
    name: "Pro",
    price: "₹599",
    period: "/ month",
    highlight: true,
    badge: "Most Popular",
    features: [
      "Unlimited AI Interviews",
      "Full multimodal analytics",
      "Voice + video interview mode",
      "Company-specific simulations",
      "AI Answer Enhancement",
      "Resume ATS Analyser",
      "Personalised practice plan",
      "Priority support",
    ],
    cta: "Start 7-Day Free Trial",
    href: "/auth/signup",
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "per team",
    highlight: false,
    badge: null,
    features: [
      "Everything in Pro",
      "Team performance dashboard",
      "Bulk candidate screening",
      "Custom question banks",
      "SSO & security compliance",
      "Dedicated account manager",
    ],
    cta: "Contact Sales",
    href: "mailto:enterprise@interviewmock.ai",
  },
];

const stats = [
  { value: "100K+", label: "Candidates Trained" },
  { value: "89%", label: "Success Rate Improvement" },
  { value: "500+", label: "Job Roles Covered" },
  { value: "4.9★", label: "Average Rating" },
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <div className={styles.page}>

      {/* ── HERO ──────────────────────────────────────────────────── */}
      <section className={`${styles.hero} ${styles.reveal}`}>
        <div className={styles.heroGlow} />
        <div className={styles.heroGlowRight} />
        <div className={styles.heroContent}>
          <div className={styles.heroBadge}>
            <Zap size={14} /> #1 AI Interview Preparation Platform
          </div>
          <h1 className={styles.heroTitle}>
            All-in-One Virtual Interview &amp;<br />
            <span className={styles.heroGradient}>AI Hiring Platform</span>
          </h1>
          <p className={styles.heroSub}>
            AI mock interviews, real-time coaching, body language analysis, and
            ATS-optimised resumes for job seekers. Powering the complete hiring journey.
          </p>
          <div className={styles.heroCtas}>
            <Link href="/interviews/start" className={styles.ctaPrimary}>
              <Play size={18} /> Start Practising Free
            </Link>
            <Link href="/dashboard" className={styles.ctaSecondary}>
              View Dashboard <ChevronRight size={16} />
            </Link>
          </div>
          <p className={styles.heroNote}>
            <CheckCircle2 size={14} /> No credit card required &nbsp;·&nbsp;
            <CheckCircle2 size={14} /> Free forever plan &nbsp;·&nbsp;
            <CheckCircle2 size={14} /> 2-minute setup
          </p>
        </div>

        {/* Mock Interview Preview Card */}
        <div className={styles.heroCard}>
          <div className={styles.heroCardHeader}>
            <div className={styles.dot} style={{ background: "#ff5252" }} />
            <div className={styles.dot} style={{ background: "#ffab00" }} />
            <div className={styles.dot} style={{ background: "#4caf50" }} />
            <span style={{ marginLeft: "auto", fontSize: "12px", color: "#94A3B8" }}>AI Interview Room</span>
          </div>
          <div className={styles.mockChat}>
            <div className={`${styles.bubble} ${styles.aiBubble}`}>
              Tell me about a time you led a cross-functional team under tight deadlines. How did you prioritise?
            </div>
            <div className={`${styles.bubble} ${styles.userBubble}`}>
              During our Q4 product launch, I coordinated between engineering, design, and marketing...
            </div>
            <div className={styles.liveMetrics}>
              <span className={styles.metric}><Mic size={12} /> 142 WPM</span>
              <span className={styles.metric}><MessageSquare size={12} /> Confident</span>
              <span className={styles.metric} style={{ color: "#4caf50" }}>Score: 9.2/10</span>
            </div>
          </div>
          <div className={styles.liveTag}>
            <span className={styles.liveDot} /> LIVE AI Interview
          </div>
        </div>
      </section>

      {/* ── TRUSTED BY (NEW) ─────────────────────────────────────── */}
      <section className={`${styles.section} ${styles.reveal}`} style={{ paddingTop: 0, paddingBottom: 60 }}>
        <p className={styles.statLbl} style={{ marginBottom: 32, opacity: 0.6 }}>TRUSTED BY CANDIDATES FROM</p>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          gap: '60px', 
          flexWrap: 'wrap',
          opacity: 0.5,
          filter: 'grayscale(100%) brightness(1.5)'
        }}>
          {['Google', 'Amazon', 'Microsoft', 'Meta', 'Netflix', 'Spotify', 'Apple'].map(brand => (
            <span key={brand} style={{ fontSize: '20px', fontWeight: 800, letterSpacing: '-0.5px' }}>{brand}</span>
          ))}
        </div>
      </section>

      {/* ── STATS BAR ─────────────────────────────────────────────── */}
      <section className={styles.statsBar}>
        {stats.map((s, i) => (
          <div key={i} className={styles.statItem}>
            <span className={styles.statVal}>{s.value}</span>
            <span className={styles.statLbl}>{s.label}</span>
          </div>
        ))}
      </section>

      {/* ── FEATURES ──────────────────────────────────────────────── */}
      <section className={`${styles.section} ${styles.reveal}`}>
        <div className={styles.sectionLabel}>Features</div>
        <h2 className={styles.sectionTitle}>
          Complete AI Interview Preparation<br />
          <span className={styles.heroGradient}>50+ Powerful Features</span>
        </h2>
        <p className={styles.sectionSub}>
          Everything you need to ace any interview — from FAANG to startups — in one intelligent platform.
        </p>
        <div className={styles.featuresGrid}>
          {features.map((f, i) => (
            <div key={i} className={styles.featureCard}>
              <div className={styles.featureIcon} style={{ color: f.color, background: `${f.color}18` }}>
                {f.icon}
              </div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ──────────────────────────────────────────── */}
      <section className={`${styles.section} ${styles.howItWorks} ${styles.reveal}`}>
        <div className={styles.sectionLabel}>How It Works</div>
        <h2 className={styles.sectionTitle}>Interview Mastery in <span className={styles.heroGradient}>4 Simple Steps</span></h2>
        <div className={styles.stepsGrid}>
          {steps.map((s, i) => (
            <div key={i} className={styles.stepCard}>
              <div className={styles.stepNum}>{s.num}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── PRACTICE FORMATS ──────────────────────────────────────── */}
      <section className={`${styles.section} ${styles.reveal}`}>
        <div className={styles.sectionLabel}>Interview Formats</div>
        <h2 className={styles.sectionTitle}>Practice Every <span className={styles.heroGradient}>Interview Format</span></h2>
        <div className={styles.formatsGrid}>
          {[
            { icon: "🎤", label: "Audio Interview", sub: "Voice-only with tone analysis" },
            { icon: "📹", label: "Video Interview", sub: "Camera on with body language feedback" },
            { icon: "💬", label: "Text-Based", sub: "Write structured STAR answers" },
            { icon: "🧑‍🤝‍🧑", label: "Panel Interview", sub: "Multi-question panel simulation" },
            { icon: "💻", label: "Technical / Coding", sub: "Live coding + system design" },
            { icon: "📋", label: "Case Study", sub: "Business & consulting cases" },
          ].map((f, i) => (
            <div key={i} className={styles.formatCard}>
              <div className={styles.formatEmoji}>{f.icon}</div>
              <h4>{f.label}</h4>
              <p>{f.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── TESTIMONIALS ──────────────────────────────────────────── */}
      <section className={`${styles.section} ${styles.testimonialSection} ${styles.reveal}`}>
        <div className={styles.sectionLabel}>Testimonials</div>
        <h2 className={styles.sectionTitle}>
          Join <span className={styles.heroGradient}>100,000+</span> Successful Candidates
        </h2>
        <div className={styles.testimonialGrid}>
          {testimonials.map((t, i) => (
            <div key={i} className={styles.testimonialCard}>
              <div className={styles.stars}>
                {Array(t.stars).fill(0).map((_, si) => <Star key={si} size={16} fill="#FFAB00" color="#FFAB00" />)}
              </div>
              <p className={styles.testimonialText}>"{t.text}"</p>
              <div className={styles.testimonialAuthor}>
                <div className={styles.authorAvatar}>{t.name.charAt(0)}</div>
                <div>
                  <div className={styles.authorName}>{t.name}</div>
                  <div className={styles.authorRole}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── PRICING ───────────────────────────────────────────────── */}
      <section className={`${styles.section} ${styles.reveal}`} id="pricing">
        <div className={styles.sectionLabel}>Pricing</div>
        <h2 className={styles.sectionTitle}>
          Simple, Transparent <span className={styles.heroGradient}>Pricing</span>
        </h2>
        <p className={styles.sectionSub}>Start free. Upgrade when you're ready. No hidden fees.</p>
        <div className={styles.pricingGrid}>
          {pricingPlans.map((plan, i) => (
            <div key={i} className={`${styles.pricingCard} ${plan.highlight ? styles.pricingHighlight : ""}`}>
              {plan.badge && <div className={styles.pricingBadge}>{plan.badge}</div>}
              <div className={styles.planName}>{plan.name}</div>
              <div className={styles.planPrice}>
                {plan.price}<span className={styles.planPeriod}> {plan.period}</span>
              </div>
              <ul className={styles.planFeatures}>
                {plan.features.map((f, fi) => (
                  <li key={fi}><CheckCircle2 size={15} color={plan.highlight ? "#4caf50" : "#2196F3"} /> {f}</li>
                ))}
              </ul>
              <Link href={plan.href} className={plan.highlight ? styles.ctaPrimary : styles.ctaOutline}>
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ── FINAL CTA ─────────────────────────────────────────────── */}
      <section className={`${styles.finalCta} ${styles.reveal}`}>
        <div className={styles.finalCtaInner}>
          <h2>Start Your AI Interview Preparation Journey Today</h2>
          <p>Join 100,000+ candidates who mastered their skills. Instant access — no credit card needed.</p>
          <div className={styles.heroCtas}>
            <Link href="/interviews/start" className={styles.ctaPrimary}>
              <Play size={18} /> Start Free Practice
            </Link>
            <Link href="/dashboard" className={styles.ctaSecondary}>
              Go to Dashboard <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────────────────────── */}
      <footer className={styles.footer}>
        <div className={styles.footerTop}>
          <div className={styles.footerBrand}>
            <Image 
              src="/brand/logo.png" 
              alt="InterviewMock.ai" 
              width={180} 
              height={50} 
              style={{ borderRadius: 8, height: '40px', width: 'auto' }} 
            />
            <span>InterviewMock.ai</span>
          </div>
          <div className={styles.footerLinks}>
            <div className={styles.footerGroup}>
              <h5>Product</h5>
              <Link href="/interviews/start">AI Interview</Link>
              <Link href="/practice">Practice & Learning</Link>
              <Link href="/resume">AI Resume Builder</Link>
              <Link href="/dashboard">Dashboard</Link>
            </div>
            <div className={styles.footerGroup}>
              <h5>Company</h5>
              <Link href="#">About Us</Link>
              <Link href="#">Blog</Link>
              <Link href="#">Careers</Link>
              <Link href="#">Contact</Link>
            </div>
            <div className={styles.footerGroup}>
              <h5>Legal</h5>
              <Link href="#">Privacy Policy</Link>
              <Link href="#">Terms of Service</Link>
              <Link href="#">GDPR</Link>
            </div>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <span>© 2026 InterviewMock.ai — All rights reserved.</span>
          <div className={styles.footerBadges}>
            <span className={styles.footerBadge}><Shield size={12} /> SSL Secured</span>
            <span className={styles.footerBadge}><Users size={12} /> GDPR Compliant</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
