import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Braces, Check, Code2, Database, Layers3, MousePointer2, PlugZap, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { ProjectVisual } from "@/components/portfolio/project-visual";
import { ProjectDialog } from "@/components/portfolio/project-dialog";
import { ContactForm } from "@/components/portfolio/contact-form";
import { faqs, processSteps, projects, services, skillGroups, type Project } from "@/lib/portfolio-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Denis — Laravel, React & WordPress Developer" },
      { name: "description", content: "Freelance web developer with 5 years of experience in Laravel, React, WordPress, WooCommerce, API integrations and responsive frontend development." },
      { property: "og:title", content: "Denis — Freelance Web Developer" },
      { property: "og:description", content: "I build reliable web applications, WordPress websites and eCommerce experiences from idea to launch." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PortfolioPage,
});

const serviceIcons = [Code2, Layers3, PlugZap];
const stack = ["Laravel", "React", "WordPress", "WooCommerce", "PHP", "MySQL", "JavaScript", "Elementor"];

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
      <p className="section-eyebrow"><span />{eyebrow}</p>
      <div>
        <h2 className="section-title">{title}</h2>
        {text && <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">{text}</p>}
      </div>
    </div>
  );
}

function CodeWindow() {
  return (
    <div className="hero-code-wrap">
      <div className="hero-orbit" aria-hidden="true"><span /><span /><span /></div>
      <div className="code-window">
        <div className="code-topbar">
          <div className="flex gap-1.5" aria-hidden="true"><span className="visual-dot" /><span className="visual-dot" /><span className="visual-dot" /></div>
          <span className="font-mono text-[10px] text-muted-foreground">developer.php</span>
          <Braces className="h-4 w-4 text-primary" />
        </div>
        <div className="code-tabs"><span className="code-tab-active">profile.php</span><span>stack.ts</span></div>
        <div className="code-body" aria-label="Code sample describing Denis">
          <div><span className="code-line">01</span><span className="text-warm">&lt;?php</span></div>
          <div><span className="code-line">02</span>&nbsp;</div>
          <div><span className="code-line">03</span><span className="text-primary">class</span> <span className="text-foreground">Developer</span> <span className="text-muted-foreground">{'{'}</span></div>
          <div><span className="code-line">04</span>&nbsp;&nbsp;<span className="text-primary">public string</span> $name = <span className="text-warm">'Denis'</span>;</div>
          <div><span className="code-line">05</span>&nbsp;&nbsp;<span className="text-primary">public int</span> $experience = <span className="text-warm">5</span>;</div>
          <div><span className="code-line">06</span>&nbsp;</div>
          <div><span className="code-line">07</span>&nbsp;&nbsp;<span className="text-primary">public array</span> $stack = [</div>
          <div><span className="code-line">08</span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-warm">'Laravel'</span>, <span className="text-warm">'React'</span>,</div>
          <div><span className="code-line">09</span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-warm">'WordPress'</span>, <span className="text-warm">'PHP'</span>,</div>
          <div><span className="code-line">10</span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-warm">'MySQL'</span>, <span className="text-warm">'JavaScript'</span>,</div>
          <div><span className="code-line">11</span>&nbsp;&nbsp;];</div>
          <div><span className="code-line">12</span>&nbsp;</div>
          <div><span className="code-line">13</span>&nbsp;&nbsp;<span className="text-primary">public function</span> <span className="text-foreground">build</span>(): <span className="text-primary">string</span></div>
          <div><span className="code-line">14</span>&nbsp;&nbsp;<span className="text-muted-foreground">{'{'}</span></div>
          <div><span className="code-line">15</span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-primary">return</span> <span className="text-warm">'ideas → working products'</span>;</div>
          <div><span className="code-line">16</span>&nbsp;&nbsp;<span className="text-muted-foreground">{'}'}</span></div>
          <div><span className="code-line">17</span><span className="text-muted-foreground">{'}'}</span><span className="code-cursor" /></div>
        </div>
        <div className="code-status"><span><span className="status-pulse" /> Ready to build</span><span>UTF-8 &nbsp; PHP 8+</span></div>
      </div>
      <div className="hero-float-card">
        <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground"><Sparkles className="h-5 w-5" /></span><div><p className="text-xs text-muted-foreground">From design to deployment</p><p className="mt-0.5 text-sm font-semibold">One reliable partner</p></div></div>
      </div>
    </div>
  );
}

