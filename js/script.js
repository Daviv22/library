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

function createAddBookModal() {

    const modal = document.createElement('div');
    modal.classList.add('modal');
    const modalBody = document.createElement('div');
    modalBody.classList.add('modal-body');

    modal.append(modalBody);

    const modalTop = document.createElement('div');
    modalTop.classList.add('modal-top');

    const title = document.createElement('h2');
    title.classList.add('text-xl', 'font-bold');
    title.textContent = 'Adicionar Livro';

    const closeBtn = document.createElement('button');
    closeBtn.classList.add('p-2', 'hover:bg-gray-100', 'rounded-full', 'transition-colors', 'hover:cursor-pointer');
    const icon = `<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`
    closeBtn.innerHTML = icon;

    closeBtn.onclick = function() {
        modal.remove();
    }

    modalTop.append(title, closeBtn);
    modalBody.append(modalTop);

    const modalForm = document.createElement('form');
    modalForm.classList.add('p-6', 'space-y-4');

    const titleInputDiv = document.createElement('div');

    const titleLabel = document.createElement('label');
    titleLabel.classList.add('label', 'mb-1');
    titleLabel.textContent = 'Título *';

    const titleInput = document.createElement('input');
    titleInput.classList.add('title-input');
    titleInput.type = 'text';
    titleInput.required = true;
    titleInput.placeholder = "Digite o título do livro";

    titleInputDiv.append(titleLabel, titleInput)
    modalForm.append(titleInputDiv);
    modalBody.append(modalForm);

    body.append(modal)
}