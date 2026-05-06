import { createAddBookModal } from './addBookModal.js';

const btnAddBook = document.getElementById('btn-add-book');

let categories = ['Fantasia', 'História', 'Biografia']

const bookModal = createAddBookModal({
    categories: categories,
    onSubmit: (novoLivro) => {
        console.log('Livro criado:', novoLivro);
    }
});

btnAddBook.addEventListener('click', () => {
    document.body.append(bookModal);
})

const myLibrary = []


export class Book {
    constructor(title, author, file, numberOfPages, categories) {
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

function addBook(title, autor, numberOfPages, categories) {
    const newBook = new Book(title, autor, numberOfPages, categories);
    myLibrary.push(newBook);
    return newBook
}
