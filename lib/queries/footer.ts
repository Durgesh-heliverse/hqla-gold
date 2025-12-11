const FOOTER_QUERY = `
  query AllFooter {
    footer {
      headline
      linksSection {
        title
        links {
          label
          slug
          showArrow
        }
      }
    }
  }
`;

export default FOOTER_QUERY;
