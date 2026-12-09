import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function ScreenshotCarousel({ images, projectName }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [previousIndex, setPreviousIndex] = useState(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const closeButtonRef = useRef(null);
  const openerRef = useRef(null);
  const swipeStartRef = useRef(null);
  const suppressClickRef = useRef(false);
  const activeImage = images[activeIndex];

  const goTo = index => {
    if (index === activeIndex) return;
    setPreviousIndex(activeIndex);
    setActiveIndex((index + images.length) % images.length);
  };

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setReducedMotion(preference.matches);
    preference.addEventListener('change', updatePreference);
    return () => preference.removeEventListener('change', updatePreference);
  }, []);

  useEffect(() => {
    if (reducedMotion || isHovered || isFocused || previewOpen) return undefined;
    const intervalId = window.setInterval(() => {
      goTo(activeIndex + 1);
    }, 4000);
    return () => window.clearInterval(intervalId);
  }, [activeIndex, images.length, isFocused, isHovered, previewOpen, reducedMotion]);

  useEffect(() => {
    if (previousIndex === null) return undefined;
    const timeoutId = window.setTimeout(() => setPreviousIndex(null), 420);
    return () => window.clearTimeout(timeoutId);
  }, [activeIndex, previousIndex]);

  useEffect(() => {
    const nextImage = new window.Image();
    nextImage.src = images[(activeIndex + 1) % images.length].src;
  }, [activeIndex, images]);

  useEffect(() => {
    if (!previewOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [previewOpen]);

  const closePreview = () => {
    setPreviewOpen(false);
    window.requestAnimationFrame(() => openerRef.current?.focus());
  };

  const handleDialogKeyDown = event => {
    if (event.key === 'Escape') {
      closePreview();
      return;
    }
    if (event.key !== 'Tab') return;

    const buttons = event.currentTarget.querySelectorAll('button:not([disabled])');
    const firstButton = buttons[0];
    const lastButton = buttons[buttons.length - 1];
    if (event.shiftKey && document.activeElement === firstButton) {
      event.preventDefault();
      lastButton.focus();
    } else if (!event.shiftKey && document.activeElement === lastButton) {
      event.preventDefault();
      firstButton.focus();
    }
  };

  const handlePointerDown = event => {
    if (event.target.closest('.screenshot-open')) {
      swipeStartRef.current = { x: event.clientX, y: event.clientY };
    }
  };

  const handlePointerUp = event => {
    if (!swipeStartRef.current) return;
    const deltaX = event.clientX - swipeStartRef.current.x;
    const deltaY = event.clientY - swipeStartRef.current.y;
    swipeStartRef.current = null;
    if (Math.abs(deltaX) < 45 || Math.abs(deltaX) < Math.abs(deltaY)) return;

    event.preventDefault();
    suppressClickRef.current = true;
    window.setTimeout(() => {
      suppressClickRef.current = false;
    }, 100);
    goTo(activeIndex + (deltaX < 0 ? 1 : -1));
  };

  const handleBlur = event => {
    if (!event.currentTarget.contains(event.relatedTarget)) setIsFocused(false);
  };

  return (
    <div
      className="swiftdrop-carousel"
      role="region"
      aria-label={`${projectName} screenshots`}
      aria-roledescription="carousel"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={handleBlur}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => {
        swipeStartRef.current = null;
      }}
    >
      <div className="screenshot-stage">
        {previousIndex !== null && (
          <img
            className="screenshot-image screenshot-previous"
            src={images[previousIndex].src}
            alt=""
            aria-hidden="true"
          />
        )}
        <button
          className="screenshot-open"
          type="button"
          aria-label={`Open enlarged preview: ${activeImage.title}`}
          onClick={() => {
            if (suppressClickRef.current) return;
            openerRef.current = document.activeElement;
            setPreviewOpen(true);
          }}
        >
          <img
            key={activeIndex}
            className="screenshot-image screenshot-current"
            src={activeImage.src}
            alt={`${projectName}: ${activeImage.title}`}
            decoding="async"
            fetchPriority={activeIndex === 0 ? 'high' : 'auto'}
          />
        </button>
        <button
          className="screenshot-arrow screenshot-previous-button"
          type="button"
          aria-label="Previous screenshot"
          onClick={() => goTo(activeIndex - 1)}
        >
          <ChevronLeft size={18} aria-hidden="true" />
        </button>
        <button
          className="screenshot-arrow screenshot-next-button"
          type="button"
          aria-label="Next screenshot"
          onClick={() => goTo(activeIndex + 1)}
        >
          <ChevronRight size={18} aria-hidden="true" />
        </button>
        <div className="screenshot-pagination" aria-label="Choose a screenshot">
          {images.map((image, index) => (
            <button
              key={image.src}
              className="screenshot-dot"
              type="button"
              aria-label={`Go to screenshot ${index + 1}: ${image.title}`}
              aria-current={index === activeIndex ? 'true' : undefined}
              onClick={() => goTo(index)}
            />
          ))}
        </div>
      </div>
      <p className="screenshot-note">Application screenshots captured using demonstration data.</p>
      <span className="sr-only" aria-live={isHovered || isFocused || previewOpen || reducedMotion ? 'polite' : 'off'}>
        Screenshot {activeIndex + 1} of {images.length}: {activeImage.title}
      </span>

      {previewOpen && (
        <div
          className="screenshot-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Enlarged ${projectName} screenshot`}
          onClick={event => {
            if (event.target === event.currentTarget) closePreview();
          }}
          onKeyDown={handleDialogKeyDown}
        >
          <button
            ref={closeButtonRef}
            className="lightbox-close"
            type="button"
            aria-label="Close enlarged preview"
            onClick={closePreview}
          >
            <X size={22} aria-hidden="true" />
          </button>
          <img src={activeImage.src} alt={`${projectName}: ${activeImage.title}`} />
        </div>
      )}
    </div>
  );
}
