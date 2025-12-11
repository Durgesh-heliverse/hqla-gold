interface NavElement {
  label: string;
  slug: string;
  arrowSymbol: boolean;
}

interface Navbar {
  navElement: NavElement[];
}

interface NavbarQueryResponse {
  navbar: Navbar;
}

export type { NavElement, Navbar, NavbarQueryResponse };