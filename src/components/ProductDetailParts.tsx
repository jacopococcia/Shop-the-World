import React, { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Maximize2,
  Play,
  Star,
  VolumeX,
  X,
} from 'lucide-react';
import type { Product, ProductImage, ProductVideo as ProductVideoItem } from '../types/catalog';
import { ProductMediaVisual } from './ProductMediaVisual';
import { ProductCard } from './ProductCard';

export function ProductVideo({ video }: { video: ProductVideoItem }) {
  const [activated, setActivated] = useState(false);
  const isDemoVideo = video.url.startsWith('demo://');

  return (
    <div className="overflow-hidden rounded-xl border border-[#e1e7ec] bg-[#0b2033] text-white">
      {!activated ? (
        <div className="relative aspect-video w-full">
          {video.poster && (
            <img
              src={video.poster}
              alt={video.title || 'Product video poster'}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover opacity-70"
            />
          )}
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t from-[#0b2033]/85 via-[#0b2033]/40 to-transparent p-6 text-center">
            <button
              type="button"
              onClick={() => setActivated(true)}
              aria-label={`Play product video: ${video.title || 'Overview'}`}
              className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#12304a] shadow-lg transition-transform hover:scale-105"
            >
              <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
            </button>
            <p className="mt-3 text-sm font-semibold">{video.title || 'Product Video Overview'}</p>
            <p className="mt-1 text-xs text-white/80">
              {video.durationLabel ? `${video.durationLabel} · ` : ''}
              Muted by default · {video.source || 'Retailer media'}
            </p>
          </div>
        </div>
      ) : isDemoVideo ? (
        <div className="flex aspect-video flex-col items-center justify-center bg-[#12304a] p-6 text-center">
          <VolumeX className="mb-3 h-7 w-7 text-[#e9a23b]" aria-hidden="true" />
          <p className="text-sm font-semibold">{video.title || 'Product Media Preview'}</p>
          <p className="mt-2 max-w-md text-xs leading-relaxed text-white/80">
            Demo video container active (lazy-loaded on demand with audio muted). In production,
            attach an authorized MP4/WebM merchant stream URL in the Editorial CMS.
          </p>
          <button
            type="button"
            onClick={() => setActivated(false)}
            className="mt-4 min-h-[40px] rounded-lg border border-white/25 px-4 py-1.5 text-xs font-medium text-white hover:bg-white/10"
          >
            Close preview
          </button>
        </div>
      ) : (
        <video
          controls
          muted
          playsInline
          preload="metadata"
          poster={video.poster}
          className="aspect-video w-full bg-black"
        >
          <source src={video.url} />
          Your browser does not support embedded product video playback.
        </video>
      )}
    </div>
  );
}

export function ProductGallery({
  images,
  videos,
  productTitle,
  countryCode,
  categoryName,
}: {
  images: ProductImage[];
  videos?: ProductVideoItem[];
  productTitle: string;
  countryCode: string;
  categoryName: string;
}) {
  const safeImages =
    images.length > 0
      ? images
      : [{ url: 'preset://default', alt: productTitle }];
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);

  const activeImage = safeImages[activeIndex] || safeImages[0];

  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden rounded-xl border border-[#e1e7ec] bg-white">
        <ProductMediaVisual
          src={activeImage.url}
          alt={activeImage.alt || productTitle}
          visualPreset={activeImage.visualPreset}
          countryCode={countryCode}
          categoryName={categoryName}
          loading="eager"
        />
        <button
          type="button"
          onClick={() => setZoomOpen(true)}
          aria-label="Open enlarged product image"
          className="absolute bottom-3 right-3 flex h-10 items-center gap-1.5 rounded-lg bg-white/90 px-3 text-xs font-medium text-[#12304a] shadow-sm backdrop-blur-xs hover:bg-white"
        >
          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Zoom</span>
        </button>
      </div>

      {safeImages.length > 1 && (
        <div className="flex gap-2.5 overflow-x-auto pb-1">
          {safeImages.map((img, idx) => (
            <button
              key={`${img.url}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View image ${idx + 1} of ${safeImages.length}`}
              aria-pressed={idx === activeIndex}
              className={`w-20 shrink-0 overflow-hidden rounded-lg border transition-all ${
                idx === activeIndex
                  ? 'border-[#12304a] ring-2 ring-[#12304a]/20'
                  : 'border-[#e1e7ec] opacity-80 hover:opacity-100'
              }`}
            >
              <ProductMediaVisual
                src={img.url}
                alt={img.alt || `${productTitle} thumbnail ${idx + 1}`}
                visualPreset={img.visualPreset}
                countryCode={countryCode}
                categoryName={categoryName}
              />
            </button>
          ))}
        </div>
      )}

      {videos && videos.length > 0 && (
        <div className="pt-1">
          <ProductVideo video={videos[0]} />
        </div>
      )}

      {zoomOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b2033]/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged product image preview"
          onClick={() => setZoomOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white p-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setZoomOpen(false)}
              aria-label="Close zoomed image"
              className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-lg bg-white/95 text-[#12304a] shadow"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <ProductMediaVisual
              src={activeImage.url}
              alt={activeImage.alt || productTitle}
              visualPreset={activeImage.visualPreset}
              countryCode={countryCode}
              categoryName={categoryName}
              loading="eager"
            />
            <p className="px-2 pt-2 text-xs text-[#5a6876]">
              {activeImage.alt}
              {activeImage.source ? ` · Source: ${activeImage.source}` : ''}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export function ProductSpecifications({
  specifications,
}: {
  specifications: Record<string, string>;
}) {
  const entries = Object.entries(specifications || {});
  if (entries.length === 0) return null;

  return (
    <div className="overflow-hidden rounded-xl border border-[#e1e7ec] bg-white">
      <dl className="divide-y divide-[#eef2f6]">
        {entries.map(([key, val]) => (
          <div
            key={key}
            className="grid grid-cols-1 gap-1 px-5 py-3.5 text-sm sm:grid-cols-3 sm:gap-4"
          >
            <dt className="font-medium text-[#5a6876]">{key}</dt>
            <dd className="text-[#17202a] sm:col-span-2">{val}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function ReviewSection({ product }: { product: Product }) {
  const verifiedReviews = (product.reviews || []).filter((r) => r.text && r.source);

  if (verifiedReviews.length === 0) {
    return (
      <section
        aria-labelledby="highlights-heading"
        className="rounded-xl border border-[#e1e7ec] bg-white p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#eef2f6] pb-3">
          <h2 id="highlights-heading" className="text-lg font-semibold text-[#17202a]">
            Key Reasons to Consider This Product
          </h2>
          <span className="text-xs text-[#5a6876]">
            Information based on the retailer’s product page
          </span>
        </div>
        <p className="mt-3 text-sm text-[#5a6876]">
          Verified customer reviews are not imported for this listing. Instead, here are the key
          factual highlights documented from the external retailer’s specification sheet:
        </p>
        <ul className="mt-4 space-y-2.5">
          {(product.benefits.length > 0 ? product.benefits : product.features).map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-sm text-[#17202a]">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2f8f68]" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>
    );
  }

  return (
    <section
      aria-labelledby="reviews-heading"
      className="rounded-xl border border-[#e1e7ec] bg-white p-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#eef2f6] pb-4">
        <div>
          <h2 id="reviews-heading" className="text-lg font-semibold text-[#17202a]">
            Retailer Reviews
          </h2>
          <p className="mt-0.5 text-xs text-[#5a6876]">
            Information based on the retailer’s product page. Excerpts shown without alteration.
          </p>
        </div>
        {product.rating?.verifiedSourceUrl && (
          <a
            href={product.rating.verifiedSourceUrl}
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-[#12304a] hover:underline"
          >
            <span>Inspect original reviews</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
      </div>

      <div className="mt-4 divide-y divide-[#eef2f6]">
        {verifiedReviews.map((review, idx) => (
          <article key={idx} className="py-4 first:pt-0 last:pb-0">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5a6876]">
              <div className="flex items-center gap-2">
                {review.rating && (
                  <span className="inline-flex items-center gap-1 font-mono-tabular font-semibold text-[#17202a]">
                    <Star className="h-3.5 w-3.5 fill-[#e9a23b] text-[#e9a23b]" aria-hidden="true" />
                    {review.rating.toFixed(1)}
                  </span>
                )}
                <span className="font-medium text-[#17202a]">{review.author || 'Verified Buyer'}</span>
              </div>
              <div className="flex items-center gap-2">
                {review.date && <time dateTime={review.date}>{review.date}</time>}
                <span aria-hidden="true">·</span>
                <span>Source: {review.source}</span>
              </div>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#17202a]">{review.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function RelatedProducts({
  currentProduct,
  allProducts,
}: {
  currentProduct: Product;
  allProducts: Product[];
}) {
  const related = allProducts
    .filter((p) => p.status === 'published' && p.id !== currentProduct.id)
    .sort((a, b) => {
      const scoreA =
        (a.country.slug === currentProduct.country.slug ? 2 : 0) +
        (a.category.slug === currentProduct.category.slug ? 2 : 0);
      const scoreB =
        (b.country.slug === currentProduct.country.slug ? 2 : 0) +
        (b.category.slug === currentProduct.category.slug ? 2 : 0);
      return scoreB - scoreA;
    })
    .slice(0, 3);

  if (related.length === 0) return null;

  return (
    <section aria-labelledby="related-heading" className="mt-16 border-t border-[#e1e7ec] pt-12">
      <h2 id="related-heading" className="mb-6 text-2xl font-bold text-[#17202a]">
        More Curated Offers Across Europe
      </h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {related.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </section>
  );
}
