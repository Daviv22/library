import { openPdf } from './pdfManager.js';

export function createBookCard(book, { onToggleFavorite, onDelete, onUpdatePages }) {
    const card = document.createElement('div');
    card.classList.add('bg-white', 'rounded-lg', 'shadow-md', 'hover:shadow-xl', 'transition-shadow', 'duration-300', 'overflow-hidden');

    // Cálculo do progresso
    const progress = Math.min(100, Math.round((book.pagesRead / book.numberOfPages) * 100)) || 0;

    // Montagem das partes
    const header = createCardHeader(book, onToggleFavorite, onDelete);
    const content = createCardContent(book, progress, onUpdatePages);

    card.append(header, content);

    return card;
}

/**
 * Parte de cima: Imagem, Botões de Ação e Badge de Concluído
 */
function createCardHeader(book, onToggleFavorite, onDelete) {
    const container = document.createElement('div');
    container.classList.add('relative');

    // Imagem da Capa
    const img = document.createElement('img');
    img.src = book.cover_image;
    img.alt = book.title;
    img.classList.add('w-full', 'h-64', 'object-cover');

    // Container de botões (Favorito e Deletar)
    const actionsArea = document.createElement('div');
    actionsArea.classList.add('absolute', 'top-2', 'right-2', 'flex', 'gap-2');

    // Botão Favoritar
    const fillAttribute = book.isFavorite ? 'red' : 'none';
    const strokeAttribute = book.isFavorite ? 'red' : 'currentColor';

    const favIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" 
                                fill="${fillAttribute}" stroke="${strokeAttribute}" stroke-width="2" stroke-linecap="round" 
                                stroke-linejoin="round">
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z">
                                </path>
                            </svg>`;

    const favBtn = createIconButton(favIcon, () => onToggleFavorite(book.id));
    if (book.isFavorite) favBtn.classList.add('text-red-500');

    // Botão Deletar
    const trashIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" 
                                fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" 
                                stroke-linejoin="round">
                                <polyline points="3 6 5 6 21 6"></polyline>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                                <line x1="10" y1="11" x2="10" y2="17"></line>
                                <line x1="14" y1="11" x2="14" y2="17"></line>
                           </svg>`;
    const delBtn = createIconButton(trashIcon, () => onDelete(book.id));

    actionsArea.append(favBtn, delBtn);
    container.append(img, actionsArea);

    // Badge de Concluído (condicional)
    const badge = document.createElement('div');
    const bookCheckIcon = document.createElement('span');
    bookCheckIcon.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" 
                                    fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" 
                                    stroke-linejoin="round" class="w-3 h-3">
                                    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/><path d="m9 9.5 2 2 4-4"/>
                               </svg>`;

    badge.classList.add('absolute', 'top-2', 'left-2', 'bg-green-500', 'text-white', 'px-3', 'py-1', 'rounded-full', 'text-sm', 'font-medium', 'flex', 'items-center', 'gap-1');
    badge.append(bookCheckIcon)
    badge.insertAdjacentText('beforeend', 'Concluído')
    if (book.isFinished) {
        container.append(badge);
    }

    return container;
}

/**
 * Parte de baixo: Textos, Barra de Progresso e Categorias
 */
function createCardContent(book, progress, onUpdatePages) {
    const container = document.createElement('div');
    container.classList.add('p-4');

    // Título e Autor
    const title = document.createElement('h3');
    title.classList.add('font-bold', 'text-lg', 'mb-1', 'line-clamp-2', 'hover:cursor-pointer');
    title.textContent = book.title;
    title.addEventListener('click', () => openPdf(book));

    const author = document.createElement('p');
    author.classList.add('text-gray-600', 'text-sm', 'mb-3');
    author.textContent = book.author;

    // Contador de páginas
    const pagesInfo = document.createElement('div');
    pagesInfo.classList.add('flex', 'items-center', 'gap-2', 'mb-3');

    const bookOpenIcon = document.createElement('span');
    bookOpenIcon.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" class="w-4 h-4"
                                   stroke-width="1.5" stroke="currentColor" aria-hidden="true" data-slot="icon" height="24" width="24">
                                   <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"/>
                              </svg>`;
    bookOpenIcon.classList.add('text-color-500', 'flex', 'items-center', 'justify-center');

    const pagesCounter = document.createElement('input');
    pagesCounter.classList.add('w-12', 'text-sm', 'text-gray-600', 'border-2', 'px-2', 'rounded-full')
    pagesCounter.name = 'pagesCounter';
    pagesCounter.value = book.pagesRead;

    // Função auxiliar para disparar a atualização
    const handleUpdate = () => {
        const newValue = parseInt(pagesCounter.value) || 0;

        // Só atualiza se o valor for diferente do atual e válido
        if (newValue !== book.pagesRead && typeof newValue === 'number') {
            onUpdatePages(newValue);
        }
    };

    // Evento 1: Ao apertar Enter
    pagesCounter.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            pagesCounter.blur(); // Tira o foco do input, o que disparará o salvamento
        }
    });

    // Evento 2: Ao sair do foco (blur)
    pagesCounter.addEventListener('blur', handleUpdate);
    const totalPages = document.createElement('p')
    totalPages.textContent = `/ ${book.numberOfPages} páginas`;
    totalPages.classList.add('text-sm', 'text-gray-600');

    pagesInfo.append(bookOpenIcon, pagesCounter, totalPages);

    // Seção de Progresso
    const progressSection = createProgressSection(progress);

    // Categorias
    const categoriesList = document.createElement('div');
    categoriesList.classList.add('flex', 'flex-wrap', 'gap-2');

    book.categories.forEach(cat => {
        const badge = document.createElement('span');
        badge.classList.add('bg-blue-100', 'text-blue-800', 'text-xs', 'px-2', 'py-1', 'rounded-full');
        badge.textContent = cat;
        categoriesList.append(badge);
    });

    container.append(title, author, pagesInfo, progressSection, categoriesList);
    return container;
}

/**
 * Helper: Barra de progresso visual
 */
function createProgressSection(progress) {
    const wrapper = document.createElement('div');
    wrapper.classList.add('mb-3');

    const labelRow = document.createElement('div');
    labelRow.classList.add('flex', 'justify-between', 'text-xs', 'text-gray-600', 'mb-1');

    const labelText = document.createElement('span');
    labelText.textContent = 'Progresso';
    const percentText = document.createElement('span');
    percentText.textContent = `${progress}%`;

    labelRow.append(labelText, percentText);

    const barBg = document.createElement('div');
    barBg.classList.add('w-full', 'bg-gray-200', 'rounded-full', 'h-2');

    const barFill = document.createElement('div');
    barFill.classList.add('bg-blue-600', 'h-2', 'rounded-full', 'transition-all', 'duration-300');
    barFill.style.width = `${progress}%`;

    barBg.append(barFill);
    wrapper.append(labelRow, barBg);

    return wrapper;
}

/**
 * Helper: Botões redondos com ícone
 */
function createIconButton(iconText, onClick) {
    const btn = document.createElement('button');
    btn.classList.add('bg-white/90', 'backdrop-blur-sm', 'p-2', 'rounded-full', 'hover:bg-white', 'transition-colors');
    btn.innerHTML = iconText;
    btn.addEventListener('click', (e) => {
        e.stopPropagation(); // Evita que o clique no botão ative cliques no card
        onClick();
    });
    return btn;
}