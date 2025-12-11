const EVIDENCE_QUERY = `
  query EvidencePage {
    evidencepage {
      heroSection {
        highlightTitle 
        title
        subTitle
        cta {
          label
          link
        }
        backgroundImage {
            url
            filename
            mimeType
            size
          } 
      }
      accordian {
        hideAccordian
        ques
        answer {
          hideAnswer
          heading1
          heading2Highlighted
          heading3
          description {
            description
          }
          source
          images {
            url
            filename
            mimeType
            size
          }
        }
      }
      banner {
        backgroundVideo {
          url
          video {
            muxPlaybackId
            streamingUrl
            thumbnailUrl
          }
        }
        backgroundTypeImageVideo
        content
        hideSection
      }
    }
  }
`;

export default EVIDENCE_QUERY;
