"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type CSSProperties } from "react";
import { FloatingBanner } from "@/components/FloatingBanner";
import type { Listing } from "@/lib/listings";

type SpecimenDetailClientProps = {
  listing: Listing;
  prevId: string;
  nextId: string;
};

export function SpecimenDetailClient({
  listing,
  prevId,
  nextId,
}: SpecimenDetailClientProps) {
  const router = useRouter();
  const [flipped, setFlipped] = useState(false);
  const [projecting, setProjecting] = useState(false);

  const isSlide = listing.interaction === "project";

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        if (projecting) {
          setProjecting(false);
        } else {
          router.push("/");
        }
      } else if (event.key === "ArrowLeft") {
        router.push(`/items/${prevId}`);
      } else if (event.key === "ArrowRight") {
        router.push(`/items/${nextId}`);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [projecting, prevId, nextId, router]);

  function handleStageClick() {
    if (isSlide) {
      setProjecting((current) => !current);
    } else {
      setFlipped((current) => !current);
    }
  }

  const ratio = listing.width / listing.height;
  const maxWidth =
    ratio >= 1.3 ? 520 : ratio <= 0.8 ? 350 : 410;
  const stageStyle = {
    "--detail-w": `${maxWidth}px`,
    "--detail-ar": `${listing.width} / ${listing.height}`,
  } as CSSProperties;

  const frontFrameClass =
    listing.format === "SLIDE"
      ? "specimen-frame specimen-frame-slide detail-slide-frame"
      : listing.format === "PASS"
        ? "specimen-frame specimen-frame-pass"
        : "specimen-frame specimen-frame-print";

  return (
    <div className={`detail-shell ${projecting ? "is-projecting" : ""}`}>
      <div className="detail-hints">
        <button
          type="button"
          className="hint-link"
          onClick={() => {
            if (projecting) {
              setProjecting(false);
            } else {
              router.push("/");
            }
          }}
        >
          <span>{projecting ? "EXIT PROJECTOR" : "PRESS"}</span>
          <span className="keycap">ESC</span>
          {!projecting ? <span>TO RETURN TO THE GALLERY</span> : null}
        </button>

        <div className="detail-hints-arrows" style={{ display: "inline-flex", gap: "10px", alignItems: "center" }}>
          <Link href={`/items/${prevId}`} className="hint-link" aria-label="Previous specimen">
            ←
          </Link>
          <span>NAVIGATE WITH ARROW KEYS</span>
          <Link href={`/items/${nextId}`} className="hint-link" aria-label="Next specimen">
            →
          </Link>
        </div>
      </div>

      {!projecting ? (
        <FloatingBanner showWordmark behindStage activeRoute="detail" />
      ) : null}

      <main className="detail-stage" style={stageStyle}>
        <button
          id="specimen-primary-interaction"
          type="button"
          className="detail-flip-button"
          onClick={handleStageClick}
          aria-label={
            isSlide
              ? projecting
                ? `Exit projector view for ${listing.provider}`
                : `Project slide for ${listing.provider}`
              : flipped
                ? `Show front artwork for ${listing.provider}`
                : `Flip card to inspect specs for ${listing.provider}`
          }
        >
          <div className={`detail-card-3d ${!isSlide && flipped ? "is-flipped" : ""}`}>
            <div className={`detail-face detail-face-front ${frontFrameClass}`}>
              <div
                className="specimen-photo-wrap"
                style={{ width: "100%", height: "100%" }}
              >
                <img
                  src={listing.image}
                  alt={`${listing.provider} — ${listing.title}`}
                  className="specimen-photo"
                />
              </div>
            </div>

            {!isSlide ? (
              <div className="detail-face detail-face-back">
                <div className="back-header">
                  <span>LOGSPACE / {listing.format}</span>
                  <span>NO. {listing.id}</span>
                </div>

                <div className="back-body">
                  <span className="back-provider">{listing.provider}</span>
                  <p className="back-note">{listing.note}</p>

                  <dl className="back-specs">
                    <div className="back-spec-item">
                      <dt>TERM</dt>
                      <dd>{listing.term}</dd>
                    </div>
                    <div className="back-spec-item">
                      <dt>DEVICES</dt>
                      <dd>{listing.devices}</dd>
                    </div>
                    <div className="back-spec-item">
                      <dt>PROTOCOL</dt>
                      <dd>{listing.protocol}</dd>
                    </div>
                    <div className="back-spec-item">
                      <dt>JURISDICTION</dt>
                      <dd>{listing.jurisdiction}</dd>
                    </div>
                    <div className="back-spec-item">
                      <dt>REGION</dt>
                      <dd>{listing.region}</dd>
                    </div>
                    <div className="back-spec-item">
                      <dt>PRICE</dt>
                      <dd>{listing.price}</dd>
                    </div>
                  </dl>
                </div>

                <div>
                  <p className="back-archive-note">{listing.archiveNote}</p>
                  <div className="back-footer" style={{ marginTop: "10px" }}>
                    <span>{listing.status}</span>
                    <a
                      href={`mailto:hello@example.com?subject=${encodeURIComponent(`Logspace enquiry — ${listing.provider} #${listing.id}`)}`}
                      className="back-cta"
                      onClick={(event) => event.stopPropagation()}
                    >
                      ENQUIRE →
                    </a>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </button>

        <div className="detail-caption">
          <h1 className="detail-title">
            {listing.title} #{listing.id}
          </h1>
          <span className="detail-subtitle">
            {listing.provider} · {listing.region} · {listing.term}
          </span>
          <button
            type="button"
            className="detail-action-hint"
            onClick={handleStageClick}
          >
            {isSlide
              ? projecting
                ? "CLICK TO EXIT PROJECTOR"
                : "CLICK TO PROJECT"
              : flipped
                ? "CLICK TO RETURN TO FRONT"
                : "CLICK TO FLIP"}
          </button>
        </div>
      </main>
    </div>
  );
}
