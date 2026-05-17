import { Panel } from "@/components/ui/panel";
import { FileBadge } from "@/components/product/file-badge";

export function RelatedAssets() {
  return (
    <section className="w-full mt-24">
      <h2 className="font-mono font-bold text-xs tracking-wider mb-8 text-tangent-deep uppercase">
        RELATED INDUSTRIAL ASSETS //
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {/* Card 1 */}
        <Panel className="p-0 overflow-hidden flex flex-col">
          <div className="w-full h-40 bg-tangent-surface border-b border-tangent-deep relative flex items-center justify-center">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1D18070A_1px,transparent_1px),linear-gradient(to_bottom,#1D18070A_1px,transparent_1px)] bg-[size:12px_12px]"></div>
          </div>
          <div className="p-4 font-mono text-xs uppercase flex flex-col gap-2">
            <span className="font-bold truncate">HYDRAULIC PRESS P-100</span>
            <div className="flex gap-1">
              <FileBadge format=".FBX" className="scale-90 origin-left" />
            </div>
          </div>
        </Panel>

        {/* Card 2 */}
        <Panel className="p-0 overflow-hidden flex flex-col">
          <div className="w-full h-40 bg-tangent-surface border-b border-tangent-deep relative flex items-center justify-center">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1D18070A_1px,transparent_1px),linear-gradient(to_bottom,#1D18070A_1px,transparent_1px)] bg-[size:12px_12px]"></div>
          </div>
          <div className="p-4 font-mono text-xs uppercase flex flex-col gap-2">
            <span className="font-bold truncate">CONVEYOR BELT SYSTEM</span>
            <div className="flex gap-1">
              <FileBadge format=".GLB" className="scale-90 origin-left" />
            </div>
          </div>
        </Panel>

        {/* Card 3 */}
        <Panel className="p-0 overflow-hidden flex flex-col">
          <div className="w-full h-40 bg-tangent-surface border-b border-tangent-deep relative flex items-center justify-center">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1D18070A_1px,transparent_1px),linear-gradient(to_bottom,#1D18070A_1px,transparent_1px)] bg-[size:12px_12px]"></div>
          </div>
          <div className="p-4 font-mono text-xs uppercase flex flex-col gap-2">
            <span className="font-bold truncate">MODULAR SCAFFOLDING</span>
            <div className="flex gap-1">
              <FileBadge format=".OBJ" className="scale-90 origin-left" />
            </div>
          </div>
        </Panel>

        {/* Card 4 */}
        <Panel className="p-0 overflow-hidden flex flex-col">
          <div className="w-full h-40 bg-tangent-surface border-b border-tangent-deep relative flex items-center justify-center">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1D18070A_1px,transparent_1px),linear-gradient(to_bottom,#1D18070A_1px,transparent_1px)] bg-[size:12px_12px]"></div>
          </div>
          <div className="p-4 font-mono text-xs uppercase flex flex-col gap-2">
            <span className="font-bold truncate">FACTORY GENERATOR</span>
            <div className="flex gap-1">
              <FileBadge format=".BLEND" className="scale-90 origin-left" />
            </div>
          </div>
        </Panel>
      </div>
    </section>
  );
}
