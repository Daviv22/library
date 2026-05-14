export function createCategoryModal({ categories, onAddCategory, onRemoveCategory, onClose }) {
    const modal = document.createElement('dialog');
    modal.className = 'modal';
    const modalBody = document.createElement('div');
    modalBody.className = 'modal-body';

    modal.append(modalBody);

    const header = createHeader('Gerenciar Categorias', () => {
        modal.close();
        onClose();
    });

    const content = document.createElement('div');
    content.classList.add('p-6');

    const form = createAddCategoryForm((newCat) => {
        if (newCat.trim() && !categories.includes(newCat.trim())) {
            onAddCategory(newCat.trim());
        }
    });

    const categoriesContainer = document.createElement('div');

    // Título da Lista
    const listTitle = document.createElement('h3');
    listTitle.classList.add('text-sm', 'font-medium', 'text-gray-700', 'mb-3');
    listTitle.textContent = `Categorias Existentes (${categories.length})`;

    // Container da Lista
    const listContainer = document.createElement('div');
    listContainer.classList.add('space-y-2', 'max-h-64', 'overflow-y-auto');

    modalBody.append(header, content);

    if (categories.length === 0) {
        const emptyMsg = document.createElement('p');
        emptyMsg.classList.add('text-gray-500', 'text-sm', 'text-center', 'py-4');
        emptyMsg.textContent = 'Nenhuma categoria cadastrada';
        listContainer.append(emptyMsg);
    } else {
        categories.forEach(cat => {
            listContainer.append(createCategoryItem(cat, onRemoveCategory));
        });
    }

    categoriesContainer.append(listTitle, listContainer);

    content.append(form, categoriesContainer);

    modal.addEventListener('mousedown', (e) => {
        if (e.target === modal) {
            modal.close();
            onClose();
        }
    });

    return modal;
}

function createHeader(titleText, onClose) {
    const header = document.createElement('div');
    header.className = 'modal-top';

    const title = document.createElement('h2');
    title.classList.add('text-xl', 'font-bold');
    title.textContent = titleText;

    const closeBtn = document.createElement('button');
    closeBtn.classList.add('p-2', 'hover:bg-gray-100', 'rounded-full', 'transition-colors');
    closeBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" width="24" height="24" 
                            viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" 
                            stroke-linecap="round" stroke-linejoin="round">
                            <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
                          </svg>`;
    closeBtn.onclick = onClose;

    header.append(title, closeBtn);
    return header;
}

function createCategoryItem(name, onRemove) {
    const item = document.createElement('div');
    item.className = 'flex items-center justify-between bg-gray-50 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors';

    const span = document.createElement('span');
    span.classList.add('font-medium');
    span.textContent = name;

    const delBtn = document.createElement('button');
    delBtn.className = 'text-red-600 hover:text-red-700 p-1 hover:bg-red-50 rounded transition-colors';
    delBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" 
                                fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" 
                                stroke-linejoin="round" class="w-4 h-4">
                                <polyline points="3 6 5 6 21 6"></polyline>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                                <line x1="10" y1="11" x2="10" y2="17"></line>
                                <line x1="14" y1="11" x2="14" y2="17"></line>
                        </svg>`;
    delBtn.onclick = () => onRemove(name);

    item.append(span, delBtn);
    return item;
}

function createAddCategoryForm(onSubmit) {
    const form = document.createElement('form');
    form.classList.add('mb-6');

    const label = document.createElement('label');
    label.classList.add('block', 'text-sm', 'font-medium', 'text-gray-700', 'mb-2');
    label.textContent = 'Nova Categoria';

    const row = document.createElement('div');
    row.classList.add('flex', 'gap-2');

    const input = document.createElement('input');
    input.type = 'text';
    input.placeholder = 'Digite o nome da categoria';
    input.classList.add('flex-1', 'px-3', 'py-2', 'border', 'border-gray-300', 'rounded-lg', 'focus:ring-2', 'focus:ring-blue-500', 'focus:border-transparent');

    const addBtn = document.createElement('button');
    addBtn.type = 'submit';
    addBtn.classList.add('bg-blue-600', 'text-white', 'px-4', 'py-2', 'rounded-lg', 'font-medium', 'hover:bg-blue-700', 'transition-colors');
    addBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" 
                             fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" 
                             stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/>
                        </svg>`;

    row.append(input, addBtn);
    form.append(label, row);

    form.onsubmit = (e) => {
        e.preventDefault();
        onSubmit(input.value);
        input.value = ''; // Limpa o campo
    };

    return form;
}
