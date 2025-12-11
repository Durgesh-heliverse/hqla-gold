import { performRequest } from "@/lib/datocms";
import HOMEPAGE_QUERY from "@/lib/queries/homepage";
import { HomepageQueryResponse } from "@/lib/types/homepage";
import { draftMode } from "next/headers";
import styles from "./page.module.css";
import Footer from "@/components/footer";
import { parseContentLinks } from "@/lib/utils/parse-content-links";
import { parseGoldenText } from "@/lib/utils/parse-golden-text";
import { Heading2 } from "@/lib/utils/parse-heading-2";
import HlsVideoPlayer from "@/components/hls-video-player";
import React from "react";
import Image from "next/image";

export default async function Home() {
  const { isEnabled } = await draftMode();
  const data = (await performRequest(HOMEPAGE_QUERY, {
    includeDrafts: isEnabled,
  })) as HomepageQueryResponse;
  const homepage = data.homepage;

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.hero}>
          {homepage.heroSection.backgroundImage && (
            <div
              className={styles.backgroundImage}
              style={{
                backgroundImage: `url(${homepage.heroSection.backgroundImage.url})`,
              }}
            />
          )}
          <div className={styles.heroContent}>
            <div className={styles.heroContentInner}>
              {homepage.heroSection.highlightTitle && (
                <div className={styles.highlightTitle}>
                  {homepage.heroSection.highlightTitle}
                </div>
              )}
              <h1 className={styles.title}>{homepage.heroSection.title}</h1>
              {homepage.heroSection.subTitle && (
                <p className={styles.subTitle}>
                  {homepage.heroSection.subTitle}
                </p>
              )}
              {homepage.heroSection.cta && homepage.heroSection.cta.label && (
                <div className={styles.ctas}>
                  <a
                    href={homepage.heroSection.cta.link}
                    className={styles.primary}
                  >
                    {homepage.heroSection.cta.label}
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>

        {homepage.statSection && (
          <div className={styles.statSection}>
            <div className={styles.statSectionInner}>
              {homepage.statSection.highlight && (
                <div className={styles.statHighlight}>
                  <div className={styles.statHighlightContent1}>
                    <div className={styles.statHighlightContent1Inner}>
                      {homepage.statSection.highlight.heading1 && (
                        <h2 className={styles.statHeading1}>
                          <Heading2
                            text={homepage.statSection.highlight.heading1}
                            mainClassName={styles.statHeading1Main}
                            parentheticalClassName={
                              styles.statHeading1Parenthetical
                            }
                          />
                        </h2>
                      )}
                      {homepage.statSection.highlight.heading2 && (
                        <p className={styles.statHeading2}>
                          {homepage.statSection.highlight.heading2}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className={styles.statHighlightContent2}>
                    {homepage.statSection.highlight.heading3 && (
                      <h3 className={styles.statHeading3}>
                        {homepage.statSection.highlight.heading3}
                      </h3>
                    )}

                    {homepage.statSection.highlight.subHeading && (
                      <p className={styles.statSubHeading}>
                        {parseGoldenText(
                          homepage.statSection.highlight.subHeading
                        )}
                      </p>
                    )}
                  </div>
                </div>
              )}
              {homepage.statSection.statCard &&
                homepage.statSection.statCard.length > 0 && (
                  <div className={styles.statCards}>
                    {homepage.statSection.statCard
                      .filter((card) => !card.hideCard)
                      .map((card, index) => (
                        <div key={index} className={styles.statCard}>
                          <div className={styles.statCardMedia}>
                            {card.mediaType
                              ? // Image
                                card.cardMedia.url && (
                                  <Image
                                    src={card.cardMedia.url}
                                    alt={card.title || "Stat card"}
                                    width={600}
                                    height={400}
                                    style={{ width: "100%", height: "auto" }}
                                  />
                                )
                              : // Video
                                card.cardMedia.video.streamingUrl && (
                                  <HlsVideoPlayer
                                    src={card.cardMedia.video.streamingUrl}
                                    className={styles.statCardVideo}
                                    autoPlay
                                    muted
                                    loop
                                    playsInline
                                  />
                                )}
                          </div>

                          <div className={styles.statCardContentWrapper}>
                            <div className={styles.statCardContent}>
                              {card.title && (
                                <h3 className={styles.statCardTitle}>
                                  {card.title}
                                </h3>
                              )}
                              {card.subtitle && (
                                <p className={styles.statCardSubtitle}>
                                  {card.subtitle}
                                </p>
                              )}
                            </div>
                            {card.cta && card.cta.label && (
                              <a
                                href={card.cta.link}
                                className={styles.statCardCta}
                              >
                                {card.cta.label}
                              </a>
                            )}
                          </div>
                        </div>
                      ))}
                  </div>
                )}
            </div>
          </div>
        )}

        {homepage.featureSection && (
          <div className={styles.featureSection}>
            {homepage.featureSection.highlight && (
              <div className={styles.featureHighlight}>
                {homepage.featureSection.highlight.image && (
                  <div className={styles.featureHighlightImage}>
                    <Image
                      src={homepage.featureSection.highlight.image.url}
                      alt={
                        homepage.featureSection.highlight.image.filename ||
                        "Feature highlight"
                      }
                      width={142}
                      height={124}
                    />
                  </div>
                )}
                {homepage.featureSection.highlight.title && (
                  <h2 className={styles.featureHighlightTitle}>
                    {homepage.featureSection.highlight.title}
                  </h2>
                )}
                {homepage.featureSection.highlight.subtitle && (
                  <p className={styles.featureHighlightSubtitle}>
                    {homepage.featureSection.highlight.subtitle}
                  </p>
                )}
              </div>
            )}
            {homepage.featureSection.featureCard &&
              homepage.featureSection.featureCard.length > 0 && (
                <div className={styles.featureCards}>
                  {homepage.featureSection.featureCard
                    .filter((card) => !card.hideCard)
                    .map((card, index) => (
                      <div key={index} className={styles.featureCard}>
                        <div className={styles.featureCardMedia}>
                          {card.mediaType
                            ? // Image
                              card.cardMedia.url && (
                                <Image
                                  src={card.cardMedia.url}
                                  alt={card.title || "Feature card"}
                                  width={600}
                                  height={400}
                                  style={{ width: "100%", height: "auto" }}
                                />
                              )
                            : // Video
                              card.cardMedia.video.streamingUrl && (
                                <HlsVideoPlayer
                                  src={card.cardMedia.video.streamingUrl}
                                  className={styles.featureCardVideo}
                                  autoPlay
                                  muted
                                  loop
                                  playsInline
                                />
                              )}
                        </div>

                        <div className={styles.featureCardContentWrapper}>
                          <div className={styles.featureCardContent}>
                            {card.title && (
                              <h3 className={styles.featureCardTitle}>
                                {card.title}
                              </h3>
                            )}
                            {card.subtitle && (
                              <p className={styles.featureCardSubtitle}>
                                {card.subtitle}
                              </p>
                            )}
                          </div>
                          {card.cta && card.cta.label && (
                            <a
                              href={card.cta.link}
                              className={styles.featureCardCta}
                            >
                              {card.cta.label}
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                </div>
              )}
          </div>
        )}
      </main>
      {!homepage.homeBanner.hideBanner && homepage.homeBanner.background && (
        <div className={styles.homeBanner}>
          {homepage.homeBanner.backgroundType
            ? // Image background
              homepage.homeBanner.background.url && (
                <div
                  className={styles.bannerImage}
                  style={{
                    backgroundImage: `url(${homepage.homeBanner.background.url})`,
                  }}
                />
              )
            : // HLS Video background
              homepage.homeBanner.background.video.streamingUrl && (
                <>
                  <HlsVideoPlayer
                    src={homepage.homeBanner.background.video.streamingUrl}
                    className={styles.bannerVideo}
                    autoPlay
                    muted
                    loop
                    playsInline
                  />
                  <div className={styles.bannerOverlay} />
                </>
              )}
          <div className={styles.bannerContent}>
            {homepage.homeBanner.title && (
              <h2 className={styles.bannerTitle}>
                {homepage.homeBanner.title}
              </h2>
            )}
            {homepage.homeBanner.subtitle && (
              <p className={styles.bannerSubtitle}>
                {homepage.homeBanner.subtitle}
              </p>
            )}
          </div>
        </div>
      )}
      {!homepage.footerBanner.hideSection &&
        homepage.footerBanner.backgroundVideo && (
          <div className={styles.banner}>
            {homepage.footerBanner.backgroundTypeImageVideo
              ? // Image background
                homepage.footerBanner.backgroundVideo.url && (
                  <div
                    className={styles.bannerImage}
                    style={{
                      backgroundImage: `url(${homepage.footerBanner.backgroundVideo.url})`,
                    }}
                  />
                )
              : // HLS Video background
                homepage.footerBanner.backgroundVideo.video.streamingUrl && (
                  <>
                    <HlsVideoPlayer
                      src={
                        homepage.footerBanner.backgroundVideo.video.streamingUrl
                      }
                      className={styles.bannerVideo}
                      autoPlay
                      muted
                      loop
                      playsInline
                    />
                    <div className={styles.bannerOverlay} />
                  </>
                )}
            <div className={styles.bannerContent}>
              {homepage.footerBanner.content
                .split(/\\n/)
                .map((part, index, array) => (
                  <React.Fragment key={index}>
                    {parseContentLinks(part)}
                    {index < array.length - 1 && <br />}
                  </React.Fragment>
                ))}
            </div>
          </div>
        )}
      <Footer />
    </div>
  );
}
