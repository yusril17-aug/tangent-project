import { ProductBento } from "@/components/layout/product-bento";
import { RelatedAssets } from "@/components/layout/related-assets";
import { Footer } from "@/components/layout/footer";
import { PRODUCTS_MOCK_DATA } from "@/lib/products";
import { Panel } from "@/components/ui/panel";
import Link from "next/link";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // Lookup product from centralized DB
  const product = PRODUCTS_MOCK_DATA.find((p) => p.id === id);

  // Industrial 404 fallback
  if (!product) {
    return (
      <main className="w-full max-w-[1440px] mx-auto px-6 flex flex-col items-center justify-center min-h-[60vh]">
        <Panel className="w-full max-w-xl flex flex-col items-center gap-6 py-12 text-center">
          <p className="font-mono text-tangent-accent font-bold text-sm">
            [ ERROR // ASSET_NOT_FOUND IN TANGENT_CORE ]
          </p>
          <p className="font-mono text-[10px] uppercase tracking-widest text-tangent-deep/50">
            ID: {id} — No record found in the production archive.
          </p>
          <Link
            href="/"
            className="font-mono text-xs font-bold uppercase tracking-widest px-6 py-3 border border-tangent-deep bg-tangent-surface hover:bg-tangent-deep hover:text-tangent-surface transition-colors duration-150"
          >
            ← RETURN TO ARCHIVE CATALOG
          </Link>
        </Panel>
      </main>
    );
  }

  return (
    <main className="w-full max-w-[1440px] mx-auto px-6 pt-6 pb-12 flex flex-col min-h-screen">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-tangent-deep/60 mb-8">
        <Link
          href="/"
          className="hover:text-tangent-accent transition-colors duration-150 flex items-center gap-1.5"
        >
          <span>←</span>
          <span>ARCHIVE</span>
        </Link>
        <span>/</span>
        <span className="text-tangent-deep truncate max-w-[240px]">
          {product.title}
        </span>
      </div>

      <ProductBento product={product} />
      <RelatedAssets />
      <Footer />
    </main>
  );
}
