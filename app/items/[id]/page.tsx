import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SpecimenDetailClient } from "@/components/SpecimenDetailClient";
import { getAdjacentListings, getListingById, listings } from "@/lib/listings";

type PageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return listings.map((item) => ({ id: item.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const listing = getListingById(id);
  if (!listing) {
    return { title: "Not found — LOGSPACE" };
  }
  return {
    title: `${listing.provider} #${listing.id} — LOGSPACE`,
    description: listing.note,
  };
}

export default async function SpecimenDetailPage({ params }: PageProps) {
  const { id } = await params;
  const listing = getListingById(id);
  if (!listing) {
    notFound();
  }
  const { prev, next } = getAdjacentListings(listing.id);
  return (
    <SpecimenDetailClient
      listing={listing}
      prevId={prev.id}
      nextId={next.id}
    />
  );
}
