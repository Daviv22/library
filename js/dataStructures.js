export class Book {
    constructor({title, cover_image, author, file, numberOfPages = 0, categories}) {
        this.id = crypto.randomUUID();
        this.cover_image = cover_image;
        this.title = title;
        this.author = author;
        this.file = file;
        this.numberOfPages = numberOfPages;
        this.pagesRead = 0;
        this.isFinished = false;
        this.isFavorite = false;
        this.categories = categories;
    }

    editTitle(newTitle) {
        this.title = newTitle;
    }

    editAuthor(newAuthor) {
        this.author = newAuthor;
    }

    editReadPages(newPages) {
        this.pagesRead = Math.min(newPages, this.numberOfPages);
        this.isFinished = this.isBookFinished()
    }

    editCategories(newCategories) {
        this.categories = newCategories;
    }

    isBookFinished() {
        return this.pagesRead === this.numberOfPages
    }

    toggleFavorite() {
        this.isFavorite = !this.isFavorite;
    }
}

export class Library {
    constructor() {
        this.books = []
    }

    addBook(newBook) {
        this.books.push(newBook);
    }

    removeBook(bookToRemove) {
        this.books = this.books.filter(book => book.id !== bookToRemove.id);
    }

    destroyLibrary() {
        this.books = []
    }
}