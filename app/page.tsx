"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { FloatingBanner } from "@/components/FloatingBanner";
import {
  FORMAT_OPTIONS,
  REGION_OPTIONS,
  listings,
  type ListingFormat,
  type ListingRegion,
} from "@/lib/listings";

type OpenMenu = "type" | "region" | null;

export default function Home() {
  const [scale, setScale] = useState(0.13);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [formatFilter, setFormatFilter] = useState<"ALL" | ListingFormat>("ALL");
  const [regionFilter, setRegionFilter] = useState<"ALL" | ListingRegion>("ALL");
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const menuContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handlePointerDown(event: MouseEvent) {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(event.target as Node)
      ) {
        setOpenMenu(null);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenMenu(null);
      }
    }
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const filteredListings = useMemo(
    () =>
      listings.filter((item) => {
        const matchesFormat = formatFilter === "ALL" || item.format === formatFilter;
        const matchesRegion = regionFilter === "ALL" || item.region === regionFilter;
        return matchesFormat && matchesRegion;
      }),
    [formatFilter, regionFilter]
  );

  function resetFilters() {
    setFormatFilter("ALL");
    setRegionFilter("ALL");
    setOpenMenu(null);
  }

  return (
    <>
      <div className="utility-bar" role="region" aria-label="Archive view controls">
        <div className="utility-cluster" ref={menuContainerRef}>
          <label className="scale-control" htmlFor="archive-scale-slider">
            <span>SCALE</span>
            <span className="scale-value">{scale.toFixed(2)}</span>
            <input
              id="archive-scale-slider"
              className="scale-slider"
              type="range"
              min={0.1}
              max={0.24}
              step={0.01}
              value={scale}
              onChange={(event) => setScale(Number(event.target.value))}
              aria-label="Scale archive specimens"
            />
          </label>

          <button
            id="view-mode-toggle"
            type="button"
            className="utility-btn"
            onClick={() => setViewMode((current) => (current === "grid" ? "list" : "grid"))}
            aria-label={`Switch to ${viewMode === "grid" ? "list" : "grid"} view`}
          >
            {viewMode === "grid" ? "LIST" : "GRID"}
          </button>

          <div className="filter-wrap">
            <button
              id="filter-type-toggle"
              type="button"
              className={`utility-btn ${formatFilter !== "ALL" ? "is-active" : ""}`}
              aria-expanded={openMenu === "type"}
              aria-haspopup="listbox"
              onClick={() => setOpenMenu((cur) => (cur === "type" ? null : "type"))}
            >
              <span>{formatFilter === "ALL" ? "TYPE" : formatFilter}</span>
              <ChevronDown size={12} strokeWidth={1.6} aria-hidden="true" />
            </button>
            {openMenu === "type" ? (
              <div className="filter-menu" role="listbox" aria-label="Filter by format">
                {FORMAT_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    role="option"
                    aria-selected={formatFilter === option}
                    className={`filter-option ${formatFilter === option ? "is-selected" : ""}`}
                    onClick={() => {
                      setFormatFilter(option);
                      setOpenMenu(null);
                    }}
                  >
                    <span>{option}</span>
                    {formatFilter === option ? <span>•</span> : null}
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <div className="filter-wrap">
            <button
              id="filter-region-toggle"
              type="button"
              className={`utility-btn ${regionFilter !== "ALL" ? "is-active" : ""}`}
              aria-expanded={openMenu === "region"}
              aria-haspopup="listbox"
              onClick={() => setOpenMenu((cur) => (cur === "region" ? null : "region"))}
            >
              <span>{regionFilter === "ALL" ? "REGION" : regionFilter}</span>
              <ChevronDown size={12} strokeWidth={1.6} aria-hidden="true" />
            </button>
            {openMenu === "region" ? (
              <div className="filter-menu" role="listbox" aria-label="Filter by region">
                {REGION_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    role="option"
                    aria-selected={regionFilter === option}
                    className={`filter-option ${regionFilter === option ? "is-selected" : ""}`}
                    onClick={() => {
                      setRegionFilter(option);
                      setOpenMenu(null);
                    }}
                  >
                    <span>{option}</span>
                    {regionFilter === option ? <span>•</span> : null}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <span className="utility-count" aria-live="polite">
          {String(filteredListings.length).padStart(2, "0")} /{" "}
          {String(listings.length).padStart(2, "0")} SPECIMENS
        </span>
      </div>

      <FloatingBanner showWordmark activeRoute="home" />

      <main className="gallery-main" aria-label="Logspace VPN specimen archive">
        <h1 className="sr-only">Logspace archival VPN subscription gallery</h1>
        {filteredListings.length === 0 ? (
          <div className="specimen-empty">
            <p>No specimens match the selected filters.</p>
            <button type="button" className="specimen-reset-btn" onClick={resetFilters}>
              Reset filters
            </button>
          </div>
        ) : (
          <div className={viewMode === "grid" ? "gallery-grid" : "gallery-list"}>
            {filteredListings.map((item) => {
              const displayWidth = Math.round(item.width * scale);
              const style = {
                "--spec-w": `${displayWidth}px`,
              } as CSSProperties;
              const frameClass =
                item.format === "SLIDE"
                  ? "specimen-frame specimen-frame-slide"
                  : item.format === "PASS"
                    ? "specimen-frame specimen-frame-pass"
                    : "specimen-frame specimen-frame-print";

              return (
                <article key={item.id} className="specimen-item" style={style}>
                  <div className="specimen-meta-top">
                    <span>
                      [{item.width} × {item.height}]
                    </span>
                    {item.isNew ? <span className="specimen-new">NEW</span> : null}
                  </div>
                  <Link
                    href={`/items/${item.id}`}
                    className="specimen-link"
                    aria-label={`Inspect ${item.provider} — ${item.title} (${item.id})`}
                  >
                    <div className={frameClass}>
                      <div
                        className="specimen-photo-wrap"
                        style={{ aspectRatio: `${item.width} / ${item.height}` }}
                      >
                        <img
                          src={item.image}
                          alt={`${item.provider} specimen artwork: ${item.title}`}
                          className="specimen-photo"
                          loading="lazy"
                        />
                      </div>
                    </div>
                    <div className="specimen-meta-bottom">
                      <span>[{item.id}]</span>
                      <span className="specimen-view">VIEW</span>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        )}
      </main>
    </>
  );
}
