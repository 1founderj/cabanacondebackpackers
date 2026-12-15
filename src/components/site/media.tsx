import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import {
  GALLERY_FILTERS,
  GALLERY_IMAGES,
  HOME_GALLERY_IDS,
  galleryImage,
  type GalleryFilter,
  type GalleryId,
  type GalleryImage,
} from "@/content/gallery";
import { MEDIA_COPY } from "@/content/media";
import { getDict } from "@/content/i18n";
import { PATHS, type Locale } from "@/content/site-data";
import { SiteLayout } from "./SiteLayout";
import { ArrowIcon, PageIntro, WaButton } from "./ui";

const CARD_SIZES = "(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw";
const PLACE_SIZES = "(min-width: 900px) 46vw, 92vw";

function PhotoImg({
  image,
  alt,
  sizes,
  priority = false,
}: {
  image: GalleryImage;
  alt: string;
  sizes: string;
  priority?: boolean;
}) {
  const src = `/images/${image.thumb ?? image.file}`;
  const srcSet = image.thumb
    ? `/images/${image.thumb} ${image.thumbWidth}w, /images/${image.file} ${image.width}w`
    : undefined;

  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}

export function HeroPhoto({ lang }: { lang: Locale }) {
  const media = MEDIA_COPY[lang];
  const image = galleryImage("sendero");
  const copy = media.gallery.items.sendero;

  return (
    <figure className="media-arch hero-photo aspect-[4/5] max-w-md mx-auto lg:ml-auto">
      <PhotoImg
        image={image}
        alt={copy.alt}
        sizes="(min-width: 1280px) 460px, (min-width: 1024px) 38vw, (min-width: 640px) 60vw, 90vw"
        priority
      />
      <figcaption>{copy.title}</figcaption>
    </figure>
  );
}

function HomeGalleryCard({ lang, id }: { lang: Locale; id: GalleryId }) {
  const media = MEDIA_COPY[lang];
  const image = galleryImage(id);
  const copy = media.gallery.items[id];

  return (
    <Link to={PATHS.gallery[lang]} className="photo-card">
      <div className="photo-card__media">
        <PhotoImg image={image} alt={copy.alt} sizes={CARD_SIZES} />
        <span className="photo-card__zoom" aria-hidden="true">
          ↗
        </span>
      </div>
      <div className="photo-card__body">
        <h3 className="photo-card__title">{copy.title}</h3>
        <span className="photo-card__meta">{media.gallery.filters[image.category]}</span>
      </div>
    </Link>
  );
}

export function HomeGallery({ lang }: { lang: Locale }) {
  const copy = MEDIA_COPY[lang].homeGallery;

  return (
    <section
      className="section container-wide home-gallery"
      aria-labelledby="home-gallery-title"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2 id="home-gallery-title" className="mt-4 text-4xl md:text-5xl font-bold">
            {copy.title}
          </h2>
          <p className="home-gallery__intro">{copy.intro}</p>
        </div>
        <Link to={PATHS.gallery[lang]} className="link-arrow">
          {copy.link} <ArrowIcon />
        </Link>
      </div>
      <div className="photo-grid">
        {HOME_GALLERY_IDS.map((id) => (
          <HomeGalleryCard key={id} lang={lang} id={id} />
        ))}
      </div>
    </section>
  );
}

export function ColcaHero({ lang }: { lang: Locale }) {
  const media = MEDIA_COPY[lang];
  const image = galleryImage("viajeros");
  const copy = media.gallery.items.viajeros;

  return (
    <div className="container-lg pb-10">
      <figure className="page-photo">
        <PhotoImg
          image={image}
          alt={copy.alt}
          sizes="(min-width: 1280px) 1216px, calc(100vw - 2.5rem)"
          priority
        />
        <figcaption>{media.colca.heroCaption}</figcaption>
      </figure>
    </div>
  );
}

const PLACE_IDS = ["oasis", "sendero", "plaza", "museo"] as const;

