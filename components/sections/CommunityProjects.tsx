import Image from "next/image";
import FadeUp from "@/components/ui/FadeUp";

const COMMUNITY_PROJECTS = [
  {
    img: "/images/community-01.jpg",
    alt: "Aerial view of four pickleball courts installed for a Gilbert HOA community with seating and shade structures",
    location: "Gilbert, AZ",
    type: "4-Court Pickleball Complex",
    courts: 4,
    timeline: "22 days",
    desc: "Full 4-court complex with LED lighting, perimeter fencing, and community seating for 120+ units.",
  },
  {
    img: "/images/community-02.jpg",
    alt: "HOA community with two pickleball and two tennis courts side by side in Scottsdale",
    location: "Scottsdale, AZ",
    type: "Mixed-Sport HOA Complex",
    courts: 4,
    timeline: "28 days",
    desc: "Two pickleball and two tennis courts with shared amenity space for an active adult community.",
  },
  {
    img: "/images/community-03.jpg",
    alt: "Three-court pickleball facility with covered seating in Chandler master-planned community",
    location: "Chandler, AZ",
    type: "3-Court Pickleball Facility",
    courts: 3,
    timeline: "18 days",
    desc: "Three regulation courts with covered shade structures, benches, and ball machine storage.",
  },
  {
    img: "/images/community-04.jpg",
    alt: "Multi-sport court complex with basketball and pickleball markings at a Mesa neighborhood park",
    location: "Mesa, AZ",
    type: "Multi-Sport Community Courts",
    courts: 2,
    timeline: "14 days",
    desc: "Dual-purpose courts with basketball and pickleball lines serving a 200-home neighborhood.",
  },
];

export default function CommunityProjects() {
  return (
    <section className="py-20 md:py-28 bg-[#F5F1EB]" aria-labelledby="community-heading">
      <div className="max-w-[1160px] mx-auto px-6">

        <FadeUp>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.12em] uppercase rounded-full px-3.5 py-1.5 mb-4 bg-[#FBF1EA] text-[#6E3717] border border-[#F6E3D6]">
                HOA &amp; Community projects
              </div>
              <h2
                id="community-heading"
                className="text-[clamp(2rem,4vw,3rem)] font-black tracking-[-0.04em] leading-[1.06] text-gray-900"
              >
                We design for communities, not just backyards.
              </h2>
            </div>
            <p className="text-gray-500 text-[15px] md:max-w-[320px] leading-relaxed md:text-right">
              Permits, phasing, HOA approvals — handled by your matched builders, with us guiding the plan. We&apos;ve done this dozens of times.
            </p>
          </div>
        </FadeUp>

        <FadeUp delay={0.1}>
          <div className="pb-community-scroll" role="list" aria-label="HOA and community court projects">
            {COMMUNITY_PROJECTS.map((project) => (
              <div key={project.location + project.type} className="pb-community-card" role="listitem">
                <div className="pb-community-img">
                  <div className="absolute inset-0 bg-gray-200" aria-hidden="true" />
                  <Image
                    src={project.img}
                    alt={project.alt}
                    fill
                    sizes="(max-width: 767px) 82vw, 360px"
                    className="object-cover"
                    loading="lazy"
                  />
                  <div className="absolute top-3 right-3 bg-[#B8622C] text-white text-[11px] font-black px-2.5 py-1 rounded-full" aria-hidden="true">
                    {project.courts} courts
                  </div>
                </div>
                <div className="pb-community-body">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <div className="text-[11px] font-bold text-[#8A461F] mb-0.5 tracking-wide">{project.location}</div>
                      <h3 className="text-[14px] font-bold text-gray-900 leading-tight">{project.type}</h3>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="text-[10px] text-gray-400 mb-0.5">Timeline</div>
                      <div className="text-[13px] font-bold text-gray-700">{project.timeline}</div>
                    </div>
                  </div>
                  <p className="text-[13px] text-gray-500 leading-relaxed">{project.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </FadeUp>

        <FadeUp delay={0.2}>
          <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-5 p-6 rounded-2xl border border-gray-200 bg-white shadow-sm">
            <div className="flex-1">
              <p className="text-gray-900 font-bold text-[15px] mb-1">Are you an HOA board member or property manager?</p>
              <p className="text-gray-500 text-sm">We&apos;ve completed 2-court to 8-court community complexes across Maricopa County. One call gets the process started.</p>
            </div>
            <a
              href="tel:+19256392446"
              className="flex-shrink-0 inline-flex items-center gap-2 rounded-full text-[14px] font-bold px-6 py-3 bg-[#B8622C] text-white hover:bg-[#8A461F] transition-colors shadow-[0_4px_16px_rgba(184,98,44,0.30)]"
            >
              Call us directly →
            </a>
          </div>
        </FadeUp>

      </div>
    </section>
  );
}
