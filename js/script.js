import { createAddBookModal } from './addBookModal.js';
import { createBookCard } from './bookCard.js';
import { Book, Library } from './dataStructures.js';

const btnAddBook = document.getElementById('btn-add-book');
const myLibrary = new Library();
let categories = ['Fantasia', 'História', 'Biografia']

const atualizarPaginas = (id, newPages) => {
    myLibrary.books = myLibrary.books.map(l => {
        if (l.id === id) {
            return {
                ...l,
                pagesRead: newPages,
                isFinished: newPages >= l.numberOfPages
            };
        }
        return l;
    });
    renderizarLivros();
};

function renderizarLivros() {
    const container = document.getElementById('grid-livros');

    // Limpa o que tem lá (evita duplicar)
    container.replaceChildren();

    myLibrary.books.forEach(book => {
        // Aqui usamos a função que criamos antes!
        const card = createBookCard(book, {
            onToggleFavorite: (id) => gerenciarFavorito(id),
            onDelete: (id) => deletarLivro(id),
            onUpdatePages: (id, newPages) => atualizarPaginas(id, newPages),
        });

        container.append(card);
    });
}

const gerenciarFavorito = (id) => {
    console.log(`Livro ${id} foi favoritado!`);
    myLibrary.books = myLibrary.books.map(livro => {
        if (livro.id === id) return { ...livro, isFavorite: !livro.isFavorite };
        return livro;
    });
    renderizarLivros();
};

const deletarLivro = (id) => {
    if(confirm('Are you sure?')){
        console.log(`Livro ${id} removido.`);
        myLibrary.books = myLibrary.books.filter(livro => livro.id !== id);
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
