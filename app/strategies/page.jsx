"use client";

import { Fragment, useEffect, useState } from "react";
import Link from "next/link";
import styles from "./strategies.module.css";

const bookingUrl = "https://tidycal.com/oaksoft/portfoliomanagement";
const navigationItems = [
  ["HOME", "/"],
  ["ABOUT", "/about"],
  ["STRATEGIES", "/strategies"],
  ["INDICES", "/indices"],
  ["TRADE", "/trade"],
  ["LOANS", "/loans"],
  ["PAYMENTS", "/payments"],
  ["LOGIN", "/login"],
];

function AssetIcon({ name, color }) {
  const common = {
    viewBox: "0 0 24 24",
    className: styles.assetIcon,
    "aria-hidden": true,
    focusable: "false",
  };

  const paths = {
    bitcoin: <path fill={color} d="M23.638 14.904c-1.602 6.43-8.113 10.34-14.542 8.736C2.67 22.05-1.244 15.525.362 9.105 1.962 2.67 8.475-1.243 14.9.358c6.43 1.605 10.342 8.115 8.738 14.548v-.002zm-6.35-4.613c.24-1.59-.974-2.45-2.64-3.03l.54-2.153-1.315-.33-.525 2.107c-.345-.087-.705-.167-1.064-.25l.526-2.127-1.32-.33-.54 2.165c-.285-.067-.565-.132-.84-.2l-1.815-.45-.35 1.407s.975.225.955.236c.535.136.63.486.615.766l-1.477 5.92c-.075.166-.24.406-.614.314.015.02-.96-.24-.96-.24l-.66 1.51 1.71.426.93.242-.54 2.19 1.32.327.54-2.17c.36.1.705.19 1.05.273l-.51 2.154 1.32.33.545-2.19c2.24.427 3.93.257 4.64-1.774.57-1.637-.03-2.58-1.217-3.196.854-.193 1.5-.76 1.68-1.93h.01zm-3.01 4.22c-.404 1.64-3.157.75-4.05.53l.72-2.9c.896.23 3.757.67 3.33 2.37zm.41-4.24c-.37 1.49-2.662.735-3.405.55l.654-2.64c.744.18 3.137.524 2.75 2.084v.006z" />,
    ethereum: <path fill={color} d="M11.944 17.97L4.58 13.62 11.943 24l7.37-10.38-7.372 4.35h.003zM12.056 0L4.69 12.223l7.365 4.354 7.365-4.35L12.056 0z" />,
    ripple: <path fill={color} d="M20.55 14.65c-.846-.486-1.805-.632-2.752-.666-.79-.023-1.974-.541-1.974-1.985 0-1.072.868-1.94 1.985-1.985.947-.034 1.906-.18 2.752-.666A5.018 5.018 0 0022.4 2.502 5.04 5.04 0 0015.53.674a4.993 4.993 0 00-2.504 4.343c0 .97.35 1.861.79 2.696.372.699.553 1.996-.71 2.73-.948.54-2.132.202-2.719-.745-.496-.801-1.094-1.545-1.94-2.03C6.045 6.28 2.977 7.104 1.6 9.495A5.018 5.018 0 003.44 16.34a5.025 5.025 0 005.008 0c.846-.485 1.444-1.23 1.94-2.03.406-.654 1.433-1.489 2.718-.744.948.541 1.241 1.737.711 2.73-.44.823-.79 1.725-.79 2.695A5.011 5.011 0 0018.034 24a5.011 5.011 0 005.008-5.008 4.982 4.982 0 00-2.492-4.343z" />,
    solana: <path fill={color} d="m23.8764 18.0313-3.962 4.1393a.9201.9201 0 0 1-.306.2106.9407.9407 0 0 1-.367.0742H.4599a.4689.4689 0 0 1-.2522-.0733.4513.4513 0 0 1-.1696-.1962.4375.4375 0 0 1-.0314-.2545.4438.4438 0 0 1 .117-.2298l3.9649-4.1393a.92.92 0 0 1 .3052-.2102.9407.9407 0 0 1 .3658-.0746H23.54a.4692.4692 0 0 1 .2523.0734.4531.4531 0 0 1 .1697.196.438.438 0 0 1 .0313.2547.4442.4442 0 0 1-.1169.2297zm-3.962-8.3355a.9202.9202 0 0 0-.306-.2106.941.941 0 0 0-.367-.0742H.4599a.4687.4687 0 0 0-.2522.0734.4513.4513 0 0 0-.1696.1961.4376.4376 0 0 0-.0314.2546.444.444 0 0 0 .117.2297l3.9649 4.1394a.9204.9204 0 0 0 .3052.2102c.1154.049.24.0744.3658.0746H23.54a.469.469 0 0 0 .2523-.0734.453.453 0 0 0 .1697-.1961.4382.4382 0 0 0 .0313-.2546.4444.4444 0 0 0-.1169-.2297zM.46 6.7225h18.7815a.9411.9411 0 0 0 .367-.0742.9202.9202 0 0 0 .306-.2106l3.962-4.1394a.4442.4442 0 0 0 .117-.2297.4378.4378 0 0 0-.0314-.2546.453.453 0 0 0-.1697-.196.469.469 0 0 0-.2523-.0734H4.7596a.941.941 0 0 0-.3658.0745.9203.9203 0 0 0-.3052.2102L.1246 5.9687a.4438.4438 0 0 0-.1169.2295.4375.4375 0 0 0 .0312.2544.4512.4512 0 0 0 .1692.196.4689.4689 0 0 0 .2518.0739z" />,
    avax: <path fill={color} d="M12 2.2c.5 0 .9.3 1.2.8l8.3 14.4c.5.9-.1 2-1.2 2H15l-1.4-2.4h4.4L12 6.1 6 17h4.3l-1.4 2.4H3.7c-1.1 0-1.7-1.1-1.2-2l8.3-14.4c.3-.5.7-.8 1.2-.8Z" />,
    polygon: <path fill={color} d="M16.44 7.1a1.41 1.41 0 0 0-1.4 0l-3.28 1.94-2.22 1.27-3.28 1.94a1.41 1.41 0 0 1-1.4 0l-2.58-1.51a1.42 1.42 0 0 1-.7-1.22V6.5a1.34 1.34 0 0 1 .7-1.22l2.54-1.47a1.41 1.41 0 0 1 1.4 0l2.54 1.47a1.42 1.42 0 0 1 .7 1.22v1.94l2.22-1.31V5.15a1.34 1.34 0 0 0-.7-1.22L7.3 1.41a1.41 1.41 0 0 0-1.4 0L1.74 3.97a1.28 1.28 0 0 0-.7 1.18v5.08a1.34 1.34 0 0 0 .7 1.22l4.12 2.38a1.41 1.41 0 0 0 1.4 0l3.28-1.9 2.22-1.31 3.28-1.9a1.41 1.41 0 0 1 1.4 0l2.54 1.47a1.42 1.42 0 0 1 .7 1.22v3.02a1.34 1.34 0 0 1-.7 1.22l-2.54 1.51a1.41 1.41 0 0 1-1.4 0l-2.54-1.47a1.42 1.42 0 0 1-.7-1.22v-1.94l-2.22 1.31v1.94a1.34 1.34 0 0 0 .7 1.22l4.12 2.38a1.41 1.41 0 0 0 1.4 0l4.12-2.38a1.42 1.42 0 0 0 .7-1.22v-5.08a1.34 1.34 0 0 0-.7-1.22z" />,
  };
  return <svg {...common}>{paths[name]}</svg>;
}

