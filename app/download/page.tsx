import DOWNLOAD_QUERY from "@/lib/queries/download";
import { draftMode } from "next/headers";
import styles from "./page.module.css";
import { performRequest } from "@/lib/datocms";
import { DownloadQueryResponse } from "@/lib/types/download";
import Footer from "@/components/footer";

export default async function DownloadPage() {
  const { isEnabled } = await draftMode();
  const data = (await performRequest(DOWNLOAD_QUERY, {
    includeDrafts: isEnabled,
  })) as DownloadQueryResponse;
  const downloadPage = data.downloadpage;

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.hero}>
          {downloadPage.heroSection.backgroundImage && (
            <div
              className={styles.backgroundImage}
              style={{
                backgroundImage: `url(${downloadPage.heroSection.backgroundImage.url})`,
              }}
            />
          )}
          <div className={styles.heroContent}>
            {downloadPage.heroSection.highlightTitle && (
              <div className={styles.highlightTitle}>
                {downloadPage.heroSection.highlightTitle}
              </div>
            )}
            <h1 className={styles.title}>{downloadPage.heroSection.title}</h1>
            {downloadPage.heroSection.subTitle && (
              <p className={styles.subTitle}>
                {downloadPage.heroSection.subTitle}
              </p>
            )}
            {downloadPage.heroSection.cta &&
              downloadPage.heroSection.cta.label && (
                <div className={styles.ctas}>
                  <a
                    href={downloadPage.heroSection.cta.link}
                    className={styles.primary}
                  >
                    {downloadPage.heroSection.cta.label}
                  </a>
                </div>
              )}
          </div>
        </div>

        {downloadPage.linksSection && downloadPage.linksSection.length > 0 && (
          <div className={styles.linksSection}>
            {downloadPage.linksSection.map((section, index) => (
              <div key={index} className={styles.section}>
                {section.title && (
                  <h2 className={styles.sectionTitle}>{section.title}</h2>
                )}
                {section.links && section.links.length > 0 && (
                  <div className={styles.links}>
                    {section.links.map((link, linkIndex) => (
                      <a
                        key={linkIndex}
                        href={
                          link.documentType
                            ? link.document.url
                            : link.documentLink
                        }
                        className={styles.link}
                        download={link.documentType ? true : undefined}
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
