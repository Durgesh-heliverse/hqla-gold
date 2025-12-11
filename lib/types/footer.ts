interface Link {
  label: string;
  slug: string;
  showArrow: boolean;
}

interface LinksSection {
  title: string;
  links: Link[];
}

interface Footer {
  headline: string;
  linksSection: LinksSection[];
}

interface FooterQueryResponse {
  footer: Footer;
}

export type { Link, LinksSection, Footer, FooterQueryResponse };