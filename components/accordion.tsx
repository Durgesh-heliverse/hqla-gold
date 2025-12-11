"use client";

import { useState } from "react";
import Image from "next/image";
import { Accordian } from "@/lib/types/evidence";
import { Heading2 } from "@/lib/utils/parse-heading-2";
import { SourceText } from "@/lib/utils/parse-source-text";
import styles from "@/styles/accordion.module.css";

export default function AccordionItem({
  ques,
  answer,
}: Omit<Accordian, "hideAccordian">) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={styles.accordionItem}>
      <button
        className={styles.accordionHeader}
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <span className={styles.question}>{ques}</span>
        <span className={`${styles.chevron} ${isOpen ? styles.open : ""}`}>
          <svg
            viewBox="0 0 72 72"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M18 27L36 45L54 27"
              stroke="#FFCB3C"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </button>
      {isOpen && (
        <div className={styles.accordionContent}>
          {answer
            .filter((item) => !item.hideAnswer)
            .map((item, idx) => (
              <div key={idx} className={styles.answerItem}>
                <div className={styles.answerItemContent}>
                  {/* Group 1: Title */}
                  {item.heading1 && (
                    <div className={`${styles.spacedGroup}`}>
                      <h3 className={styles.heading1}>{item.heading1}</h3>
                    </div>
                  )}

                  {/* Group 2: Main Stat and Chart Title */}
                  {(item.heading2Highlighted || item.heading3) && (
                    <div className={` ${styles.spacedGroup}`}>
                      {item.heading2Highlighted && (
                        <div className={styles.heading2}>
                          <Heading2
                            text={item.heading2Highlighted}
                            mainClassName={styles.heading2Main}
                            parentheticalClassName={
                              styles.heading2Parenthetical
                            }
                          />
                        </div>
                      )}
                      {item.heading3 && (
                        <h5 className={styles.heading3}>{item.heading3}</h5>
                      )}
                    </div>
                  )}

                  {/* Group 3: Description */}
                  {item.description && item.description.length > 0 && (
                    <div className={styles.description}>
                      {item.description.map((desc, descIdx) => (
                        <p key={descIdx}>{desc.description}</p>
                      ))}
                    </div>
                  )}

                  {/* Group 5: Source */}
                  {item.source && (
                    <div className={styles.contentGroup}>
                      <SourceText
                        text={item.source}
                        className={styles.source}
                      />
                    </div>
                  )}

                  {/* Group 6: Images */}
                  {item.images && item.images.length > 0 && (
                    <div className={styles.imagesContainer}>
                      {item.images.map((image, imgIdx) => (
                        <Image
                          key={imgIdx}
                          src={image.url}
                          alt={image.filename || `Chart ${imgIdx + 1}`}
                          className={styles.chartImage}
                          width={1200}
                          height={800}
                          style={{ width: "100%", height: "auto" }}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}
