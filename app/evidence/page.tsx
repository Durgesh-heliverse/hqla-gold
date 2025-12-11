import EVIDENCE_QUERY from "@/lib/queries/evidence";
import { draftMode } from "next/headers";
import styles from "./page.module.css";
import { performRequest } from "@/lib/datocms";
import { EvidenceQueryResponse } from "@/lib/types/evidence";
import Footer from "@/components/footer";
import { parseContentLinks } from "@/lib/utils/parse-content-links";
import HlsVideoPlayer from "@/components/hls-video-player";
import AccordionItem from "@/components/accordion";

export default async function EvidencePage() {
  const { isEnabled } = await draftMode();
  const data = (await performRequest(EVIDENCE_QUERY, {
    includeDrafts: isEnabled,
  })) as EvidenceQueryResponse;
  const evidencePage = data.evidencepage;

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.hero}>
          {evidencePage.heroSection.backgroundImage && (
            <div
              className={styles.backgroundImage}
              style={{
                backgroundImage: `url(${evidencePage.heroSection.backgroundImage.url})`,
              }}
            />
          )}
          <div className={styles.heroContent}>
            {evidencePage.heroSection.highlightTitle && (
              <div className={styles.highlightTitle}>
                {evidencePage.heroSection.highlightTitle}
              </div>
            )}
            <h1 className={styles.title}>{evidencePage.heroSection.title}</h1>
            {evidencePage.heroSection.subTitle && (
              <p className={styles.subTitle}>
                {evidencePage.heroSection.subTitle}
              </p>
            )}
            {evidencePage.heroSection.cta &&
              evidencePage.heroSection.cta.label && (
                <div className={styles.ctas}>
                  <a
                    href={evidencePage.heroSection.cta.link}
                    className={styles.primary}
                  >
                    {evidencePage.heroSection.cta.label}
                  </a>
                </div>
              )}
          </div>
        </div>
        {evidencePage.accordian && evidencePage.accordian.length > 0 && (
          <div className={styles.accordionSection}>
            {evidencePage.accordian
              .filter((item) => !item.hideAccordian)
              .map((item, index) => (
                <AccordionItem
                  key={index}
                  ques={item.ques}
                  answer={item.answer}
                />
              ))}
          </div>
        )}
      </main>
      {!evidencePage.banner.hideSection &&
        evidencePage.banner.backgroundVideo && (
          <div className={styles.banner}>
            {evidencePage.banner.backgroundTypeImageVideo
              ? // Image background
                evidencePage.banner.backgroundVideo.url && (
                  <div
                    className={styles.bannerImage}
                    style={{
                      backgroundImage: `url(${evidencePage.banner.backgroundVideo.url})`,
                    }}
                  />
                )
              : // HLS Video background
                evidencePage.banner.backgroundVideo.video.streamingUrl && (
                  <>
                    <HlsVideoPlayer
                      src={
                        evidencePage.banner.backgroundVideo.video.streamingUrl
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
              {parseContentLinks(evidencePage.banner.content)}
            </div>
          </div>
        )}
      <Footer />
    </div>
  );
}
