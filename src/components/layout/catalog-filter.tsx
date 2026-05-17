"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type DensityKey = "LOW-POLY" | "MID-POLY" | "HIGH-POLY";
type PropKey = "RIGGED" | "ANIMATED" | "PBR TEXTURES";

interface CatalogFilterProps {
  searchTerm: string;
  setSearchTerm: (val: string) => void;
  activeFormats: string[];
  toggleFormat: (format: string) => void;
}

export function CatalogFilter({
  searchTerm,
  setSearchTerm,
  activeFormats,
  toggleFormat,
}: CatalogFilterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDensity, setActiveDensity] = useState<Set<DensityKey>>(new Set());
  const [activeProps, setActiveProps] = useState<Set<PropKey>>(new Set());

  function toggleDensity(d: DensityKey) {
    setActiveDensity((prev) => {
      const next = new Set(prev);
      next.has(d) ? next.delete(d) : next.add(d);
      return next;
    });
  }

  function toggleProp(p: PropKey) {
    setActiveProps((prev) => {
      const next = new Set(prev);
      next.has(p) ? next.delete(p) : next.add(p);
      return next;
    });
  }

  const formats = [".OBJ", ".FBX", ".GLB", ".BLEND"];
  const densities: DensityKey[] = ["LOW-POLY", "MID-POLY", "HIGH-POLY"];
  const props: PropKey[] = ["RIGGED", "ANIMATED", "PBR TEXTURES"];

  const toggleBtnBase =
    "font-mono text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 border cursor-pointer select-none transition-colors duration-100";
  const toggleBtnActive = "bg-tangent-accent text-tangent-bg border-tangent-accent";
  const toggleBtnInactive = "bg-tangent-surface text-tangent-deep border-tangent-deep hover:bg-tangent-deep/10";

  return (
    <div className="sticky top-0 z-40 w-full bg-tangent-bg/90 backdrop-blur-sm border-b border-tangent-deep py-4 flex flex-col transition-all duration-200">
      {/* Main Bar Row */}
      <div className="flex items-center justify-between gap-4 w-full">
        {/* Left: Search Input — controlled */}
        <input
          type="text"
          placeholder="SEARCH_ASSETS //"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="bg-tangent-surface border border-tangent-deep px-4 py-2 font-mono text-xs uppercase tracking-wider outline-none w-full max-w-md rounded-none focus:border-tangent-accent"
        />

        {/* Right: Filter Toggle */}
        <button
          onClick={() => setIsOpen((v) => !v)}
          className="font-mono text-xs font-bold uppercase tracking-wider px-4 py-2 bg-tangent-surface border border-tangent-deep cursor-pointer rounded-none select-none hover:bg-tangent-deep hover:text-tangent-surface transition-colors duration-150 whitespace-nowrap"
        >
          {isOpen ? "FILTER [ − ]" : "FILTER [ + ]"}
        </button>
      </div>

      {/* Expandable Filter Drawer */}
      <AnimatePresence mode="wait">
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ ease: "easeOut", duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 mt-4 border-t border-tangent-deep/30 font-mono text-xs text-tangent-deep">
              {/* Group 1: File Formats — controlled by parent */}
              <div className="flex flex-col gap-3">
                <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">
                  FORMATS //
                </span>
                <div className="flex flex-row flex-wrap gap-2">
                  {formats.map((f) => (
                    <button
                      key={f}
                      onClick={() => toggleFormat(f)}
                      className={`${toggleBtnBase} ${activeFormats.includes(f) ? toggleBtnActive : toggleBtnInactive}`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              {/* Group 2: Geometry Density — TODO: wire to parent filter logic */}
              <div className="flex flex-col gap-3">
                <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">
                  GEOMETRY //
                </span>
                <div className="flex flex-row flex-wrap gap-2">
                  {densities.map((d) => (
                    <button
                      key={d}
                      onClick={() => toggleDensity(d)}
                      className={`${toggleBtnBase} ${activeDensity.has(d) ? toggleBtnActive : toggleBtnInactive}`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              {/* Group 3: Properties — TODO: wire to parent filter logic */}
              <div className="flex flex-col gap-3">
                <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">
                  PROPERTIES //
                </span>
                <div className="flex flex-col gap-2">
                  {props.map((p) => (
                    <label
                      key={p}
                      className="flex items-center gap-2 cursor-pointer select-none group"
                      onClick={() => toggleProp(p)}
                    >
                      <span
                        className={`inline-flex items-center justify-center w-4 h-4 border border-tangent-deep font-mono text-[9px] transition-colors ${
                          activeProps.has(p)
                            ? "bg-tangent-deep text-tangent-surface"
                            : "bg-tangent-surface text-transparent group-hover:bg-tangent-deep/10"
                        }`}
                      >
                        ✓
                      </span>
                      <span className="text-[10px] uppercase tracking-widest font-bold">
                        {p}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
