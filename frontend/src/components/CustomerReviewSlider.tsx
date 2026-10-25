import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  ChevronLeft,
  ChevronRight,
  MessageSquareQuote,
  Play,
  Pause,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import {
  testimonials,
  pendingCustomers,
  Testimonial,
} from "../content/testimonials";
import { waHref } from "../lib/whatsapp";

interface CustomerReviewSliderProps {
  /**
   * Optional custom testimonials list.
   * Defaults to all 5 complete draft reviews.
   */
  items?: readonly Testimonial[];
  /**
   * Optional autoplay interval in milliseconds.
   * Set to 0 to disable autoplay. Defaults to 7000ms.
   */
  autoplayIntervalMs?: number;
}

export function CustomerReviewSlider({
  items = testimonials,
  autoplayIntervalMs = 7000,
}: CustomerReviewSliderProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false); // Default paused for accessibility & reduced motion
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const totalSlides = items.length;

  const nextSlide = useCallback(() => {
    setActiveSlide((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  const goToSlide = (index: number) => {
    setActiveSlide(index);
  };

  // Keyboard navigation: Left/Right arrows
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prevSlide();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      nextSlide();
    }
  };

  // Touch swipe handling
  const minSwipeDistance = 50;
  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };
  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };
  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    if (distance > minSwipeDistance) {
      nextSlide();
    } else if (distance < -minSwipeDistance) {
      prevSlide();
    }
  };

  // Autoplay effect with pause on hover/focus and reduced-motion detection
  useEffect(() => {
    if (typeof window === "undefined") return;

    // Check prefers-reduced-motion
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      setIsPlaying(false);
      return;
    }

    if (!isPlaying || autoplayIntervalMs <= 0 || isHovered || isFocused) {
      return;
    }

    const timer = setInterval(() => {
      nextSlide();
    }, autoplayIntervalMs);

    return () => clearInterval(timer);
  }, [isPlaying, autoplayIntervalMs, isHovered, isFocused, nextSlide]);

  if (totalSlides === 0) {
    return null;
  }

  const currentReview = items[activeSlide];

  return (
    <section
      aria-labelledby="customer-reviews-heading"
      className="py-16 bg-white border-y border-line"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-tint border border-brand/20 text-brand text-xs font-semibold uppercase tracking-wider mb-3">
            <MessageSquareQuote className="w-4 h-4" />
            <span>Customer Experiences</span>
          </div>
          <h2
            id="customer-reviews-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ink tracking-tight"
          >
            What Our Customers Say About Revora
          </h2>
          <p className="mt-3 text-base text-muted leading-relaxed">
            Real service experiences for doorstep smartphone repair and dead phone buyback across Mumbai, Navi Mumbai, and Thane.
          </p>
        </div>

        {/* Carousel Region */}
        <div
          ref={containerRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="Customer Testimonials"
          aria-live="polite"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          className="relative outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-3xl"
        >
          {/* Top Control Bar: Slide counter & Autoplay pause/play */}
          <div className="flex items-center justify-between mb-4 px-2">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold uppercase tracking-wider text-brand px-2.5 py-1 rounded-md bg-brand-tint border border-brand/20">
                {currentReview.serviceCategory}
              </span>
              <span
                aria-live="polite"
                className="text-xs font-semibold text-muted"
              >
                {activeSlide + 1} of {totalSlides}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={
                  isPlaying
                    ? "Pause automatic review transitions"
                    : "Start automatic review transitions"
                }
                className="min-h-[48px] px-3 rounded-lg border border-line bg-background hover:bg-white text-xs font-semibold text-ink flex items-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5 text-brand" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 text-muted" />
                    <span>Auto-play</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Prominent Review Card */}
          <div className="relative bg-background rounded-3xl border border-line p-6 sm:p-10 md:p-12 shadow-xs transition-all duration-300 motion-reduce:transition-none">
            {/* Quote Icon Background Accent */}
            <div className="absolute top-6 right-6 text-brand/10 select-none pointer-events-none" aria-hidden="true">
              <MessageSquareQuote className="w-16 h-16 sm:w-20 sm:h-20" />
            </div>

            {/* Review Heading */}
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-ink tracking-tight mb-4 pr-12">
              {currentReview.heading}
            </h3>

            {/* Complete Review Comment (fully visible without truncation or clicking to expand) */}
            <blockquote className="text-base sm:text-lg md:text-xl text-ink leading-relaxed font-normal mb-8 italic">
              "{currentReview.comment}"
            </blockquote>

            {/* Customer Information & Genuine Rating */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-6 border-t border-line/60">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-brand-tint border border-brand/30 text-brand font-bold text-base flex items-center justify-center shrink-0">
                  {currentReview.customerName
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <h4 className="text-base sm:text-lg font-bold text-ink">
                    {currentReview.customerName}
                  </h4>
                  <p className="text-xs text-muted">
                    Revora Customer • Mumbai Metropolitan Region
                  </p>
                </div>
              </div>

              {/* Genuine rating if available, or review status tag */}
              <div className="flex items-center gap-2">
                {currentReview.rating ? (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-md bg-white border border-line text-ink">
                    Rating: {currentReview.rating}/5
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-md bg-white border border-line text-muted">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand" />
                    <span>Customer Review</span>
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Navigation Controls: Previous / Next & Pagination Dots */}
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Pagination Dots */}
            <div className="flex items-center gap-1.5 order-2 sm:order-1">
              {items.map((review, index) => (
                <button
                  key={review.id}
                  type="button"
                  onClick={() => goToSlide(index)}
                  aria-label={`Go to review ${index + 1}: ${review.customerName}`}
                  aria-current={activeSlide === index ? "true" : undefined}
                  className="min-h-[48px] min-w-[48px] flex items-center justify-center rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  <span
                    className={`block rounded-full transition-all motion-reduce:transition-none ${
                      activeSlide === index
                        ? "w-8 h-2.5 bg-brand"
                        : "w-2.5 h-2.5 bg-line hover:bg-muted"
                    }`}
                  />
                </button>
              ))}
            </div>

            {/* Prev / Next Arrows */}
            <div className="flex items-center gap-3 order-1 sm:order-2">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous review"
                className="min-h-[48px] min-w-[48px] p-3 rounded-full border border-line bg-white hover:bg-background text-ink hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand transition-colors flex items-center justify-center shadow-xs"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next review"
                className="min-h-[48px] min-w-[48px] p-3 rounded-full border border-line bg-white hover:bg-background text-ink hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand transition-colors flex items-center justify-center shadow-xs"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Section Footer: Remaining Customer Registry Preservation & Review Submission CTA */}
        <div className="mt-10 pt-6 border-t border-line flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="text-xs text-muted max-w-xl">
            <p>
              Customer registry: Feedback from{" "}
              {pendingCustomers.map((c, i) => (
                <span key={c.name} className="font-semibold text-ink">
                  {c.name}
                  {i < pendingCustomers.length - 1 ? " and " : ""}
                </span>
              ))}{" "}
              is awaiting authorization and will receive dedicated slides upon verification.
            </p>
          </div>

          <a
            href={waHref(
              "Hi Revora, I recently had my phone serviced and would like to share my customer feedback."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-semibold text-brand hover:text-brand-ink transition-colors min-h-[48px] py-2 px-3 rounded-lg hover:bg-brand-tint"
          >
            <span>Recently serviced? Share your review</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
