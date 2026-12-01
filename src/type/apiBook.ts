export type ApiBook = {
  key: string,
  title: string,
  author_name?: string[],
  first_publish_year?: number,
  subject?: string[],
  cover_i?: number
};

export type ApiSearchResponse = {
  numFound: number;
  start: number;
  docs: ApiBook[];
};