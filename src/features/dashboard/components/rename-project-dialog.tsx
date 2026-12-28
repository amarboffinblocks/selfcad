"use client";

import { useId, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import type { Project } from "@/types";

interface RenameProjectDialogProps {
  project: Project | null;
  onOpenChange: (open: boolean) => void;
  onRename: (project: Project, name: string) => Promise<void>;
}

export function RenameProjectDialog({ project, onOpenChange, onRename }: RenameProjectDialogProps) {
  return (
    <Dialog open={!!project} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        {project && (
          // keyed so the form resets for every project
          <RenameForm
            key={project.id}
            project={project}
            onCancel={() => onOpenChange(false)}
            onRename={async (name) => {
              await onRename(project, name);
              onOpenChange(false);
            }}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}

interface RenameFormProps {
  project: Project;
  onCancel: () => void;
  onRename: (name: string) => Promise<void>;
}

function RenameForm({ project, onCancel, onRename }: RenameFormProps) {
  const inputId = useId();
  const [name, setName] = useState(project.name);
  const [isSaving, setIsSaving] = useState(false);

  const trimmed = name.trim();
  const canSave = trimmed.length > 0 && trimmed !== project.name && !isSaving;

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!canSave) return;
    setIsSaving(true);
    try {
      await onRename(trimmed);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <DialogHeader>
        <DialogTitle>Rename project</DialogTitle>
        <DialogDescription>Give your project a name you&apos;ll recognise.</DialogDescription>
      </DialogHeader>
      <DialogBody className="flex flex-col gap-2">
        <label htmlFor={inputId} className="text-sm font-semibold">
          Project name
        </label>
        <Input
          id={inputId}
          value={name}
          autoFocus
          maxLength={80}
          onChange={(event) => setName(event.target.value)}
        />
      </DialogBody>
      <DialogFooter className="justify-end">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={!canSave}>
          {isSaving ? "Saving…" : "Save"}
        </Button>
      </DialogFooter>
    </form>
  );
}
