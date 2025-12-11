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

interface Description {
  description: string;
}

interface Answer {
  hideAnswer: boolean;
  heading1: string;
  heading2Highlighted: string;
  heading3: string;
  description: Description[];
  source: string;
  images: BackgroundImage[];
}

interface Accordian {
  hideAccordian: boolean;
  ques: string;
  answer: Answer[];
}

interface Banner {
  backgroundVideo: BackgroundVideo;
  backgroundTypeImageVideo: boolean;
  content: string;
  hideSection: boolean;
}

interface EvidencePage {
  heroSection: HeroSection;
  accordian: Accordian[];
  banner: Banner;
}

interface EvidenceQueryResponse {
  evidencepage: EvidencePage;
}

export type { EvidenceQueryResponse, Answer, Accordian };