"use client";

import { Panel } from "@/components/ui/panel";
import { Button } from "@/components/ui/button";
import { FileBadge } from "@/components/product/file-badge";
import { Scene } from "@/components/three/scene";
import { MetricTicker } from "@/components/ui/metric-ticker";
import type { Product } from "@/types/product";

interface ProductBentoProps {
  product: Product;
}

export function ProductBento({ product }: ProductBentoProps) {
  return (
    <div className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">

        {/* Box A: 3D Canvas Stage */}
        <Panel className="md:col-span-8 md:row-span-2 bg-tangent-deep min-h-[480px] p-0 overflow-hidden relative">
          <Scene />
          <div className="absolute bottom-4 left-4 z-10">
            <p className="font-mono text-[10px] uppercase tracking-widest text-tangent-surface/50">
              DRAG TO ROTATE • INTERACTIVE 3D
            </p>
          </div>
        </Panel>

        {/* Box B: Identity */}
        <Panel className="md:col-span-4 md:row-span-1 flex flex-col justify-between">
          <div>
            <h1 className="font-bold tracking-tighter leading-none text-3xl uppercase mb-3">
              {product.title}
            </h1>
            <p className="text-xs text-tangent-accent font-mono uppercase tracking-widest mb-4">
              BY {product.creator}
            </p>
            <p className="text-xs font-mono text-tangent-deep/70 leading-relaxed">
              {product.description}
            </p>
          </div>
        </Panel>

        {/* Box C: Transaction */}
        <Panel className="md:col-span-4 flex flex-col justify-center space-y-6 bg-tangent-bg">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-tangent-deep/50 mb-1">
              COMMERCIAL LICENSE
            </p>
            <p className="font-mono text-2xl font-black tracking-tighter text-tangent-deep">
              {product.price}
            </p>
          </div>
          <div className="pb-1 pr-1">
            <Button variant="primary" className="w-full h-12 uppercase tracking-widest">
              Acquire License
            </Button>
          </div>
          <Button variant="secondary" className="w-full h-10 uppercase tracking-widest text-xs">
            Preview Asset
          </Button>
        </Panel>

        {/* Box D: Metrics */}
        <Panel className="md:col-span-8 flex flex-col justify-center">
          <ul className="space-y-4 font-mono text-sm w-full">
            <li className="flex justify-between items-center border-b border-tangent-deep/10 pb-3">
              <span className="text-tangent-deep/60 uppercase text-xs">Polygon Count</span>
              <span className="font-bold">
                <MetricTicker value={parseInt(product.polyCount.replace(/,/g, ""), 10) || 0} />
              </span>
            </li>
            <li className="flex justify-between items-center border-b border-tangent-deep/10 pb-3">
              <span className="text-tangent-deep/60 uppercase text-xs">Vertices</span>
              <span className="font-bold">
                <MetricTicker value={parseInt(product.vertices.replace(/,/g, ""), 10) || 0} />
              </span>
            </li>
            <li className="flex justify-between items-center pb-1">
              <span className="text-tangent-deep/60 uppercase text-xs">UV Maps</span>
              <span className="font-bold">{product.uvMaps}</span>
            </li>
          </ul>
        </Panel>

        {/* Box E: Manifest */}
        <Panel className="md:col-span-4 flex flex-col justify-center space-y-5">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-tangent-deep/60">
            Format Manifest
          </p>
          <div className="flex flex-row gap-2 flex-wrap">
            {product.formats.map((f) => (
              <FileBadge key={f} format={f} />
            ))}
          </div>
        </Panel>

      </div>
    </div>
  );
}