function Allocation({ items }) {
  return (
    <div className={styles.allocation}>
      <span className={styles.allocationLabel}>SAMPLE ALLOCATION</span>
      <div className={styles.assets}>
        {items.map((item, index) => (
          <Fragment key={item.symbol}>
            {index > 0 && <span className={styles.dash} aria-hidden="true">—</span>}
            <div className={styles.asset}>
              {item.icon === "stellar" ? (
                <img className={styles.assetIcon} src="/assets/strategies/stellar-logo.png" alt="Stellar" width={32} height={32} />
              ) : (
                <AssetIcon name={item.icon} color={item.color} />
              )}
              <span>{item.symbol}</span>
            </div>
          </Fragment>
        ))}
      </div>
    </div>
  );
}

function StrategyCard({ title, tagline, description, risk, assets }) {
  return (
    <article className={styles.card}>
      <div className={styles.cardHeading}>
        <div>
          <h2>{title}</h2>
          {tagline && <p className={styles.tagline}>{tagline}</p>}
        </div>
        {risk && <span className={styles.risk}>{risk}</span>}
      </div>
      <p className={styles.description}>{description}</p>
      {assets?.length > 0 && <Allocation items={assets} />}
      <div className={styles.learnMore}>
        <a href={bookingUrl} target="_blank" rel="noopener noreferrer">
          Learn more <span aria-hidden="true">→</span>
        </a>
      </div>
    </article>
  );
}

