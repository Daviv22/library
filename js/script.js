import { createAddBookModal } from './addBookModal.js';
import { createBookCard } from './bookCard.js';
import { Book, Library } from './dataStructures.js';

const btnAddBook = document.getElementById('btn-add-book');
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
