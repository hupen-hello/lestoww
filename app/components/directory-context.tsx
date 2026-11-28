"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type SortMode = "default" | "leaders" | "pricing";

type DirectoryContextValue = {
  query: string;
  location: string;
  service: string;
  budget: string;
  hourly: string;
  review: string;
  sort: SortMode;
  page: number;
  setQuery: (value: string) => void;
  setLocation: (value: string) => void;
  setService: (value: string) => void;
  setBudget: (value: string) => void;
  setHourly: (value: string) => void;
  setReview: (value: string) => void;
  setSort: (value: SortMode) => void;
  setPage: (value: number) => void;
  clearFilters: () => void;
  goHome: () => void;
  focusListings: () => void;
};

const DirectoryContext = createContext<DirectoryContextValue | null>(null);

export function DirectoryProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQueryState] = useState("");
  const [location, setLocationState] = useState("");
  const [service, setServiceState] = useState("");
  const [budget, setBudgetState] = useState("");
  const [hourly, setHourlyState] = useState("");
  const [review, setReviewState] = useState("");
  const [sort, setSort] = useState<SortMode>("default");
  const [page, setPage] = useState(1);

  const setQuery = useCallback((value: string) => {
    setQueryState(value);
    setPage(1);
  }, []);

  const setLocation = useCallback((value: string) => {
    setLocationState(value);
    setPage(1);
  }, []);

  const setService = useCallback((value: string) => {
    setServiceState(value);
    setPage(1);
  }, []);

  const setBudget = useCallback((value: string) => {
    setBudgetState(value);
    setPage(1);
  }, []);

  const setHourly = useCallback((value: string) => {
    setHourlyState(value);
    setPage(1);
  }, []);

  const setReview = useCallback((value: string) => {
    setReviewState(value);
    setPage(1);
  }, []);

  const clearFilters = useCallback(() => {
    setLocationState("");
    setServiceState("");
    setBudgetState("");
    setHourlyState("");
    setReviewState("");
    setSort("default");
    setPage(1);
  }, []);

  const focusListings = useCallback(() => {
    if (pathname !== "/") {
      router.push("/#listings");
      return;
    }
    document.getElementById("listings")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [pathname, router]);

  const goHome = useCallback(() => {
    setQueryState("");
    setLocationState("");
    setServiceState("");
    setBudgetState("");
    setHourlyState("");
    setReviewState("");
    setSort("default");
    setPage(1);
    if (pathname !== "/") {
      router.push("/");
      return;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname, router]);

  const value = useMemo(
    () => ({
      query,
      location,
      service,
      budget,
      hourly,
      review,
      sort,
      page,
      setQuery,
      setLocation,
      setService,
      setBudget,
      setHourly,
      setReview,
      setSort,
      setPage,
      clearFilters,
      goHome,
      focusListings,
    }),
    [
      query,
      location,
      service,
      budget,
      hourly,
      review,
      sort,
      page,
      setQuery,
      setLocation,
      setService,
      setBudget,
      setHourly,
      setReview,
      clearFilters,
      goHome,
      focusListings,
    ],
  );

  return <DirectoryContext.Provider value={value}>{children}</DirectoryContext.Provider>;
}

export function useDirectory() {
  const context = useContext(DirectoryContext);
  if (!context) {
    throw new Error("useDirectory must be used within DirectoryProvider");
  }
  return context;
}
