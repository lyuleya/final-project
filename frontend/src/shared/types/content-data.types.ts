export type ContentSection = {
  title?: string;
  paragraphs?: string[];
  list?: string[];
  additionalParagraphs?: string[];
};

export type ContentData = {
  updatedAt?: string;
  intro?: string[];
  sections?: ContentSection[];
};
