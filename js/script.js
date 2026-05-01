const myLibrary = []

class Book {
    constructor(title, autor, numberOfPages) {
        this.id = crypto.randomUUID();
        this.title = title;
        this.autor = autor;
        this.numberOfPages = numberOfPages;
        this.readPages = 0;
        this.isFinished = false;
    }
}

function addBook(title, autor, numberOfPages) {
    const newBook = new Book(title, autor, numberOfPages);
    myLibrary.push(newBook);
    return newBook
}