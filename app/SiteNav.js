"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SHOW_BRAINATHON } from "./config";

// Texto dorado de la navbar: cambiá "label" para mostrar otro texto
// (para ocultarlo, junto con su página: SHOW_BRAINATHON en app/config.js)
const GOLD_LINK = {
  label: "Brain-a-thon",
  href: "/goals"
};

function getLinkClassName(isActive) {
  return isActive
    ? "site-nav-link site-nav-link-active"
    : "site-nav-link";
}

function MaskIcon({ url, width = 19, height = 19 }) {
  return (
    <span
      aria-hidden="true"
      style={{
        width: `${width}px`,
        height: `${height}px`,
        display: "block",
        backgroundColor: "currentColor",
        WebkitMaskImage: `url("${url}")`,
        maskImage: `url("${url}")`,
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
        WebkitMaskSize: "contain",
        maskSize: "contain"
      }}
    />
  );
}

export default function SiteNav() {
  const pathname = usePathname();

  const isHome = pathname === "/";
  const isArtGallery = pathname.startsWith("/fanart");
  const isGoldLink = pathname.startsWith(GOLD_LINK.href);
  const isStats = pathname.startsWith("/stats");

  return (
    <nav className="site-nav">
      <Link className="site-nav-brand" href="/">
        <span className="site-nav-mark">🧠</span>
        <span>eatfreshbrains</span>
      </Link>

      <div className="site-nav-links">
        <Link className={getLinkClassName(isHome)} href="/">
          Home
        </Link>

        {SHOW_BRAINATHON ? (
          <Link
            className={`${getLinkClassName(isGoldLink)} site-nav-link-gold`}
            href={GOLD_LINK.href}
          >
            {GOLD_LINK.label}
          </Link>
        ) : null}
    
        <Link className={getLinkClassName(isArtGallery)} href="/fanart">
          Art Gallery
        </Link>

        <Link className={getLinkClassName(isStats)} href="/stats">
          Stats
        </Link>

      </div>

      <div className="site-nav-socials">
        <a
          className="site-nav-icon"
          href="https://www.twitch.tv/eatfreshbrains"
          target="_blank"
          rel="noreferrer"
          aria-label="Twitch"
          title="Twitch"
        >
          <MaskIcon
            url="https://upload.wikimedia.org/wikipedia/commons/4/41/Twitch_Glitch_Logo_White.svg"
            width={18}
            height={18}
          />
        </a>

        <a
          className="site-nav-icon"
          href="https://x.com/soybrains"
          target="_blank"
          rel="noreferrer"
          aria-label="X"
          title="X"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M14.2 10.4 21.3 2h-1.7l-6.2 7.3L8.5 2H2.8l7.5 11-7.5 9h1.7l6.6-7.8 5.3 7.8h5.7l-7.9-11.6Zm-2.3 2.7-.8-1.1-6-8.6h2.6l4.8 6.9.8 1.1 6.3 9.1H17l-5.1-7.4Z"
            />
          </svg>
        </a>

        <a
          className="site-nav-icon"
          href="https://www.tiktok.com/@imbrains"
          target="_blank"
          rel="noreferrer"
          aria-label="TikTok"
          title="TikTok"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M15.5 2c.3 2.5 1.7 4.1 4.1 4.4v3.2c-1.4.1-2.8-.3-4.1-1.1v6.2c0 4.5-4.9 7.3-8.8 5.1-3.8-2.1-3.8-7.6.1-9.7 1.1-.6 2.3-.8 3.6-.6v3.4c-.6-.2-1.2-.1-1.8.2-1.4.8-1.5 2.8-.1 3.7 1.4.9 3.3-.1 3.3-1.8V2h3.7Z"
            />
          </svg>
        </a>

        <a
          className="site-nav-icon"
          href="https://vgen.co/eatfreshbrains"
          target="_blank"
          rel="noreferrer"
          aria-label="VGen"
          title="VGen"
          style={{ width: "28px" }}
        >
          <MaskIcon
            url="https://help.vgen.co/hc/article_attachments/13004249258519"
            width={26}
            height={21}
          />
        </a>

        <a
          className="site-nav-icon"
          href="https://throne.com/brains"
          target="_blank"
          rel="noreferrer"
          aria-label="Throne"
          title="Throne"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M4 9.3 8.2 13 12 5l3.8 8L20 9.3V19H4V9.3Zm2.2 4.8V17h11.6v-2.9l-2.7 2.4-3.1-6.4-3.1 6.4-2.7-2.4Z"
            />
          </svg>
        </a>
      </div>
    </nav>
  );
}
