export default function Home() {
  return (
    <div
      className="w-full bg-transparent flex items-center justify-center"
      style={{
        minHeight: "calc(100vh - 64px - 93px)",
      }}
    >
      <div className="w-full max-w-[800px] mx-auto px-[30px] md:px-[100px] lg:px-0">
        {/* Title: centered on mobile/tablet, left on desktop */}
        <h1
          className="home-title w-full text-center lg:text-left text-[30px] md:text-[50px] mb-[21px] md:mb-[80px]"
          style={{
            color: "#FFF",
            fontFamily: "var(--font-abhaya-libre), serif",
            fontWeight: 500,
            fontStyle: "normal",
            lineHeight: "normal",
          }}
        >
          Sikaffy Capital Management
        </h1>

        {/* Paragraph block: centered on mobile/tablet, left on desktop */}
        <div className="w-full flex justify-center lg:justify-center">
          <p
            className="home-copy text-white w-full max-w-[42.5em] text-left"
            style={{
              fontWeight: 400,
              marginBottom: "0",
            }}
          >
            We are a boutique investment firm specializing in portfolio
            management and venture investing, with an exclusive focus on
            blockchain technology. The fund emphasizes the highest standards of
            security for investor assets, providing our clients with a
            streamlined solution to access blockchain opportunities, without the
            complexities of trading or safeguarding coins. We deploy a
            quantitative portable alpha strategy: core long exposure to Bitcoin
            and Ethereum, paired
            with market-neutral strategies that seek returns independent of
            market direction. We use options to help manage downside risk and
            create opportunities for asymmetric upside. Moreover, we target
            venture-stage investments between $25k – $75K (equity + tokens) and
            bring differentiated value to cap tables – experience, relationships
            and resources to help them find{" "}
            <span className="whitespace-nowrap">product-market fit.</span>
          </p>
        </div>
      </div>
    </div>
  );
}
