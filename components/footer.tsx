import { draftMode } from "next/headers";
import { Fragment } from "react";
import { performRequest } from "@/lib/datocms";
import FOOTER_QUERY from "@/lib/queries/footer";
import { FooterQueryResponse } from "@/lib/types/footer";
import Link from "next/link";
import Image from "next/image";
import styles from "@/styles/footer.module.css";

export default async function Footer() {
  const { isEnabled } = await draftMode();

  let footerData: FooterQueryResponse["footer"] | null = null;
  try {
    const data = (await performRequest(FOOTER_QUERY, {
      includeDrafts: isEnabled,
    })) as FooterQueryResponse;

    if (data.footer) {
      footerData = data.footer;
    }
  } catch {
    return null;
  }

  if (!footerData) {
    return null;
  }

  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>
        {footerData.headline && (
          <h2 className={styles.headline}>{footerData.headline}</h2>
        )}

        {footerData.linksSection && footerData.linksSection.length > 0 && (
          <div
            className={`${styles.linksSection} ${
              footerData.linksSection.length === 1
                ? styles.singleColumn
                : footerData.linksSection.length === 2
                ? styles.twoColumns
                : styles.multipleColumns
            }`}
          >
            {footerData.linksSection.map((section, index) => (
              <Fragment key={index}>
                <div className={styles.section}>
                  {section.title && (
                    <h3 className={styles.sectionTitle}>{section.title}</h3>
                  )}
                  {section.links && section.links.length > 0 && (
                    <ul className={styles.links}>
                      {section.links.map((link, linkIndex) => (
                        <li key={linkIndex}>
                          <Link href={link.slug} className={styles.link}>
                            {link.label}
                            {link.showArrow && (
                              <span className={styles.arrow}>
                                <Image
                                  src="/images/arrow.svg"
                                  alt="Arrow"
                                  width={24}
                                  height={24}
                                />
                              </span>
                            )}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                {footerData &&
                  footerData.linksSection.length === 2 &&
                  index === 0 && (
                    <div className={styles.divider}>
                      <Image
                        src="/images/divider.svg"
                        alt=""
                        width={1}
                        height={104}
                        className={styles.dividerImage}
                      />
                    </div>
                  )}
              </Fragment>
            ))}
          </div>
        )}
      </div>
    </footer>
  );
}
