"use client";

import { useEffect, useState, type FormEvent } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { IconClose, IconSearch } from "@/components/icons";

/**
 * Строка поиска в отдельной строке хедера.
 * Отправка переводит на /catalog?q=...
 */
export default function HeaderSearch() {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const urlQuery = pathname === "/catalog" ? (sp.get("q") ?? "") : "";

  const [query, setQuery] = useState(urlQuery);

  useEffect(() => {
    setQuery(urlQuery);
  }, [urlQuery]);

  const submitSearch = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    router.push(trimmed ? `/catalog?q=${encodeURIComponent(trimmed)}` : "/catalog");
  };

  const clearSearch = () => {
    setQuery("");
    if (pathname === "/catalog" && sp.get("q")) {
      const params = new URLSearchParams(sp.toString());
      params.delete("q");
      params.delete("page");
      router.push(`/catalog${params.toString() ? `?${params}` : ""}`);
    }
  };

  return (
    <form onSubmit={submitSearch} role="search" className="relative flex w-full items-center">
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Поиск по каталогу: модель ИБП, артикул, серия, мощность..."
        aria-label="Поиск по каталогу"
        className="h-9 w-full border border-white/15 bg-brand-900/70 pl-3.5 pr-20 text-sm text-paper placeholder:text-paper/40 transition focus:border-accent-400 focus:outline-none"
      />
      {query && (
        <button
          type="button"
          onClick={clearSearch}
          aria-label="Очистить поиск"
          className="absolute right-10 flex h-8 w-8 items-center justify-center text-paper/45 transition hover:text-paper"
        >
          <IconClose className="h-4 w-4" />
        </button>
      )}
      <button
        type="submit"
        aria-label="Найти"
        className="absolute right-0 flex h-9 w-10 items-center justify-center border-l border-white/15 text-paper/70 transition hover:bg-accent-400 hover:text-brand-950"
      >
        <IconSearch className="h-4 w-4" />
      </button>
    </form>
  );
}