function PortfolioPage() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div id="top" className="min-h-screen overflow-hidden bg-background text-foreground">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <SiteHeader />
      <main id="main-content">
        <section className="site-grid relative pt-[76px]">
          <div className="hero-glow" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-[1440px] items-center gap-14 px-5 pb-20 pt-16 sm:px-8 sm:pt-24 lg:grid-cols-[1.05fr_.95fr] lg:px-12 lg:pb-28 lg:pt-28">
            <div className="relative z-10">
              <div className="availability-pill"><span className="status-pulse" />Available for freelance projects</div>
              <h1 className="hero-title mt-7">Websites engineered to <span className="text-primary">move business</span> forward.</h1>
              <p className="mt-7 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">I'm Denis, a freelance web developer with <strong className="font-medium text-foreground">5 years of experience</strong> turning ideas and designs into fast, reliable digital products.</p>
              <div className="mt-9 flex flex-col gap-3 min-[440px]:flex-row">
                <a href="#work" className="button-primary">Explore my work <ArrowDown className="h-4 w-4" /></a>
                <a href="#contact" className="button-secondary">Start a project <ArrowUpRight className="h-4 w-4" /></a>
              </div>
              <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-border pt-6">
                <div><p className="font-display text-3xl font-medium">05<span className="text-primary">+</span></p><p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Years of experience</p></div>
                <div><p className="font-display text-3xl font-medium">07<span className="text-primary">+</span></p><p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Core technologies</p></div>
                <div><p className="font-display text-3xl font-medium">360<span className="text-primary">°</span></p><p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">From idea to launch</p></div>
              </div>
            </div>
            <CodeWindow />
          </div>
          <div className="border-y border-border bg-card/50">
            <div className="mx-auto flex max-w-[1440px] items-center px-5 sm:px-8 lg:px-12">
              <p className="hidden shrink-0 border-r border-border py-5 pr-8 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground lg:block">My everyday toolkit</p>
              <div className="flex flex-1 flex-wrap items-center justify-between gap-x-5 gap-y-3 py-5 lg:pl-8">
                {stack.map((item, index) => <span key={item} className="flex items-center gap-4 font-display text-sm font-semibold text-muted-foreground sm:text-base">{item}{index < stack.length - 1 && <span className="hidden h-1 w-1 rounded-full bg-primary/60 xl:block" />}</span>)}
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="page-section scroll-mt-20">
          <SectionHeading eyebrow="What I do" title="Technical thinking. Human-centered results." text="From a focused landing page to a complex web application, I build solutions that are maintainable behind the scenes and effortless for people to use." />
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-3">
            {services.map((service, index) => {
              const Icon = serviceIcons[index] ?? Code2;
              return (
                <article key={service.title} className="service-card">
                  <div className="flex items-start justify-between"><span className="grid h-12 w-12 place-items-center rounded-xl bg-secondary text-primary"><Icon className="h-5 w-5" /></span><span className="font-mono text-xs text-muted-foreground">/{service.number}</span></div>
                  <h3 className="mt-8 font-display text-2xl font-semibold leading-tight">{service.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-muted-foreground">{service.description}</p>
                  <ul className="mt-7 space-y-3 border-t border-border pt-6">{service.items.map((item) => <li key={item} className="flex items-center gap-3 text-sm"><Check className="h-4 w-4 text-primary" />{item}</li>)}</ul>
                </article>
              );
            })}
          </div>
        </section>

        <section id="work" className="page-section scroll-mt-20 border-t border-border">
          <SectionHeading eyebrow="Selected work" title="From working stores to tailored web apps." text="A live WooCommerce project, plus two concept case studies showing how I approach web applications and design-led WordPress builds." />
          <div className="mt-14 space-y-20">
            {projects.map((project, index) => (
              <article key={project.id} className="group grid items-center gap-7 lg:grid-cols-12 lg:gap-12">
                <button type="button" onClick={() => setSelectedProject(project)} className={cnProjectVisual(index)} aria-label={`Open ${project.title} case study`}>
                  <ProjectVisual type={project.visual} />
                </button>
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.14em] text-primary"><span>{project.number}</span><span className="h-px w-8 bg-primary/50" /><span>{project.category}</span></div>
                  <h3 className="mt-5 font-display text-4xl font-medium tracking-[-0.04em] sm:text-5xl">{project.title}</h3>
                  <p className="mt-5 text-base leading-7 text-muted-foreground">{project.summary}</p>
                  <div className="mt-6 flex flex-wrap gap-2">{project.stack.slice(0, 4).map((item) => <span key={item} className="rounded-full border border-border px-3 py-1.5 font-mono text-[11px] text-muted-foreground">{item}</span>)}</div>
                  <button type="button" onClick={() => setSelectedProject(project)} className="mt-8 inline-flex items-center gap-3 text-sm font-semibold text-foreground transition-colors hover:text-primary">{project.liveUrl ? "View project details" : "View concept case study"}<span className="grid h-9 w-9 place-items-center rounded-full border border-border transition-all group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground"><ArrowUpRight className="h-4 w-4" /></span></button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="border-y border-border bg-card/40">
          <div className="page-section">
            <SectionHeading eyebrow="Expertise & approach" title="Broad stack. One standard: work that holds up." />
            <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
              <div>
                <p className="text-lg leading-8 text-muted-foreground">I work across the full web development cycle — from database structure and APIs to responsive interfaces and the final details that make a site feel right.</p>
                <p className="mt-5 text-lg leading-8 text-muted-foreground">My background in both custom development and WordPress means I can choose the right level of complexity for your project, not force every idea into the same tool.</p>
                <div className="mt-8 flex items-center gap-3 text-sm text-primary"><MousePointer2 className="h-4 w-4" />Precise from Figma & Photoshop to browser</div>
              </div>
              <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
                {skillGroups.map((group) => <div key={group.label} className="bg-background p-6 sm:p-7"><h3 className="font-mono text-xs uppercase tracking-[0.16em] text-primary">{group.label}</h3><ul className="mt-5 space-y-3">{group.skills.map((skill) => <li key={skill} className="flex items-center justify-between gap-3 text-sm"><span>{skill}</span><ArrowRight className="h-3.5 w-3.5 text-muted-foreground" /></li>)}</ul></div>)}
              </div>
            </div>
          </div>
        </section>

        <section id="process" className="page-section scroll-mt-20">
          <SectionHeading eyebrow="How we work" title="Clear steps. No black box." text="A straightforward process keeps decisions visible, feedback useful and the final result aligned with your goals." />
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => <article key={step.number} className="process-card"><span className="font-display text-5xl font-medium text-primary/25">{step.number}</span><div className="mt-8 h-px w-full bg-border"><div className="h-px w-1/3 bg-primary" /></div><h3 className="mt-6 font-display text-2xl font-semibold">{step.title}</h3><p className="mt-3 text-sm leading-7 text-muted-foreground">{step.text}</p></article>)}
          </div>
        </section>

        <section className="border-y border-border bg-card/40">
          <div className="page-section grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
            <div><p className="section-eyebrow"><span />Good to know</p><h2 className="mt-5 max-w-sm font-display text-4xl font-medium leading-tight tracking-[-0.04em] sm:text-5xl">Questions, answered plainly.</h2><Database className="mt-10 h-10 w-10 text-primary/40" strokeWidth={1.2} /></div>
            <div className="divide-y divide-border border-y border-border">
              {faqs.map((faq, index) => <details key={faq.question} className="faq-item" open={index === 0}><summary><span className="mr-4 font-mono text-xs text-primary">0{index + 1}</span><span>{faq.question}</span><span className="faq-plus" /></summary><p>{faq.answer}</p></details>)}
            </div>
          </div>
        </section>

        <section id="contact" className="page-section scroll-mt-20">
          <div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
            <div>
              <p className="section-eyebrow"><span />Start a conversation</p>
              <h2 className="mt-6 font-display text-5xl font-medium leading-[1.02] tracking-[-0.05em] sm:text-6xl">Have an idea?<br /><span className="text-primary">Let's make it work.</span></h2>
              <p className="mt-6 max-w-md text-base leading-8 text-muted-foreground">Tell me what you're building, what is getting in the way and where you want to go. I'll bring the technical perspective.</p>
              <div className="mt-9 rounded-2xl border border-dashed border-border p-5">
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Direct contact</p>
                <a href="mailto:polygraphia@i.ua" className="mt-2 inline-flex items-center gap-2 break-all text-lg font-semibold text-foreground transition-colors hover:text-primary">polygraphia@i.ua<ArrowUpRight className="h-4 w-4 shrink-0" /></a>
                <p className="mt-2 text-xs leading-5 text-muted-foreground">For project enquiries, collaborations and questions.</p>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 py-8 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
          <a href="#top" className="flex items-center gap-3"><span className="grid h-8 w-8 place-items-center rounded-lg bg-primary font-display font-bold text-primary-foreground">D/</span><span className="text-sm font-semibold">Denis — Web Developer</span></a>
          <p className="text-xs leading-5 text-muted-foreground">Designed & built with care. © 2026 Denis.</p>
          <a href="#top" className="inline-flex items-center gap-2 text-xs font-semibold text-primary">Back to top <ArrowUpRight className="h-4 w-4" /></a>
        </div>
      </footer>
      <ProjectDialog project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}

function cnProjectVisual(index: number) {
  return `text-left lg:col-span-7 ${index % 2 === 1 ? "lg:order-2" : ""}`;
}
