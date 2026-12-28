export type UpAxis = "y" | "z";

export interface ProjectSettings {
  /** Total size of the workspace grid. */
  workspaceSize: number;
  /** Size of each grid square. */
  segmentSize: number;
  /** Which axis points up in the workspace. */
  upAxis: UpAxis;
}

export interface Project {
  id: string;
  name: string;
  /** ISO date string of the last edit. */
  updatedAt: string;
  /** ISO date string of creation. */
  createdAt: string;
  /** Thumbnail image URL. `null` until the project has a preview. */
  thumbnailUrl: string | null;
  settings: ProjectSettings;
}

export type ProjectSort = "recent" | "name";

export interface ProjectQuery {
  search?: string;
  sort?: ProjectSort;
  /** 1-based page number. */
  page?: number;
  pageSize?: number;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

export interface CreateProjectInput {
  name: string;
  settings: ProjectSettings;
}
