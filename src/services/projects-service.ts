import { PROJECTS_PAGE_SIZE } from "@/config/defaults";
import type { CreateProjectInput, PaginatedResult, Project, ProjectQuery } from "@/types";

import { apiRequest, isEmptyDemo, mockDelay, USE_MOCKS } from "./api-client";
import { mockProjects } from "./mocks/projects.mock";

let mockStore: Project[] = [...mockProjects];

function sortProjects(projects: Project[], sort: ProjectQuery["sort"]): Project[] {
  const copy = [...projects];
  if (sort === "name") return copy.sort((a, b) => a.name.localeCompare(b.name));
  return copy.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export const projectsService = {
  async list(query: ProjectQuery = {}): Promise<PaginatedResult<Project>> {
    const { search = "", sort = "recent", page = 1, pageSize = PROJECTS_PAGE_SIZE } = query;

    if (!USE_MOCKS) {
      return apiRequest<PaginatedResult<Project>>("/projects", {
        query: { search, sort, page, pageSize },
      });
    }

    await mockDelay();
    const source = isEmptyDemo() ? [] : mockStore;
    const term = search.trim().toLowerCase();
    const filtered = term
      ? source.filter((project) => project.name.toLowerCase().includes(term))
      : source;
    const sorted = sortProjects(filtered, sort);
    const end = page * pageSize;

    return {
      items: sorted.slice(0, end),
      total: sorted.length,
      page,
      pageSize,
      hasMore: end < sorted.length,
    };
  },

  /** Total number of projects the user owns (ignores search). */
  async count(): Promise<number> {
    if (!USE_MOCKS) {
      const { total } = await apiRequest<{ total: number }>("/projects/count");
      return total;
    }

    await mockDelay(150);
    return isEmptyDemo() ? 0 : mockStore.length;
  },

  async get(id: string): Promise<Project | null> {
    if (!USE_MOCKS) return apiRequest<Project>(`/projects/${id}`);

    await mockDelay(150);
    return mockStore.find((project) => project.id === id) ?? null;
  },

  async create(input: CreateProjectInput): Promise<Project> {
    if (!USE_MOCKS) return apiRequest<Project>("/projects", { method: "POST", body: input });

    await mockDelay();
    const now = new Date().toISOString();
    const project: Project = {
      id: `p_${Date.now()}`,
      name: input.name,
      settings: input.settings,
      createdAt: now,
      updatedAt: now,
      thumbnailUrl: null,
    };
    mockStore = [project, ...mockStore];
    return project;
  },

  async rename(id: string, name: string): Promise<Project> {
    if (!USE_MOCKS) {
      return apiRequest<Project>(`/projects/${id}`, { method: "PATCH", body: { name } });
    }

    await mockDelay(200);
    const project = mockStore.find((item) => item.id === id);
    if (!project) throw new Error(`Project ${id} not found`);
    const updated = { ...project, name, updatedAt: new Date().toISOString() };
    mockStore = mockStore.map((item) => (item.id === id ? updated : item));
    return updated;
  },

  async remove(id: string): Promise<void> {
    if (!USE_MOCKS) return apiRequest<void>(`/projects/${id}`, { method: "DELETE" });

    await mockDelay(200);
    mockStore = mockStore.filter((project) => project.id !== id);
  },
};
