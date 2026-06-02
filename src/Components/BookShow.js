import { useState } from "react";
import BookEdit from './BookEdit'

function BookShow({ book, onDelete, onEdit }) {
    const [showEdit, SetShowEdit] = useState(false)


    const handleDeleteClick = () => {
        onDelete(book.id)
    }

    const handleSubmit = (id, newTitle) => {
        SetShowEdit(false);
        onEdit(book.id, newTitle);
    }

    const handleEditClick = () => {
        SetShowEdit(!showEdit)
    }
    let content = <h3>{book.title}</h3>
    if (showEdit) {
        content = <BookEdit onSubmit={handleSubmit} book={book} />
    }



    return <div className="book-show">
        <img alt="books" src={`https://picsum.photos/seed/${book.id}/300/200`} />
        {content}
        <div className="actions" >
            <button className="edit" onClick={handleEditClick}>Edit</button>
            <button className="delete" onClick={handleDeleteClick}>Delete</button>
        </div>
    </div>
}
export default BookShow;