function PageNavigation() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.classList.add("strategies-menu-open");
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("strategies-menu-open");
    };
  }, [isOpen]);

  return (
    <div className={styles.routeNavigation}>
      <button
        type="button"
        className={styles.menuToggle}
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        aria-controls="strategies-navigation"
      >
        {isOpen ? (
          <span className={styles.closeIcon} aria-hidden="true">×</span>
        ) : (
          <span className={styles.menuLines} aria-hidden="true">
            <i /><i /><i />
          </span>
        )}
      </button>
      <div
        className={`${styles.navOverlay} ${isOpen ? styles.navOpen : ""}`}
        id="strategies-navigation"
        aria-hidden={!isOpen}
        onClick={(event) => {
          if (event.target === event.currentTarget) setIsOpen(false);
        }}
      >
        <nav aria-label="Main navigation">
          <ul>
            {navigationItems.map(([label, href]) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={href === "/strategies" ? "page" : undefined}
                  tabIndex={isOpen ? 0 : -1}
                  onClick={() => setIsOpen(false)}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}

export default function Strategies() {
  return (
    <div className={styles.strategiesPage}>
      <PageNavigation />
      <div className={styles.content}>
        <h1>STRATEGIES</h1>
        <div className={styles.cardList}>
          <StrategyCard
            title="Core Index"
            tagline="Secure. Stable. Trusted."
            description="Designed for investors seeking reliable, long-term growth with minimal risk. This portfolio prioritizes stability by focusing on blue-chip crypto assets like Bitcoin, Ethereum & Ripple. Using time-tested strategies and advanced security measures, including cold wallet storage, your investments are safeguarded while delivering steady, predictable returns."
            risk="Low Risk"
            assets={[
              { symbol: "BTC", icon: "bitcoin", color: "#F7931A" },
              { symbol: "ETH", icon: "ethereum", color: "#627EEA" },
              { symbol: "XRP", icon: "ripple", color: "#FFFFFF" },
            ]}
          />
          <StrategyCard
            title="Alpha Index"
            tagline="Dynamic. Bold. High upside."
            description="Built for investors ready to embrace the future of crypto with a focus on high-reward opportunities. This portfolio focuses on emerging, high upside assets, including lower cap cryptocurrencies and innovative projects, combining them with cutting-edge strategies to achieve outsized returns through active portfolio management."
            risk="Medium Risk"
            assets={[
              { symbol: "SOL", icon: "solana", color: "#9945FF" },
              { symbol: "XLM", icon: "stellar", color: "#FFFFFF" },
              { symbol: "MATIC", icon: "polygon", color: "#8247E5" },
            ]}
          />
          <StrategyCard
            title="VC"
            tagline="Founder-aligned."
            description="Unlocking outsized returns through early-stage venture investing. We combine crypto-native insight with the discipline of traditional venture capital, backing blockchain projects only after rigorous qualitative and quantitative research. Because we actively use the platforms we invest in, we spot product-market fit early and help founders reach it faster, creating lasting value across the Web3 ecosystem. For projects with proven unit economics, Growth Credit funds user acquisition without dilution, repaid from new-user revenue; founders keep all revenue after repayment."
          />
        </div>
        <section className={styles.booking}>
          <p>Ready to start your investment journey?</p>
          <a href={bookingUrl} target="_blank" rel="noopener noreferrer">
            Book a Call <span aria-hidden="true">→</span>
          </a>
        </section>
      </div>
    </div>
  );
}
