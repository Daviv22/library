import { createAddBookModal } from './addBookModal.js';

const btnAddBook = document.getElementById('btn-add-book');
const myLibrary = []
let categories = ['Fantasia', 'História', 'Biografia']

class Book {
    constructor({title, author, file, numberOfPages = 0, categories}) {
        this.id = crypto.randomUUID();
        this.title = title;
        this.author = author;
        this.file = file;
        this.numberOfPages = numberOfPages;
        this.pagesRead = 0;
        this.isFinished = false;
        this.isFavorite = false;
        this.categories = categories;
    }
}


btnAddBook.addEventListener('click', () => {
    const modal = createAddBookModal({
        categories: categories,
        onSubmit: (data) => {
            const newBook = new Book(data);
            myLibrary.push(newBook);
            modal.close();
        }
    });

    document.body.append(modal);
    modal.showModal();

    modal.addEventListener('close', () => {
        modal.remove();
    });
})
