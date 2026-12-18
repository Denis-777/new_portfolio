import { ArrowUpRight, Check } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import type { Project } from "@/lib/portfolio-data";
import { ProjectVisual } from "./project-visual";

export function ProjectDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  return (
    <Dialog open={project !== null} onOpenChange={(open) => { if (!open) onClose(); }}>
      <DialogContent className="max-h-[90vh] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto rounded-2xl border-border bg-card p-0 sm:rounded-3xl">
        {project && (
          <div>
            <ProjectVisual type={project.visual} className="min-h-[280px] rounded-none border-0 border-b border-border sm:min-h-[380px]" />
            <div className="p-6 sm:p-10">
              <DialogHeader className="text-left">
                <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-primary">
                  <span>{project.liveUrl ? "Live project" : "Concept case study"}</span><span className="text-muted-foreground">{project.year}</span>
                </div>
                <DialogTitle className="mt-3 font-display text-4xl font-medium tracking-[-0.04em] sm:text-5xl">{project.title}</DialogTitle>
                <DialogDescription className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">{project.summary}</DialogDescription>
              </DialogHeader>
              <div className="mt-8 grid gap-8 border-t border-border pt-8 md:grid-cols-3">
                <div><h3 className="font-mono text-xs uppercase tracking-widest text-primary">The challenge</h3><p className="mt-3 text-sm leading-7 text-muted-foreground">{project.challenge}</p></div>
                <div><h3 className="font-mono text-xs uppercase tracking-widest text-primary">The solution</h3><p className="mt-3 text-sm leading-7 text-muted-foreground">{project.solution}</p></div>
                <div><h3 className="font-mono text-xs uppercase tracking-widest text-primary">The outcome</h3><p className="mt-3 text-sm leading-7 text-muted-foreground">{project.outcome}</p></div>
              </div>
              <div className="mt-8 grid gap-6 rounded-2xl bg-background p-5 sm:grid-cols-2 sm:p-6">
                <div>
                  <h3 className="text-sm font-semibold">Scope of work</h3>
                  <ul className="mt-4 space-y-3">
                    {project.deliverables.map((item) => <li key={item} className="flex items-center gap-3 text-sm text-muted-foreground"><Check className="h-4 w-4 shrink-0 text-primary" />{item}</li>)}
                  </ul>
                </div>
                <div>
                  <h3 className="text-sm font-semibold">Technology</h3>
                  <div className="mt-4 flex flex-wrap gap-2">{project.stack.map((item) => <span key={item} className="rounded-full border border-border px-3 py-1.5 font-mono text-xs text-muted-foreground">{item}</span>)}</div>
                  <div className="mt-6 flex flex-col items-start gap-4">
                    {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">Visit live website <ArrowUpRight className="h-4 w-4" /></a>}
                    <a href="#contact" onClick={onClose} className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">Build something similar <ArrowUpRight className="h-4 w-4" /></a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
