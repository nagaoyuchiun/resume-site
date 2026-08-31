import {
  ArrowDownRight,
  ArrowUpRight,
  Blocks,
  Braces,
  CloudCog,
  Database,
  GitFork,
  Layers3,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";

export const dynamic = "force-static";

const experiences = [
  {
    period: "2025.07 — PRESENT",
    company: "元威資訊科技",
    role: "系統分析師",
    summary:
      "參與銀行新一代金流收付系統，從需求訪談、業務規則整理，到系統規格、API Contract 與資料模型交叉驗證。",
    points: ["需求與規格設計", "系統邊界與例外流程", "資料模型與批次稽核"],
    accent: "mint",
  },
  {
    period: "2024.10 — 2025.07",
    company: "緯創軟體",
    role: "資深軟體工程師／Tech Lead",
    summary:
      "主導企業會議室平台的架構調整與功能拆解，整合 Outlook，並透過 GitLab 與 Kubernetes 建立交付流程。",
    points: ["Angular + .NET", "技術拆解與 Code Review", "CI/CD 與容器部署"],
    accent: "cyan",
  },
  {
    period: "2018.07 — 2024.10",
    company: "多項企業系統專案",
    role: "全端／後端工程師",
    summary:
      "累積 ERP、內部平台與企業應用開發經驗，涵蓋新功能、既有系統維護、架構重整與 SQL 效能改善。",
    points: ["企業應用開發", "系統重構", "資料庫效能優化"],
    accent: "magenta",
  },
];

const skillGroups = [
  {
    icon: Braces,
    index: "A1",
    title: "應用開發",
    items: [".NET / EF Core / Dapper", "Angular / Vue / React", "TypeScript / REST API"],
  },
  {
    icon: Layers3,
    index: "A2",
    title: "架構與分析",
    items: ["需求訪談與規格設計", "DDD / SOLID / 分層架構", "跨系統整合與例外流程"],
  },
  {
    icon: Database,
    index: "A3",
    title: "資料與可靠性",
    items: ["SQL Server / PostgreSQL / MySQL", "資料模型與完整性", "SQL 分析與效能優化"],
  },
  {
    icon: CloudCog,
    index: "A4",
    title: "工程交付",
    items: ["CI/CD / Docker / Kubernetes", "Azure / Cloudflare / IIS / Nginx", "Codex / Copilot 協作流程"],
  },
];

const principles = [
  {
    number: "01",
    icon: Workflow,
    title: "先釐清系統邊界",
    text: "把角色、狀態、資料流與例外情境說清楚，再開始設計實作。",
  },
  {
    number: "02",
    icon: ShieldCheck,
    title: "讓規格可以被驗證",
    text: "保持需求、畫面、API 與資料模型之間的追溯關係，降低交付落差。",
  },
  {
    number: "03",
    icon: Sparkles,
    title: "讓 AI 放大工程判斷",
    text: "用 AI 加速盤點、文件與檢查，但由人負責邊界、風險與最終決策。",
  },
];

export default function Home() {
  return (
    <main>
      <a className="skip-link" href="#content">跳至主要內容</a>
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />

      <header className="site-header shell">
        <a className="brand" href="#top" aria-label="回到首頁">
          <span className="brand-mark">YZ</span>
          <span className="brand-copy">
            <strong>鄭宇呈</strong>
            <small>SYSTEMS × ENGINEERING</small>
          </span>
        </a>
        <nav aria-label="主要導覽">
          <a href="#experience">經歷</a>
          <a href="#project">專案</a>
          <a href="#skills">能力</a>
        </nav>
        <a className="header-link" href="https://github.com/nagaoyuchiun" target="_blank" rel="noreferrer">
          GITHUB <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </header>

      <section className="hero shell" id="top">
        <div className="hero-copy" id="content">
          <p className="eyebrow"><span className="signal-dot" /> 7+ YEARS / SYSTEM ANALYSIS / FULL-STACK</p>
          <h1>
            把複雜需求，
            <span>整理成可以實作、驗證</span>
            與持續演進的系統。
          </h1>
          <p className="hero-lead">
            我是鄭宇呈，橫跨系統分析、架構設計與工程實作。擅長在業務需求、資料模型與開發團隊之間建立共同語言，讓設計不只停在文件。
          </p>
          <div className="hero-actions">
            <a className="primary-action" href="#project">查看代表專案 <ArrowDownRight size={18} aria-hidden="true" /></a>
            <a className="text-action" href="#experience">瀏覽工作經歷</a>
          </div>
        </div>

        <div className="hero-console" aria-label="個人能力摘要">
          <div className="console-topline"><span>PROFILE_SIGNAL</span><span className="live">ACTIVE</span></div>
          <div className="orbit" aria-hidden="true">
            <div className="orbit-ring ring-a" /><div className="orbit-ring ring-b" />
            <div className="orbit-core">YZ</div><span className="orbit-node node-a" /><span className="orbit-node node-b" />
          </div>
          <div className="console-grid">
            <div><span>FOCUS</span><strong>系統分析 × 架構</strong></div>
            <div><span>STACK</span><strong>.NET × Web</strong></div>
            <div><span>MODE</span><strong>AI 協作開發</strong></div>
            <div><span>BASED IN</span><strong>TAIWAN</strong></div>
          </div>
          <div className="equalizer" aria-hidden="true">
            {[34, 58, 46, 80, 64, 92, 52, 76, 38, 68, 48, 84].map((height, index) => (
              <span key={index} style={{ height: `${height}%` }} />
            ))}
          </div>
        </div>
      </section>

      <section className="marquee" aria-label="核心專長">
        <div>
          <span>SYSTEM ANALYSIS</span><i>✦</i><span>ARCHITECTURE</span><i>✦</i>
          <span>DATA MODELING</span><i>✦</i><span>FULL-STACK</span><i>✦</i>
          <span>AI-ASSISTED DELIVERY</span><i>✦</i>
        </div>
      </section>

      <section className="section shell" id="experience">
        <div className="section-heading">
          <p className="section-code">01 / EXPERIENCE</p>
          <h2>從工程現場走向<br />系統全貌。</h2>
          <p>不是離開實作，而是把實作經驗帶進需求、設計與技術決策。</p>
        </div>
        <div className="timeline">
          {experiences.map((item) => (
            <article className={`timeline-item accent-${item.accent}`} key={item.period}>
              <div className="timeline-period">{item.period}</div>
              <div className="timeline-main">
                <div className="timeline-title"><h3>{item.role}</h3><span>{item.company}</span></div>
                <p>{item.summary}</p>
                <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="project-section" id="project">
        <div className="shell">
          <div className="section-heading project-heading">
            <p className="section-code">02 / SELECTED PROJECT</p>
            <h2>從一次聚餐，<br />長成一套服務。</h2>
            <p>需求真的發生，系統才開始演進。這個 Side Project 記錄了我如何逐步處理身分、資料、流程與安全邊界。</p>
          </div>
          <article className="project-card">
            <div className="project-intro">
              <div className="project-kicker"><Blocks size={18} aria-hidden="true" /> NAMBA_REPORT</div>
              <h3>難波眾聚餐報名與<br />登錄資料管理站</h3>
              <p>從 Google 表單與人數觀測站開始，迭代成整合 Discord 登入、圖片上傳、截止規則與後台管理的報名服務。</p>
              <a className="primary-action project-link" href="https://github.com/nagaoyuchiun/namba_report" target="_blank" rel="noreferrer">
                <GitFork size={18} aria-hidden="true" /> 查看 GitHub <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
            <div className="project-evolution">
              <p className="micro-label">EVOLUTION_LOG</p>
              <ol>
                <li><span>01</span><strong>Google Form</strong><small>最初的報名入口</small></li>
                <li><span>02</span><strong>Public Dashboard</strong><small>人數與名單觀測</small></li>
                <li><span>03</span><strong>Discord Identity</strong><small>身分連結與圖片上傳</small></li>
                <li><span>04</span><strong>Deadline Rules</strong><small>明確定義截止後行為</small></li>
                <li><span>05</span><strong>Cloudflare Worker</strong><small>支援 API 與 POST 流程</small></li>
              </ol>
            </div>
            <div className="project-architecture">
              <p className="micro-label">SYSTEM_MAP</p>
              <div className="system-map">
                <div className="system-node"><span>01</span><strong>Native JS</strong><small>UI</small></div><i>→</i>
                <div className="system-node focus"><span>02</span><strong>Cloudflare</strong><small>API / Auth</small></div><i>→</i>
                <div className="system-node"><span>03</span><strong>Apps Script</strong><small>Data Adapter</small></div><i>→</i>
                <div className="system-node"><span>04</span><strong>Sheets</strong><small>Storage</small></div>
              </div>
              <div className="project-notes">
                <div><ShieldCheck size={19} /><span>公私資料邊界、CSRF、簽章與圖片驗證</span></div>
                <div><CloudCog size={19} /><span>Secrets 於部署時注入 Cloudflare 環境變數</span></div>
                <div><Workflow size={19} /><span>報名、付款、候補與通知流程逐步演進</span></div>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="section shell" id="skills">
        <div className="section-heading compact-heading">
          <p className="section-code">03 / CAPABILITIES</p><h2>完整交付，<br />不只寫完功能。</h2>
        </div>
        <div className="skills-grid">
          {skillGroups.map(({ icon: Icon, index, title, items }) => (
            <article className="skill-card" key={index}>
              <div className="skill-top"><span>{index}</span><Icon size={24} aria-hidden="true" /></div>
              <h3>{title}</h3><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      <section className="principles-section">
        <div className="shell principles-layout">
          <div className="section-heading compact-heading">
            <p className="section-code">04 / HOW I WORK</p><h2>把判斷留在<br />重要的地方。</h2>
          </div>
          <div className="principles-list">
            {principles.map(({ number, icon: Icon, title, text }) => (
              <article key={number}>
                <span className="principle-number">{number}</span><Icon aria-hidden="true" />
                <div><h3>{title}</h3><p>{text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="footer shell">
        <div>
          <p className="section-code">NEXT SIGNAL</p>
          <h2>如果你正在處理一個<br />複雜但值得做好的系統，<br /><span>我們可以聊聊。</span></h2>
        </div>
        <a className="footer-contact" href="https://github.com/nagaoyuchiun" target="_blank" rel="noreferrer">
          <span><GitFork size={22} /> GITHUB</span><ArrowUpRight size={34} />
        </a>
        <div className="footer-bottom">
          <span>鄭宇呈 / YU-CHENG CHENG</span><span>DESIGNED WITH SYSTEMS IN MIND — 2026</span>
        </div>
      </footer>
    </main>
  );
}
