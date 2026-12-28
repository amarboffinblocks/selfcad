"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Project } from "@/types";

interface DeleteProjectDialogProps {
  project: Project | null;
  onOpenChange: (open: boolean) => void;
  onDelete: (project: Project) => Promise<void>;
}

export function DeleteProjectDialog({ project, onOpenChange, onDelete }: DeleteProjectDialogProps) {
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleDelete() {
    if (!project) return;
    setIsDeleting(true);
    try {
      await onDelete(project);
      onOpenChange(false);
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <Dialog open={!!project} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md" showCloseButton={false}>
        <DialogHeader className="border-b-0 pb-0">
          <DialogTitle>Delete project?</DialogTitle>
        </DialogHeader>
        <DialogBody className="pt-3">
          <p className="text-[15px] text-muted-foreground">
            <strong className="font-semibold text-foreground">{project?.name}</strong> will be
            deleted permanently. This can&apos;t be undone.
          </p>
        </DialogBody>
        <DialogFooter className="justify-end">
          <Button variant="secondary" onClick={() => onOpenChange(false)} disabled={isDeleting}>
            Cancel
          </Button>
          <Button variant="destructive" onClick={handleDelete} disabled={isDeleting}>
            {isDeleting ? "Deleting…" : "Delete project"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
