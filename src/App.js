import { useState } from "react";
import BookCreate from './Components/BookCreate'
import BookList from './Components/BookList'

function App() {
  const [books, setBooks] = useState([])

  const createBook = (title) => {
    const updatedBook = [
      ...books,
      { id: Math.round(Math.random() * 999), title, },
    ]
    setBooks(updatedBook)
  }

  const deleteBookByID = (id) => {
    const updatedBooks = books.filter((book) => {
      return book.id !== id;
    })
    setBooks(updatedBooks)
  }
  const editBookById = (id, newTitle) => {
    const updatedBook = books.map((book) => {
      if (book.id === id) {
        return { ...book, title: newTitle }
      }
      return book;
    })
    setBooks(updatedBook)
  }


  return (
    <div className="app" >
      <h1>ReadingList</h1>
      <BookList books={books} onDelete={deleteBookByID} onEdit={editBookById} />
      <BookCreate onCreate={createBook} />
    </div>
  );
}

export default App;
