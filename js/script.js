import { createAddBookModal } from './addBookModal.js';
import { createBookCard } from './bookCard.js';

const btnAddBook = document.getElementById('btn-add-book');
const dadosSalvos = localStorage.getItem('minhaBiblioteca');
let myLibrary = dadosSalvos ? JSON.parse(dadosSalvos) : [];
renderizarLivros();
let categories = ['Fantasia', 'História', 'Biografia']

class Book {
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
}

function salvarNoLocalStorage() {
    localStorage.setItem('minhaBiblioteca', JSON.stringify(myLibrary));
}

const atualizarPaginas = (id, newPages) => {
    myLibrary = myLibrary.map(l => {
        if (l.id === id) {
            return {
                ...l,
                pagesRead: newPages,
                isFinished: newPages >= l.numberOfPages
            };
        }
        return l;
    });
    salvarNoLocalStorage();
    renderizarLivros();
};

function renderizarLivros() {
    const container = document.getElementById('grid-livros');

    // Limpa o que tem lá (evita duplicar)
    container.replaceChildren();

    myLibrary.forEach(book => {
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
    myLibrary = myLibrary.map(livro => {
        if (livro.id === id) return { ...livro, isFavorite: !livro.isFavorite };
        return livro;
    });
    salvarNoLocalStorage();
    renderizarLivros();
};

const deletarLivro = (id) => {
    if(confirm('Are you sure?')){
        console.log(`Livro ${id} removido.`);
        myLibrary = myLibrary.filter(livro => livro.id !== id);
        salvarNoLocalStorage();
        renderizarLivros();
    }
}

btnAddBook.addEventListener('click', () => {
    const modal = createAddBookModal({
        categories: categories,
        onSubmit: (data) => {
            const newBook = new Book(data);
            myLibrary.push(newBook);
            renderizarLivros();
        }
    });

    document.body.append(modal);
    modal.showModal();

    modal.addEventListener('close', () => {
        modal.remove();
    });
})
