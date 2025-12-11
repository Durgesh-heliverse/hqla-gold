const DOWNLOAD_QUERY = `
  query DownloadPage {
    downloadpage {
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
      linksSection {
        title
        links {
          label
          documentType
          documentLink
          document {
            url
            filename
            mimeType
            size
          } 
        }
      }
    }
  }
`;

export default DOWNLOAD_QUERY;
