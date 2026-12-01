export type Book = {
  id: string;
  title: string;
  author: string;
  seriesNumber?: number;
  publishDate: string;
  genre: string[];
  coverUrl?: string;
};