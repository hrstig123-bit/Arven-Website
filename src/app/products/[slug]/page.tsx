import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProductDetail } from "@/components/products/ProductDetail";
import {
  getCatalogProduct,
  getCatalogProductSlugs,
} from "@/lib/catalog";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getCatalogProductSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getCatalogProduct(slug);
  if (!product) {
    return { title: "Product" };
  }

  return {
    title: product.name,
    description: product.shortDescription,
    alternates: {
      canonical: `/products/${product.slug}`,
    },
    openGraph: {
      title: `${product.name} — ARVEN`,
      description: product.shortDescription,
      type: "website",
      url: `/products/${product.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} — ARVEN`,
      description: product.shortDescription,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getCatalogProduct(slug);
  if (!product) notFound();

  return <ProductDetail product={product} />;
}
