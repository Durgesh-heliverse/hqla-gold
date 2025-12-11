const NAVBAR_QUERY = `
  query AllNavbar {
    navbar {
      navElement {
        label
        slug
        arrowSymbol
      }
    }
  }
`;

export default NAVBAR_QUERY;