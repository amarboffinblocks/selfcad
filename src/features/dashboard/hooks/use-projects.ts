"use client";

import { useCallback, useEffect, useState } from "react";

import { PROJECTS_PAGE_SIZE } from "@/config/defaults";
import { usePathname, useRouter, useSearchParams } from "@/lib/navigation";
import { projectsService } from "@/services";
import type { PaginatedResult, Project, ProjectSort } from "@/types";

import { DEFAULT_SORT, QUERY_KEYS, SORT_OPTIONS } from "../constants";

type Status = "loading" | "ready" | "error";

/** A loaded result, tagged with the search+sort it belongs to. */
type Loaded = PaginatedResult<Project> & { key: string };

function parseSort(value: string | null): ProjectSort {
  return SORT_OPTIONS.some((option) => option.value === value)
    ? (value as ProjectSort)
    : DEFAULT_SORT;
}

/**
 * Projects list for the dashboard.
 * Search and sort live in the URL (?q=…&sort=…) so they survive refresh and can be shared.
 */
export function useProjects() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const search = searchParams.get(QUERY_KEYS.search) ?? "";
  const sort = parseSort(searchParams.get(QUERY_KEYS.sort));
  const key = `${sort}|${search}`;

  const [loaded, setLoaded] = useState<Loaded | null>(null);
  const [errorKey, setErrorKey] = useState<string | null>(null);
  const [totalAll, setTotalAll] = useState<number | null>(null);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  // First page — reloads whenever search or sort changes.
  useEffect(() => {
    let cancelled = false;
    projectsService
      .list({ search, sort, page: 1, pageSize: PROJECTS_PAGE_SIZE })
      .then((result) => {
        if (!cancelled) setLoaded({ ...result, key });
      })
      .catch(() => {
        if (!cancelled) setErrorKey(key);
      });
    return () => {
      cancelled = true;
    };
  }, [key, search, sort]);

  // Total number of projects (independent of search).
  useEffect(() => {
    let cancelled = false;
    projectsService.count().then((count) => {
      if (!cancelled) setTotalAll(count);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const current = loaded?.key === key ? loaded : null;
  const status: Status = errorKey === key ? "error" : current ? "ready" : "loading";

  const fetchUpTo = useCallback(
    async (page: number) => {
      const result = await projectsService.list({
        search,
        sort,
        page,
        pageSize: PROJECTS_PAGE_SIZE,
      });
      setLoaded({ ...result, key });
      setErrorKey(null);
    },
    [key, search, sort],
  );

  const loadMore = useCallback(async () => {
    if (!current) return;
    setIsLoadingMore(true);
    try {
      await fetchUpTo(current.page + 1);
    } finally {
      setIsLoadingMore(false);
    }
  }, [current, fetchUpTo]);

  /** Refetch everything currently on screen (after rename / delete / retry). */
  const reload = useCallback(async () => {
    const [count] = await Promise.all([
      projectsService.count(),
      fetchUpTo(current?.page ?? 1).catch(() => setErrorKey(key)),
    ]);
    setTotalAll(count);
  }, [current, fetchUpTo, key]);

  const setQuery = useCallback(
    (updates: { search?: string; sort?: ProjectSort }) => {
      const params = new URLSearchParams(searchParams.toString());
      if (updates.search !== undefined) {
        if (updates.search.trim()) params.set(QUERY_KEYS.search, updates.search);
        else params.delete(QUERY_KEYS.search);
      }
      if (updates.sort !== undefined) {
        if (updates.sort === DEFAULT_SORT) params.delete(QUERY_KEYS.sort);
        else params.set(QUERY_KEYS.sort, updates.sort);
      }
      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
    },
    [pathname, router, searchParams],
  );

  const projects = current?.items ?? [];
  const total = current?.total ?? 0;

  return {
    projects,
    search,
    sort,
    /** Projects matching the current search. */
    total,
    /** All projects the user owns (null while loading). */
    totalAll,
    hasMore: current?.hasMore ?? false,
    remaining: Math.max(total - projects.length, 0),
    status,
    isLoadingMore,
    loadMore,
    reload,
    setSearch: (value: string) => setQuery({ search: value }),
    setSort: (value: ProjectSort) => setQuery({ sort: value }),
  };
}
