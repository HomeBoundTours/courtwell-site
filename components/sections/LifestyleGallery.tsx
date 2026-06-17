import Image from "next/image";
import FadeUp from "@/components/ui/FadeUp";

/*
  Asset sourcing guide — licensed media for these placeholders:
  ─────────────────────────────────────────────────────────────
  Pexels (free):      pexels.com  →  search "pickleball backyard", "tennis court home",
                                     "basketball court residential", "family playing sports"
  Shutterstock:       "backyard pickleball court", "luxury sports court home",
                      "evening tennis court lighting", "family pickleball"
  Storyblocks:        "backyard court aerial", "pickleball game sunset"
  Artgrid (video):    "sports court installation", "pickleball aerial drone"

  File naming: /public/images/gallery-01.jpg → gallery-08.jpg
  Recommended: 1200×900 px minimum, JPEG quality 85, < 300 KB each
               Convert to .webp for additional savings (20–35%)
*/

const GALLERY_ITEMS = [
  { src: "/images/gallery-01.jpg", alt: "Finished pickleball court with blue and green acrylic surface in a Scottsdale backyard, late afternoon light", caption: "Scottsdale · Pickleball Court" },
  { src: "/images/gallery-02.jpg", alt: "Family of four playing pickleball together on a residential backyard court at golden hour", caption: "Family game night" },
  { src: "/images/gallery-03.jpg", alt: "Aerial view of a multi-sport court combining pickleball and basketball in a large Gilbert backyard", caption: "Gilbert · Multi-Sport Court" },
  { src: "/images/gallery-04.jpg", alt: "LED sport lighting illuminating a backyard tennis court at dusk in a high-end Mesa neighborhood", caption: "Evening LED lighting" },
  { src: "/images/gallery-05.jpg", alt: "Close-up of vibrant SportMaster acrylic court surface with crisp regulation line markings", caption: "SportMaster ColorPlus surface" },
  { src: "/images/gallery-06.jpg", alt: "Two couples playing pickleball on a newly installed backyard court in Chandler, Arizona", caption: "Chandler · Doubles match" },
  { src: "/images/gallery-07.jpg", alt: "Half basketball court with adjustable hoop and perimeter fencing in a Paradise Valley estate backyard", caption: "Paradise Valley · Basketball" },
  { src: "/images/gallery-08.jpg", alt: "Completed tennis court with chain-link fencing and windscreens in a Peoria residential property", caption: "Peoria · Full Tennis Court" },
];

export default function LifestyleGallery() {
  return (
    <section
      className="py-20 md:py-28 bg-[#FBF7F0]"
      aria-labelledby="gallery-section-heading"
    >
      <div className="max-w-[1280px] mx-auto px-6">

        {/* Header */}
        <FadeUp>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="pb-eyebrow mb-4">Lifestyle gallery</div>
              <h2
                id="gallery-section-heading"
                className="font-serif text-[clamp(1.9rem,4vw,2.8rem)] font-500 tracking-[-0.01em] text-[#253D35] leading-[1.10]"
              >
                Work we&apos;ve built across the Valley
              </h2>
            </div>
            <p className="text-[#7A7062] text-[15px] md:max-w-[340px] leading-relaxed md:text-right">
              Every photo is a real project. Real families. Real backyards. Built to last in the Arizona heat.
            </p>
          </div>
        </FadeUp>

        {/* Gallery grid */}
        <div className="pb-gallery-grid" role="list" aria-label="Gallery of completed projects">
          {GALLERY_ITEMS.map((img, i) => (
            <FadeUp key={img.src} delay={i * 0.05}>
              <div
                className="pb-gallery-item"
                role="listitem"
              >
                <div className="absolute inset-0 bg-[#D8CFC0]" aria-hidden="true" />
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 25vw"
                  className="pb-gallery-img"
                  loading={i === 0 ? "eager" : "lazy"}
                  priority={i === 0}
                />
                <div className="pb-gallery-caption" aria-hidden="true">
                  {img.caption}
                </div>
              </div>
            </FadeUp>
          ))}
        </div>

        {/* Bottom note */}
        <FadeUp delay={0.2}>
          <p className="text-center text-sm text-[#9A9082] mt-8">
            All projects completed by Courtwell Phoenix metro area.
          </p>
        </FadeUp>

      </div>
    </section>
  );
}
