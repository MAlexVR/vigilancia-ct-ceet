"use client";

import { AREAS, isReady } from "@/areas/registry";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AllAuthorsModal({ open, onOpenChange }: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg max-h-[85vh] flex flex-col p-0 gap-0 overflow-hidden">
        <DialogHeader className="px-5 py-4 border-b bg-muted/20">
          <DialogTitle className="text-xl text-sena-blue">Autores</DialogTitle>
          <DialogDescription>Autores y coautores de cada vigilancia</DialogDescription>
        </DialogHeader>
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {AREAS.filter(isReady).map((area) => (
            <section key={area.id} className="rounded-xl border p-3 border-l-4" style={{ borderLeftColor: area.accent }}>
              <h3 className="font-bold text-sena-blue">{area.name}</h3>
              {area.content.authors.map((group) => (
                <div key={group.title} className="mt-2">
                  <p className="text-xs font-semibold text-sena-green">{group.title}</p>
                  {group.lines.map((line) => (
                    <p key={line} className="text-xs text-sena-gray-dark">{line}</p>
                  ))}
                </div>
              ))}
            </section>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
