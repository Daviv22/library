import { createAddBookModal } from './addBookModal.js';

const btnAddBook = document.getElementById('btn-add-book');

btnAddBook.addEventListener('click', () => {
    createAddBookModal();
})

const myLibrary = []

const body = document.getElementById('body')

class Book {
    constructor(title, autor, numberOfPages, categories) {
        this.id = crypto.randomUUID();
        this.title = title;
        this.autor = autor;
        this.numberOfPages = numberOfPages;
        this.pagesRead = 0;
        this.isFinished = false;
        this.isFavorite = false;
        this.categories = categories;
    }
}

function addBook(title, autor, numberOfPages, categories) {
    const newBook = new Book(title, autor, numberOfPages, categories);
    myLibrary.push(newBook);
    return newBook
}
