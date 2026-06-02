import { useState } from "react";

function BookEdit({ onSubmit, book }) {
    const [newTitle, setNewTitle] = useState(book.title)
    const handleChange = (event) => {
        setNewTitle(event.target.value)
    }
    const handleSubmit = (event) => {
        event.preventDefault();
        console.log('newTitle', newTitle)
        onSubmit(book.id, newTitle)
    }

    return <div>
        <form className="book-edit" onSubmit={handleSubmit}>
            <label>Title</label>
            <input className="input" value={newTitle} onChange={handleChange} />
            <button className="button is-primary">save</button>
        </form>
    </div>
}
export default BookEdit;