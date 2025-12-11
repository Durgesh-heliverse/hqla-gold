const HOMEPAGE_QUERY = `
  query Homepage {
    homepage {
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
      statSection {
        highlight {
          heading1
          heading2
          heading3
          subHeading
        }
        statCard {
          hideCard
          mediaType
          cardMedia {
            url
            filename
            mimeType
            size
            video {
              muxPlaybackId
              streamingUrl
              thumbnailUrl
            }
          }
          title
          subtitle
          cta {
            label
            link
          }
        }
      }
      featureSection{
        highlight {
          image {
            url
            filename
            mimeType
            size
          }
          title
          subtitle
        }
        featureCard {
          hideCard
          mediaType
          cardMedia {
            url
            filename
            mimeType
            size
            video {
              muxPlaybackId
              streamingUrl
              thumbnailUrl
            }
          }
          title
          subtitle
          cta {
            label
            link
          }
        }
      }
      homeBanner {
        hideBanner
        title
        subtitle
        backgroundType
        background {
          url
          video {
            muxPlaybackId
            streamingUrl
            thumbnailUrl
          }
        }
      }
      footerBanner {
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

export default HOMEPAGE_QUERY;
