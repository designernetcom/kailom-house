import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetailPage from "../../../components/ProductDetailPage";
import { conosProducts, getConosProduct } from "../conos-products";

export const dynamic = "force-static";

export function generateStaticParams() {
  return conosProducts.map((product) => ({ productSlug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ productSlug: string }>;
}): Promise<Metadata> {
  const { productSlug } = await params;
  const product = getConosProduct(productSlug);
  if (!product) return {};

  return {
    title: `${product.name} | Conos | Kailom House`,
    description: product.description,
    alternates: { canonical: `/tools/conos/${product.slug}` },
  };
}

export default async function ConosProductPage({
  params,
}: {
  params: Promise<{ productSlug: string }>;
}) {
  const { productSlug } = await params;
  const product = getConosProduct(productSlug);
  if (!product) notFound();

  return <ProductDetailPage product={product} />;
}
