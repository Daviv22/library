import { createAddBookModal } from './addBookModal.js';
import { createBookCard } from './bookCard.js';
import { Book, Library } from './dataStructures.js';
import {createCategoryModal} from "./addCategoryModal.js";

const btnAddBook = document.getElementById('btn-add-book');
const btnAddCategory = document.getElementById('btn-add-category');
const myLibrary = new Library();
let categories = ['Fantasia', 'História', 'Biografia']

function renderizarLivros() {
    const container = document.getElementById('grid-livros');

    // Limpa o que tem lá (evita duplicar)
    container.replaceChildren();

    myLibrary.books.forEach(book => {

        const card = createBookCard(book, {
            onToggleFavorite: () => gerenciarFavorito(book),
            onDelete: () => deletarLivro(book),
            onUpdatePages: (newPages) => {
                book.editReadPages(newPages);
                renderizarLivros();
            },
        });

        container.append(card);
    });
}

const gerenciarFavorito = (book) => {
    console.log(`Livro ${book.title} foi favoritado!`);
    book.toggleFavorite();
    renderizarLivros();
};

const deletarLivro = (book) => {
    if(confirm('Are you sure?')){
        console.log(`Livro ${book.title} removido.`);
        myLibrary.removeBook(book);
        renderizarLivros();
    }
}

btnAddBook.addEventListener('click', () => {
    const modal = createAddBookModal({
        categories: categories,
        onSubmit: (data) => {
            const newBook = new Book(data);
            myLibrary.addBook(newBook);
            renderizarLivros();
        }
    });

    document.body.append(modal);
    modal.showModal();

    modal.addEventListener('close', () => {
        modal.remove();
    });
})

function abrirModalCategorias() {
    const modal = createCategoryModal({
        categories: categories,
        onAddCategory: (newCat) => {
            categories.push(newCat);
            modal.remove();
            abrirModalCategorias();
        },
        onRemoveCategory: (catName) => {
            if(confirm(`Remover categoria "${catName}"?`)) {
                categories = categories.filter(c => c !== catName);

                modal.remove();
                abrirModalCategorias();
            }
        }
    });

    document.body.append(modal);
    modal.showModal();
}

btnAddCategory.addEventListener('click', () => {
    abrirModalCategorias();
})
