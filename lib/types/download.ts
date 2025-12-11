interface Cta {
  label: string;
  link: string;
}

interface Link {
  label: string;
  documentType: string;
  documentLink: string;
  document: BackgroundImage;
}

interface BackgroundImage {
  url: string;
  filename: string;
  mimeType: string;
  size: number;
}

interface HeroSection {
  highlightTitle: string;
  title: string;
  subTitle: string;
  cta: Cta;
  backgroundImage: BackgroundImage;
}

interface LinksSection {
  title: string;
  links: Link[];
}

interface DownloadPage {
  heroSection: HeroSection;
  linksSection: LinksSection[];
}

interface DownloadQueryResponse {
  downloadpage: DownloadPage;
}

export type { DownloadQueryResponse };
