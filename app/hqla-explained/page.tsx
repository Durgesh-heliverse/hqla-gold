import EVIDENCE_QUERY from "@/lib/queries/evidence";
import { draftMode } from "next/headers";
import styles from "./page.module.css";
import { performRequest } from "@/lib/datocms";
import { EvidenceQueryResponse } from "@/lib/types/evidence";
import Footer from "@/components/footer";
import { parseContentLinks } from "@/lib/utils/parse-content-links";
import HlsVideoPlayer from "@/components/hls-video-player";
import AccordionItem from "@/components/accordion";
import Image from "next/image";

export default async function EvidencePage() {
  const { isEnabled } = await draftMode();
  const data = (await performRequest(EVIDENCE_QUERY, {
    includeDrafts: isEnabled,
  })) as EvidenceQueryResponse;
  const evidencePage = data.evidencepage;

  // TODO: replace with CMS data
  const hqlaCharacteristics = [
    {
      number: 1,
      title: "Low Risk",
      subtitle: "credit risk, subordination, duration, legal, inflation, FX",
      passed: true,
      variant: "gold",
    },
    {
      number: 2,
      title: "Ease and Certainty of Valuation",
      subtitle: "readily available market price",
      passed: true,
      variant: "gold",
    },
    {
      number: 3,
      title: "Low Correlation with Risky Assets",
      subtitle: "not subject to highly correlated risk",
      passed: true,
      variant: "gold",
    },
    {
      number: 4,
      title: "Listed on a Developed and Recognised Exchange",
      subtitle: "",
      passed: true,
      variant: "gold",
    },
    {
      number: 5,
      title: "Active and Sizeable Market",
      subtitle: "robust market infrastructure",
      passed: false,
      variant: "purple",
    },
    {
      number: 6,
      title: "Low Volatility",
      subtitle: "prices remain relatively stable",
      passed: false,
      variant: "purple",
    },
    {
      number: 7,
      title: "Flight to Quality",
      subtitle: "favoured during systemic crisis",
      passed: true,
      variant: "gold",
    },
  ];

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
       
       <div className={styles.baselSection}>
                 <h2 className={styles.baselSectionTitle}>What is Basel?</h2>
                 <p className={styles.baselSectionDescription}>Basel III is an international regulatory framework, primarily aimed at strengthening the global banking system. It's a set of reforms designed to enhance the regulation, supervision, and risk management of banks in response to the global financial crisis of 2007-2008. The framework was developed by the Basel Committee on Banking Supervision (BCBS), a committee composed of bank supervisors from various countries. </p>


                 <h2 className={styles.baselSectionLcrHqla}>What is LCR/HQLA?</h2>
                 <p className={styles.baselSectionLcrHqlaDescription}>In 2013, the European Banking Authority (EBA) was tasked by the European Commission to advise on uniform standard definitions of liquidity assets for the Liquidity Coverage Ratio (LCR) rule.  Two ratios were developed to tackle potential liquidity risks in a stressed market scenario:  the Liquidity Coverage Ratio (LCR) and the Net Stable Funding Ratio (NSFR). The two calculations were used to set minimum liquidity requirements, intended to reduce liquidity risk and mismatched date funding risk and were incorporated into the Basel III regulations.  </p>
       </div>

       <div className={styles.lcrHqlaTab}>
        <div className={styles.lcrHqlaTabStack}>
          <div className={`${styles.lcrHqlaCard} ${styles.lcrHqlaCardGold} ${styles.lcrHqlaCardGoldFirst}`}  >
            Following the Global Financial Crisis, Regulatory Capital rules on
            Banks were tightened.
          </div>

          <div className={styles.lcrHqlaCurves} aria-hidden />

          <div className={`${styles.lcrHqlaCard} ${styles.lcrHqlaCardGold}`}>
            The Basel Committee on Banking Supervision (BCBS) introduced the
            classification of <strong>High-Quality Liquid Assets (HQLA)</strong>{" "}
            as part of Basel III in 2010.
          </div>

          <div className={styles.lcrHqlaVertical} aria-hidden />

          <div className={`${styles.lcrHqlaCard} ${styles.lcrHqlaCardGold} ${styles.lcrHqlaCardGoldFirst}`}>
            Assets classified as HQLA are considered to be relatively safe
            assets to hold within the{" "}
            <strong>Liquidity Coverage Ratio (LCR)</strong> and{" "}
            <strong>Net Stable Funding Requirement (NSFR)</strong> rules for
            banks.
          </div>

{/* bototm cards */}
          <div className={styles.lcrHqlaBottom}>
          <div className={`${styles.lcrHqlaCurves} ${styles.lcrHqlaCurvesBottom}`} aria-hidden />
          <div className={`${styles.lcrHqlaCard} ${styles.lcrHqlaCardPurple}`}>
            <p>
              Banks must constantly hold enough <strong>HQLA</strong> to cover
              potential short-term liquidity needs in the event of a{" "}
              <strong>30-day liquidity crisis.</strong>
            </p>
          </div>
          <div className={`${styles.lcrHqlaCard} ${styles.lcrHqlaCardNavy}`}>
            <p>
              Banks must ensure they have enough{" "}
              <strong>Available Stable Funding (ASF)</strong> to support their{" "}
              <strong>Required Stable Funding (RSF)</strong> needs.
            </p>
          </div>
        </div>

        </div>


        
       </div>

       <div className={styles.levelSection}>
         <div className={styles.levelItem}>
          <div className={styles.levelItemContent}>
            <div className={styles.levelItemContentImage}>
            <Image className={styles.levelItemContentImageImage} src="/gold-level.png" alt="european banking authority" width={100} height={100} />
            </div>
            <p className={styles.levelIntro}>
              In 2013 the European Banking Authority created their own list of assets that could be used as HQLA.These were split into different groups according to perceived liquidity characteristics:
            </p>
            

            <div className={styles.levelGroup}>
              <h3 className={styles.levelHeading}>Level 1</h3>
              <p className={styles.levelDescription}>
                Extremely High Quality Liquid Assets (e-HQLA) such as Government bonds (or equivalent) and cash.
              </p>
            </div>

            <div className={styles.levelGroup}>
              <h3 className={styles.levelHeading}>Level 2</h3>
              <p className={styles.levelDescription}>
                These contain less liquid assets such as qualifying covered bonds, corporate bonds, asset-backed securities and equities. Level 2 assets are further split into 2A and 2B.
              </p>
              <p className={styles.levelDescription}>
                These contain less liquid assets such as qualifying covered bonds, corporate bonds, asset-backed securities and equities. Level 2 assets are further split into 2A and 2B.
              </p>
              <p className={styles.levelDescription}>
                These contain less liquid assets such as qualifying covered bonds, corporate bonds, asset-backed securities and equities. Level 2 assets are further split into 2A and 2B.
              </p>


              
             
            </div>

            <div className={styles.levelGroup}>
              {/* <h3 className={styles.levelHeading}>Level 1</h3> */}
              <p className={styles.levelDescription}>
                Extremely High Quality Liquid Assets (e-HQLA) such as Government bonds (or equivalent) and cash.
              </p>
            </div>
          
            
          </div>
        </div>
       </div>

       <div className={styles.goldNotIncluded}>
       <h2 className={styles.baselSectionTitle}>What is Basel?</h2>
       <p className={styles.baselSectionDescriptionGoldNotIncluded}>Basel III is an international regulatory framework, primarily aimed at strengthening the global banking system. It's a set of reforms designed to enhance the regulation, supervision, and risk management of banks in response to the global financial crisis of 2007-2008. The framework was developed by the Basel Committee on Banking Supervision (BCBS), a committee composed of bank supervisors from various countries. </p>
       </div>

       <div className={styles.hqlaCharacterstic}>
         <div className={styles.hqlaHeader}>
           <div className={styles.hqlaHeaderBlock}>
             <span className={styles.hqlaHeaderLabel}>HQLA <br/>Characteristics</span>
            
           </div>
           <div className={styles.hqlaHeaderBlock2}>
             <span className={styles.hqlaHeaderLabel}>BCBS <br/>Assessment</span>
           </div>
         </div>

         <div className={styles.hqlaRows}>
           {hqlaCharacteristics.map((item) => {
             const rowClass =
               item.variant === "purple"
                 ? `${styles.hqlaRow} ${styles.hqlaRowPurple}`
                 : `${styles.hqlaRow} ${styles.hqlaRowGold}`;
             const statusClass = item.passed ? styles.hqlaCheck : styles.hqlaCross;

             return (
               <div key={item.number} className={rowClass}>
                 <div className={styles.hqlaRowLeft}>
                   <div className={styles.hqlaNumber}>{item.number}.</div>
                   <div className={styles.hqlaCopy}>
                     <div className={styles.hqlaTitle}>{item.title}</div>
                     {item.subtitle && (
                       <div className={styles.hqlaSubtitle}>{item.subtitle}</div>
                     )}
                   </div>
                 </div>
                 <div className={styles.hqlaRowRight}>
                   <span className={statusClass}>{item.passed ? "✓" : "✕"}</span>
                 </div>
               </div>
             );
           })}
         </div>
       </div>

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
