import { create } from "zustand";

import { CAMERA_VIEWS } from "../constants";
import type {
  CameraView,
  CubeRotation,
  DisplayModeId,
  SaveStatus,
  SelectionMode,
  SelectionToolId,
} from "../types";

interface EditorState {
  activeTool: string | null;
  selectionMode: SelectionMode;
  selectionTool: SelectionToolId;
  displayMode: DisplayModeId;
  isPanelOpen: boolean;
  camera: CubeRotation;
  /** True while the camera should ease to its new angle (false while dragging). */
  animateCamera: boolean;
  saveStatus: SaveStatus;
  credits: number;
  objectCount: number;
  /** Save the project on its own every `autoSaveMinutes`. */
  autoSave: boolean;
  autoSaveMinutes: number;
}

interface EditorActions {
  toggleTool: (toolId: string) => void;
  setSelectionMode: (mode: SelectionMode) => void;
  setSelectionTool: (tool: SelectionToolId) => void;
  setDisplayMode: (mode: DisplayModeId) => void;
  setPanelOpen: (open: boolean) => void;
  goToView: (view: CameraView) => void;
  rotateCamera: (rotation: CubeRotation) => void;
  setAutoSave: (on: boolean) => void;
  setAutoSaveMinutes: (minutes: number) => void;
}

/**
 * UI state of the editor shell.
 * The 3D engine stays outside React; it reads from and writes to this store.
 */
export const useEditorStore = create<EditorState & EditorActions>()((set) => ({
  activeTool: null,
  selectionMode: "face",
  selectionTool: "lasso",
  displayMode: "solid",
  isPanelOpen: true,
  camera: CAMERA_VIEWS.home,
  animateCamera: true,
  saveStatus: "saved",
  credits: 0,
  objectCount: 0,
  autoSave: true,
  autoSaveMinutes: 1,

  toggleTool: (toolId) =>
    set((state) => ({ activeTool: state.activeTool === toolId ? null : toolId })),
  setSelectionMode: (selectionMode) => set({ selectionMode }),
  setSelectionTool: (selectionTool) => set({ selectionTool }),
  setDisplayMode: (displayMode) => set({ displayMode }),
  setPanelOpen: (isPanelOpen) => set({ isPanelOpen }),
  goToView: (view) => set({ camera: CAMERA_VIEWS[view], animateCamera: true }),
  rotateCamera: ({ x, y }) =>
    set({ camera: { x: Math.max(-90, Math.min(90, x)), y }, animateCamera: false }),
  setAutoSave: (autoSave) => set({ autoSave }),
  setAutoSaveMinutes: (autoSaveMinutes) => set({ autoSaveMinutes }),
}));
