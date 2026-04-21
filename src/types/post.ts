export type Pillar = "Education" | "Proof" | "Authority" | "Pain" | "Brand";

export interface NotionPost {
  id: string;
  title: string;
  coverText: string;
  coverVisualPrompt: string;
  feedCaption: string;
  hashtags: string;
  pillar: Pillar | null;
  postTime: string;
  slides: {
    slide2Text: string;
    slide3Text: string;
    slide4Text: string;
    slide5Text: string;
    slide6Text: string;
    slide2VisualPrompt: string;
    slide3VisualPrompt: string;
    slide4VisualPrompt: string;
    slide5VisualPrompt: string;
    slide6VisualPrompt: string;
  };
  ctaSlideText: string;
  status: string;
  date: string | null;
  day: number | null;
}