export function ColcaPlaces({ lang }: { lang: Locale }) {
  const media = MEDIA_COPY[lang];
  const copy = media.colca.places;

  return (
    <section className="container-lg pb-16" aria-labelledby="colca-places-title">
      <div className="max-w-2xl">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h2 id="colca-places-title" className="mt-4 text-4xl md:text-5xl font-bold">
          {copy.title}
        </h2>
        <p className="mt-4 text-muted-foreground">{copy.intro}</p>
      </div>
      <div className="photo-grid place-grid">
        {PLACE_IDS.map((id) => {
          const image = galleryImage(id);
          const place = copy.items[id];
          return (
            <article key={id} className="photo-card place-card">
              <div className="photo-card__media">
                <PhotoImg image={image} alt={media.gallery.items[id].alt} sizes={PLACE_SIZES} />
              </div>
              <div className="photo-card__body">
                <h3 className="photo-card__title">{place.title}</h3>
                <p className="photo-card__meta">{place.body}</p>
              </div>
            </article>
          );
        })}
      </div>
      <div className="mt-6">
        <Link to={PATHS.gallery[lang]} className="link-arrow">
          {copy.cta} <ArrowIcon />
        </Link>
      </div>
    </section>
  );
}

const ARRIVAL_IDS = ["plaza", "noche", "aerea"] as const;

