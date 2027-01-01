import Link from "next/link";

type FloatingBannerProps = {
  showWordmark?: boolean;
  behindStage?: boolean;
  activeRoute?: "home" | "about" | "detail";
};

export function FloatingBanner({
  showWordmark = true,
  behindStage = false,
  activeRoute = "home",
}: FloatingBannerProps) {
  return (
    <header
      className={`floating-banner ${behindStage ? "floating-banner-back" : ""}`}
      aria-label="Primary navigation"
    >
      <Link
        href="/"
        className={`banner-nav-left ${activeRoute === "home" ? "banner-link-active" : ""}`}
      >
        HOME
      </Link>
      {showWordmark ? (
        <Link href="/" className="banner-wordmark" aria-label="Logspace home">
          LOGSPACE
        </Link>
      ) : (
        <span aria-hidden="true" />
      )}
      <Link
        href="/about"
        className={`banner-nav-right ${activeRoute === "about" ? "banner-link-active" : ""}`}
      >
        ABOUT
      </Link>
    </header>
  );
}
