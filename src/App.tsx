import type { ApiSearchResponse } from "./type/apiBook";
import type { Book } from "./type/book";
import { useState, useEffect } from "react";

async function getBooks(keyword: string) {
  const response = await fetch(
    `https://openlibrary.org/search.json?q=${encodeURIComponent(keyword)}&fields=key,title,author_name,first_publish_year,subject,cover_i&limit=5`,
  );

  if (!response.ok) {
    throw new Error(`Response status: ${response.status}`);
  }

  const data: ApiSearchResponse = await response.json();

  const books: Book[] = data.docs.map((book) => {
    return {
      id: book.key,
      title: book.title,
      author: book.author_name?.[0] || "unknown author",
      publishDate: book.first_publish_year?.toString() || "Unknown",
      genre: book.subject ?? [],
      coverUrl: book.cover_i
        ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
        : undefined,
    };
  });

  return books;
}

function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setIsLoading] = useState(true);
  const [error, setError] = useState<string>("");
  const [keyword, setKeyword] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState<string>("Harry potter");

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSearchQuery(keyword);
  };

  useEffect(() => {
    async function loadBooks() {
      setIsLoading(true);
      setError("")
      try {
        const result = await getBooks(searchQuery);

        setBooks(result);
      } catch (error) {
        setError("Error and there is no book to show");
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    }
    loadBooks();
  }, [searchQuery]);
  return (
    <main>
      <h1>Book Tracker</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>
      {loading && "Loading"}
      {error && <p>{error}</p>}
      {books.map((book) => {
        return (
          <article key={book.id}>
            <h2>{book.title}</h2>
            <p>Author:{book.author}</p>
            <p>Publish:{book.publishDate}</p>
            {book.coverUrl && <img src={book.coverUrl} alt={book.title} />}
          </article>
        );
      })}
    </main>
  );
}

export default App;
