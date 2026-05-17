"use client";

import { useState } from "react";
import { CatalogFilter } from "@/components/layout/catalog-filter";
import { Footer } from "@/components/layout/footer";
import { FileBadge } from "@/components/product/file-badge";
import { Panel } from "@/components/ui/panel";
import { PRODUCTS_MOCK_DATA } from "@/lib/products";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import type { Variants } from "framer-motion";

/* ─── Blueprint Preview ─── */
function BlueprintPreview({ label }: { label: string }) {
  return (
    <div className="w-full h-48 bg-tangent-surface border-b border-tangent-deep relative flex items-center justify-center font-mono text-[10px] text-tangent-deep/40">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1D18070A_1px,transparent_1px),linear-gradient(to_bottom,#1D18070A_1px,transparent_1px)] bg-[size:16px_16px]" />
      <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-tangent-deep/30" />
      <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-tangent-deep/30" />
      <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-tangent-deep/30" />
      <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-tangent-deep/30" />
      <span className="relative z-10 uppercase tracking-widest">{label}</span>
    </div>
  );
}

/* ─── Asset Card ─── */
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { ease: "easeOut", duration: 0.3 } },
  exit: { opacity: 0, y: -8, transition: { ease: "easeOut", duration: 0.15 } },
};

function AssetCard({
  id,
  title,
  creator,
  price,
  formats,
  polyCount,
}: {
  id: string;
  title: string;
  creator: string;
  price: string;
  formats: string[];
  polyCount: string;
}) {
  const rawPoly = parseInt(polyCount.replace(/,/g, ""), 10);
  const polyLabel = !isNaN(rawPoly)
    ? (rawPoly >= 1000 ? `${Math.round(rawPoly / 1000)}K` : String(rawPoly)) + " POLY"
    : polyCount + " POLY";

  return (
    <motion.div variants={itemVariants} layout>
      <Link href={`/product/${id}`} className="block group">
        <Panel className="p-0 overflow-hidden flex flex-col transition-shadow duration-150 group-hover:shadow-[4px_4px_0px_0px_#1D1807]">
          <BlueprintPreview label={polyLabel} />
          <div className="p-4 flex flex-col gap-1 uppercase font-mono">
            <span className="font-bold text-xs tracking-tight leading-tight">
              {title}
            </span>
            <span className="text-[10px] text-tangent-accent tracking-widest">
              BY {creator}
            </span>
            <div className="flex flex-row gap-1 flex-wrap mt-1">
              {formats.map((f) => (
                <FileBadge key={f} format={f} />
              ))}
            </div>
            <span className="font-bold text-sm mt-2 text-tangent-deep">
              {price}
            </span>
          </div>
        </Panel>
      </Link>
    </motion.div>
  );
}

/* ─── Page ─── */
export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFormats, setActiveFormats] = useState<string[]>([]);

  function toggleFormat(format: string) {
    setActiveFormats((prev) =>
      prev.includes(format) ? prev.filter((f) => f !== format) : [...prev, format]
    );
  }

  // Derived: filter products in real-time based on search + active formats
  const filteredProducts = PRODUCTS_MOCK_DATA.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesFormat =
      activeFormats.length === 0 ||
      activeFormats.some((format) => product.formats.includes(format));
    return matchesSearch && matchesFormat;
  });

  return (
    <main className="w-full max-w-[1440px] mx-auto px-6 py-6 flex flex-col min-h-screen">
      {/* ── Hero Section ── */}
      <section className="pt-8 pb-6">
        <h1 className="font-mono font-black text-4xl md:text-5xl tracking-tighter uppercase mb-2 text-tangent-deep">
          ARCHIVE // PRODUCTION-READY 3D ASSETS
        </h1>
        <p className="font-mono text-xs uppercase opacity-70 mb-8">
          Industrial-grade geometric modules, meshes, and digital configurations.
        </p>
      </section>

      {/* ── Sticky Filter Bar — now controlled ── */}
      <CatalogFilter
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        activeFormats={activeFormats}
        toggleFormat={toggleFormat}
      />

      {/* ── Main Asset Grid ── */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-8 w-full"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.05 } },
        }}
      >
        <AnimatePresence mode="popLayout">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <AssetCard
                key={product.id}
                id={product.id}
                title={product.title}
                creator={product.creator}
                price={product.price}
                formats={product.formats}
                polyCount={product.polyCount}
              />
            ))
          ) : (
            <motion.div
              key="no-results"
              className="col-span-full py-24 flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ ease: "easeOut", duration: 0.2 }}
            >
              <p className="font-mono text-xs uppercase tracking-widest text-tangent-deep/40 text-center border border-dashed border-tangent-deep/20 px-8 py-6">
                [ NO_ASSETS_FOUND_MATCHING_PARAMETERS ]
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* ── Footer ── */}
      <Footer />
    </main>
  );
}
