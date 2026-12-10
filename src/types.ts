export type SectionId = 'profile' | 'e-commerce' | 'advertising' | 'films' | 'save-slot' | 'last-rescue' | 'process' | 'resume' | 'contact';
export type ImageMedia = { kind: 'image'; src?: string; alt: string; caption?: string; layout?: 'wide' | 'portrait'; label?: string };
export type VideoMedia = { kind: 'video'; src?: string; poster?: string; title: string; caption?: string; captions?: string; mimeType?: string };
export type Media = ImageMedia | VideoMedia;
export type ContentBlock =
  | { kind: 'text'; heading: string; body: string }
  | { kind: 'gallery'; heading?: string; items: ImageMedia[] }
  | { kind: 'media'; media: Media }
  | { kind: 'link'; label: string; href: string };
export type Project = {
  id: string; section: SectionId; title: string; subtitle: string; type: string;
  cover: ImageMedia; lead: Media; overview: string; scope: string[];
  result: ContentBlock[]; process: ContentBlock[];
  aiWorkflow: ContentBlock[]; role?: string; period?: string; tools?: string[];
  facts?: [string, string][];
  gallery?: ImageMedia[];
  detail?: ImageMedia;
  adFormats?: {story:ImageMedia;banner:ImageMedia};
};
export type Section = { id: SectionId; label: string; icon: string; eyebrow: string; intro: string };
