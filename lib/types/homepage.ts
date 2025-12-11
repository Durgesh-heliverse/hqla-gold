interface Cta {
  label: string;
  link: string;
}

interface BackgroundImage {
  url: string;
  filename: string;
  mimeType: string;
  size: number;
}

interface Video {
  muxPlaybackId: string;
  streamingUrl: string;
  thumbnailUrl: string;
}

interface BackgroundVideo {
  url: string;
  video: Video;
}

interface HeroSection {
  highlightTitle: string;
  title: string;
  subTitle: string;
  cta: Cta;
  backgroundImage: BackgroundImage;
}

interface HomeBanner {
  hideBanner: boolean;
  title: string;
  subtitle: string;
  backgroundType: boolean;
  background: BackgroundVideo;
}

interface FooterBanner {
  backgroundVideo: BackgroundVideo;
  backgroundTypeImageVideo: boolean;
  content: string;
  hideSection: boolean;
}

interface FeatureHighlight {
  image: BackgroundImage;
  title: string;
  subtitle: string;
}

interface FeatureCard {
  hideCard: boolean;
  mediaType: boolean;
  cardMedia: BackgroundVideo;
  title: string;
  subtitle: string;
  cta: Cta;
}

interface FeatureSection {
  highlight: FeatureHighlight;
  featureCard: FeatureCard[];
}

interface StatHighlight {
  heading1: string;
  heading2: string;
  heading3: string;
  subHeading: string;
}

interface StatCard {
  hideCard: boolean;
  mediaType: boolean;
  cardMedia: BackgroundVideo;
  title: string;
  subtitle: string;
  cta: Cta;
}

interface StatSection {
  highlight: StatHighlight;
  statCard: StatCard[];
}

interface Homepage {
  heroSection: HeroSection;
  homeBanner: HomeBanner;
  statSection: StatSection;
  featureSection: FeatureSection;
  footerBanner: FooterBanner;
}

interface HomepageQueryResponse {
  homepage: Homepage;
}

export type { Homepage, HomepageQueryResponse };
