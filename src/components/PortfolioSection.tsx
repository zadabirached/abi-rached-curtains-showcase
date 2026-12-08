import { useState } from "react";
import { X, ChevronLeft, ChevronRight, ArrowLeft } from "lucide-react";
import greenCurtainVideo from "@/assets/komach_green_curtain.mp4.asset.json";
import greenCurtainPoster from "@/assets/komach_green_curtain_poster.jpg.asset.json";
import { collections } from "./portfolioCollections";

type LightboxItem = { type: "photo"; index: number } | { type: "video" } | null;

const Mark = ({ big }: { big?: boolean }) => (
  <span aria-hidden="true" className={`pointer-events-none select-none absolute font-serif tracking-[0.15em] text-white/70 [text-shadow:0_1px_3px_rgba(0,0,0,0.45)] ${big ? "bottom-4 right-5 text-2xl md:text-3xl" : "bottom-3 right-3 text-lg md:text-xl"}`}>Komach</span>
);

const PortfolioSection = () => {
  const [lightbox, setLightbox] = useState<LightboxItem>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const open = collections.find((c) => c.id === openId);
  const activePhoto = lightbox?.type === "photo" && open ? open.photos[lightbox.index] : undefined;
  const step = (d: number) => {
    if (lightbox?.type !== "photo" || !open) return;
    const n = open.photos.length;
    setLightbox({ type: "photo", index: (lightbox.index + d + n) % n });
  };

  return (
    <section id="portfolio" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="font-sans text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">
            Our Work
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground">
            Selected Projects
          </h2>
        </div>

        <div className="max-w-5xl mx-auto mb-12 md:mb-16 grid md:grid-cols-12 gap-8 md:gap-12 items-center">
          <button
            type="button"
            onClick={() => setLightbox({ type: "video" })}
            aria-label="View double-height green sheer curtain video full screen"
            className="md:col-span-5 group relative aspect-[3/4] overflow-hidden cursor-pointer bg-secondary text-left"
          >
            <video
              src={greenCurtainVideo.url}
              poster={greenCurtainPoster.url}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors duration-300 flex items-end p-4">
              <span className="font-sans text-xs uppercase tracking-wider text-primary-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Expand Video
              </span>
            </div>
          </button>

          <div className="md:col-span-7 md:pl-4">
            <p className="font-sans text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">
              In Motion
            </p>
            <h3 className="font-serif text-2xl md:text-3xl text-foreground mb-4">
              Double-Height Sheer Drapery
            </h3>
            <p className="font-sans text-base text-muted-foreground leading-relaxed max-w-md">
              Tailored to span full architectural heights, our lightweight emerald sheers move effortlessly with the breeze while filtering natural daylight across the room.
            </p>
          </div>
        </div>

        {open ? (
          <div className="max-w-5xl mx-auto">
            <div className="flex items-end justify-between mb-8 gap-4">
              <button type="button" onClick={() => setOpenId(null)} className="flex items-center gap-2 font-sans text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground transition-colors">
                <ArrowLeft size={14} /> All collections
              </button>
              <p className="font-sans text-xs uppercase tracking-[0.2em] text-muted-foreground">{open.photos.length} photos</p>
            </div>
            <h3 className="font-serif text-2xl md:text-3xl text-foreground mb-8">{open.title}</h3>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {open.photos.map((src, i) => (
                <button key={src} type="button" onClick={() => setLightbox({ type: "photo", index: i })} className="group relative aspect-[4/5] overflow-hidden cursor-pointer bg-secondary">
                  <img src={src} alt={`${open.title} by Komach, photo ${i + 1}`} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <Mark />
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 max-w-5xl mx-auto">
            {collections.map((c) => (
              <button key={c.id} type="button" onClick={() => { setOpenId(c.id); document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" }); }} className="group text-left cursor-pointer">
                <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
                  <img src={c.cover} alt={c.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <Mark />
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-2">
                  <span className="font-serif text-lg md:text-xl text-foreground">{c.title}</span>
                  <span className="font-sans text-xs text-muted-foreground">{c.photos.length}</span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 bg-foreground/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            className="absolute top-6 right-6 text-primary-foreground/80 hover:text-primary-foreground"
            aria-label="Close"
          >
            <X size={28} />
          </button>
          <div className="flex flex-col items-center gap-4" onClick={(e) => e.stopPropagation()}>
            {lightbox.type === "video" ? (
              <>
                <video
                  src={greenCurtainVideo.url}
                  poster={greenCurtainPoster.url}
                  controls
                  autoPlay
                  loop
                  playsInline
                  className="max-w-full max-h-[80vh] object-contain"
                />
                <p className="font-sans text-xs uppercase tracking-[0.2em] text-primary-foreground/80">
                  Double-Height Sheer Drapery
                </p>
              </>
            ) : activePhoto && open ? (
              <>
                <div className="relative">
                  <img src={activePhoto} alt={`${open.title} by Komach`} className="max-w-full max-h-[80vh] object-contain" />
                  <Mark big />
                </div>
                <div className="flex items-center gap-6 text-primary-foreground/80">
                  <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="hover:text-primary-foreground"><ChevronLeft size={26} /></button>
                  <p className="font-sans text-xs uppercase tracking-[0.2em]">{open.title} · {(lightbox.type === "photo" ? lightbox.index : 0) + 1} / {open.photos.length}</p>
                  <button type="button" onClick={() => step(1)} aria-label="Next photo" className="hover:text-primary-foreground"><ChevronRight size={26} /></button>
                </div>
              </>
            ) : null}
          </div>
        </div>
      )}
    </section>
  );
};

export default PortfolioSection;
