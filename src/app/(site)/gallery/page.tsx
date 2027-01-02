import type { Metadata } from "next";
import { getGalleryImages } from "@/lib/data";
import { GalleryGridClient } from "@/components/GalleryGridClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Photo Gallery — Darjeeling, Sikkim, Nepal & Bhutan",
  description:
    "Browse photography of Darjeeling tea gardens, Toy Train, Sikkim glacial lakes, North Sikkim valleys, Kathmandu stupas, and Pokhara lakes.",
};

export default async function GalleryPage() {
  const images = await getGalleryImages();

  return (
    <div className="bg-white">
      <section className="bg-navy-900 text-white py-16 sm:py-20">
        <div className="container-max space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-orange-400">
            Visual Showcase
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold">
            Travel Photo Gallery
          </h1>
          <p className="text-base text-white/80 max-w-2xl leading-relaxed">
            Explore landscapes from Darjeeling, Sikkim, Nepal, and Bhutan. Click any photograph to inspect it in full view.
          </p>
        </div>
      </section>

      <section className="container-max py-12 sm:py-16">
        <GalleryGridClient images={images} />
      </section>
    </div>
  );
}