export function ArrivalFeature({ lang }: { lang: Locale }) {
  const media = MEDIA_COPY[lang];
  const copy = media.gettingHere.arrival;

  return (
    <section className="section section-alt arrival-section" aria-labelledby="arrival-title">
      <div className="container-lg arrival-feature">
        <div className="arrival-copy">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2 id="arrival-title" className="text-3xl md:text-4xl font-bold">
            {copy.title}
          </h2>
          <p>{copy.body}</p>
          <div className="mt-5">
            <Link to={PATHS.gallery[lang]} className="link-arrow">
              {copy.link} <ArrowIcon />
            </Link>
          </div>
        </div>
        <div className="arrival-gallery">
          {ARRIVAL_IDS.map((id, index) => (
            <figure
              key={id}
              className={`arrival-photo${index === 0 ? " arrival-photo--main" : ""}`}
            >
              <PhotoImg
                image={galleryImage(id)}
                alt={media.gallery.items[id].alt}
                sizes={index === 0 ? "(min-width: 900px) 55vw, 92vw" : "(min-width: 900px) 27vw, 45vw"}
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PhotoPromo({ lang }: { lang: Locale }) {
  const media = MEDIA_COPY[lang];
  const copy = media.promo;
  const image = galleryImage("plaza");

  return (
    <section className="photo-promo-section" aria-labelledby="promo-title">
      <div className="container-wide">
        <div className="photo-promo">
          <div className="photo-promo__media">
            <PhotoImg image={image} alt={media.gallery.items.plaza.alt} sizes="(min-width: 768px) 50vw, 100vw" />
          </div>
          <div className="photo-promo__body">
            <p className="eyebrow">{copy.eyebrow}</p>
            <h2 id="promo-title" className="text-3xl md:text-4xl font-bold">
              {copy.title}
            </h2>
            <p>{copy.body}</p>
            <div className="photo-promo__actions">
              <Link to={PATHS.colca[lang]} className="btn btn-inverse">
                {copy.primary}
              </Link>
              <Link to={PATHS.gallery[lang]} className="btn btn-ghost-inverse">
                {copy.secondary}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function GalleryPage({ lang }: { lang: Locale }) {
  const t = getDict(lang);
  const media = MEDIA_COPY[lang];
  const g = media.gallery;
  const [filter, setFilter] = useState<GalleryFilter>("all");
  const [activeId, setActiveId] = useState<GalleryId | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const returnFocusRef = useRef<HTMLButtonElement | null>(null);
  const visible = GALLERY_IMAGES.filter(
    (image) => filter === "all" || image.category === filter,
  );
  const activeIndex = activeId ? visible.findIndex((image) => image.id === activeId) : -1;
  const activeImage = activeIndex >= 0 ? visible[activeIndex] : undefined;
  const activeCopy = activeImage ? g.items[activeImage.id] : undefined;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeId) {
      if (!dialog.open) {
        if (typeof dialog.showModal === "function") dialog.showModal();
        else dialog.setAttribute("open", "");
      }
    } else if (dialog.open) {
      if (typeof dialog.close === "function") dialog.close();
      else {
        dialog.removeAttribute("open");
        dialog.dispatchEvent(new Event("close"));
      }
    }
  }, [activeId]);

  useEffect(() => {
    if (!activeId) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [activeId]);

  function openLightbox(id: GalleryId, trigger: HTMLButtonElement) {
    returnFocusRef.current = trigger;
    setActiveId(id);
  }

  function closeLightbox() {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (typeof dialog.close === "function") dialog.close();
    else {
      dialog.removeAttribute("open");
      dialog.dispatchEvent(new Event("close"));
    }
  }

  function handleDialogClose() {
    setActiveId(null);
    window.requestAnimationFrame(() => returnFocusRef.current?.focus());
  }

  function stepLightbox(direction: -1 | 1) {
    if (visible.length < 2 || activeIndex < 0) return;
    const next = (activeIndex + direction + visible.length) % visible.length;
    const nextImage = visible[next];
    if (nextImage) setActiveId(nextImage.id);
  }

  function countFor(value: GalleryFilter) {
    return value === "all"
      ? GALLERY_IMAGES.length
      : GALLERY_IMAGES.filter((image) => image.category === value).length;
  }

  return (
    <SiteLayout lang={lang} page="gallery">
      <PageIntro eyebrow={g.eyebrow} title={g.heading}>
        <p>{g.intro}</p>
      </PageIntro>

      <div className="container-lg pb-16">
        <div className="gallery-toolbar">
          <div className="gallery-filters" role="group" aria-label={g.filterLabel}>
            {GALLERY_FILTERS.map((value) => (
              <button
                key={value}
                type="button"
                className="filter-chip"
                aria-pressed={filter === value}
                onClick={() => setFilter(value)}
              >
                {g.filters[value]}
                <span className="filter-chip__count">{countFor(value)}</span>
              </button>
            ))}
          </div>
          <p className="gallery-count" aria-live="polite">
            {g.count(visible.length)}
          </p>
        </div>

        <div className="photo-grid gallery-grid">
          {visible.map((image) => {
            const copy = g.items[image.id];
            return (
              <button
                key={image.id}
                type="button"
                className="photo-card gallery-card"
                aria-haspopup="dialog"
                onClick={(event) => openLightbox(image.id, event.currentTarget)}
              >
                <div className="photo-card__media">
                  <PhotoImg image={image} alt={copy.alt} sizes={CARD_SIZES} />
                  <span className="photo-card__zoom" aria-hidden="true">
                    +
                  </span>
                </div>
                <div className="photo-card__body">
                  <h3 className="photo-card__title">{copy.title}</h3>
                  <p className="photo-card__meta">{copy.body}</p>
                </div>
              </button>
            );
          })}
        </div>

        <p className="gallery-credit">{g.credit}</p>
      </div>

      <section className="section section-alt">
        <div className="container-lg gallery-cta text-center">
          <h2 className="text-4xl md:text-6xl font-bold">{g.ctaTitle}</h2>
          <p>{g.ctaBody}</p>
          <div className="gallery-cta__actions">
            <WaButton message={t.wa.general} large>
              {t.common.bookWhatsapp}
            </WaButton>
            <Link to={PATHS.gettingHere[lang]} className="link-arrow">
              {g.gettingLink} <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-labelledby="gallery-lightbox-title"
        aria-describedby="gallery-lightbox-caption"
        onClose={handleDialogClose}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeLightbox();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            stepLightbox(-1);
          } else if (event.key === "ArrowRight") {
            event.preventDefault();
            stepLightbox(1);
          }
        }}
      >
        {activeImage && activeCopy && (
          <div className="lightbox__shell">
            <div className="lightbox__bar">
              <p className="lightbox__count" aria-live="polite">
                {activeIndex + 1} / {visible.length}
              </p>
              <button
                type="button"
                className="lightbox__close"
                aria-label={g.lightbox.close}
                onClick={closeLightbox}
              >
                <X aria-hidden="true" size={20} />
              </button>
            </div>
            <div className="lightbox__stage">
              <button
                type="button"
                className="lightbox__nav lightbox__nav--prev"
                aria-label={g.lightbox.prev}
                hidden={visible.length < 2}
                onClick={() => stepLightbox(-1)}
              >
                <ChevronLeft aria-hidden="true" size={20} />
              </button>
              <img
                className="lightbox__image"
                src={`/images/${activeImage.file}`}
                alt={activeCopy.alt}
              />
              <button
                type="button"
                className="lightbox__nav lightbox__nav--next"
                aria-label={g.lightbox.next}
                hidden={visible.length < 2}
                onClick={() => stepLightbox(1)}
              >
                <ChevronRight aria-hidden="true" size={20} />
              </button>
            </div>
            <div className="lightbox__meta">
              <h2 className="lightbox__title" id="gallery-lightbox-title">
                {activeCopy.title}
              </h2>
              <p className="lightbox__caption" id="gallery-lightbox-caption">
                {activeCopy.body}
              </p>
            </div>
          </div>
        )}
      </dialog>
    </SiteLayout>
  );
}
