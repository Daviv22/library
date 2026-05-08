import { extractBookData } from "./pdfManager.js";

export function createAddBookModal({ categories, onSubmit }) {
    const modal = document.createElement('dialog');
    modal.classList.add('modal');

    const modalBox = document.createElement('div');
    modalBox.classList.add('modal-body');
    modal.append(modalBox);

    const form = createForm(categories, onSubmit, modal);
    const header = createHeader(modal, form);
    modalBox.append(header, form);

    modal.addEventListener('mousedown', (e) => {
        if (e.target === modal) {
            modal.close();
        }
    });

    return modal;
}

function createHeader(modal) {
    const header = document.createElement('div');
    header.classList.add('modal-top');

    const title = document.createElement('h2');
    title.className = 'text-xl font-bold';
    title.textContent = 'Adicionar Livro';

    const closeBtn = document.createElement('button');
    closeBtn.className = 'p-2 hover:bg-gray-100 rounded-full transition-colors hover:cursor-pointer';
    closeBtn.type = 'button';
    closeBtn.onclick = function() {
        modal.close();
    }

    closeBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" width="24" height="24" 
                            viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" 
                            stroke-linecap="round" stroke-linejoin="round">
                            <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
                          </svg>`;

    header.append(title, closeBtn);

    return header;
}

function createForm (categories, onSubmit, modal) {
    const form = document.createElement('form');
    form.className = 'p-6 space-y-4';
    form.method = 'post';
    form.enctype = 'multipart/form-data';

    form.append(createInputField('Título', 'title', 'input_title', 'text', 'Digite o título do livro', true, 'text-input'));
    form.append(createInputField('Autor', 'author', 'input_author', 'text', 'Digite o nome do autor', true, 'text-input'));
    form.append(createInputField('Livro', 'file', 'input_file', 'file', '', true, 'pdf-input'))
    form.append(createCategoriesSection(categories))
    form.append(createSubmitButton())

    form.addEventListener('submit', async function(e) {
        e.preventDefault();

        const fileInput = document.getElementById('input_file');
        const file = fileInput.files[0];

        if (file) {
            // Extrai os metadados
            const pdfData = await extractBookData(file);

            // Captura os dados no momento do envio de forma Vanilla
            const formData = new FormData(form);
            const selectedCategories = Array.from(form.querySelectorAll('.category-btn.active'))
                .map(btn => btn.dataset.category);

            const rawData = {
                cover_image: pdfData.cover_image,
                title: formData.get('title'),
                author: formData.get('author'),
                file: formData.get('file'),
                categories: selectedCategories,
                numberOfPages: pdfData.total_pages,
            }

            onSubmit(rawData);
            modal.close();
        }
    });
    return form;
}

// Função auxiliar para criar os campos de input de texto/pdf
function createInputField(labelText, inputName, id, inputType, placeholder, isRequired = false, cssClass) {
    const wrapper = document.createElement('div');

    const label = document.createElement('label');
    label.classList.add('label', 'mb-1');
    label.textContent = labelText + (isRequired ? ' *' : '');
    wrapper.append(label);

    const input = document.createElement('input');
    input.type = inputType;
    input.name = inputName;
    input.id = id;
    input.required = isRequired;
    input.placeholder = placeholder;
    input.classList.add(cssClass);
    input.accept = (inputType === 'file' ? 'application/pdf' : 'text/plain');
    wrapper.append(input);

    return wrapper;
}

function createCategoriesSection (availableCategories) {
    const categoriesWrapper = document.createElement('div');

    const categoriesLabel = document.createElement('label');
    categoriesLabel.className = 'block text-sm font-medium text-gray-700 mb-2';
    categoriesLabel.textContent = 'Categorias';
    categoriesWrapper.append(categoriesLabel);

    const categoriesContainer = document.createElement('div');
    categoriesContainer.className = 'flex flex-wrap gap-2';

    availableCategories.forEach(category => {
        const catBtn = document.createElement('button');
        catBtn.type = 'button';
        catBtn.classList.add('category-button', 'category-btn');
        catBtn.textContent = category;
        catBtn.dataset.category = category;

        // Lógica visual de toggle usando classes do Tailwind
        catBtn.addEventListener('click', () => {
            catBtn.classList.toggle('active');
            if (catBtn.classList.contains('active')) {
                catBtn.classList.remove('bg-gray-200', 'text-gray-700', 'hover:bg-gray-300');
                catBtn.classList.add('bg-blue-600', 'text-white');
            } else {
                catBtn.classList.remove('bg-blue-600', 'text-white');
                catBtn.classList.add('bg-gray-200', 'text-gray-700', 'hover:bg-gray-300');
            }
        });

        categoriesContainer.append(catBtn);
    });

    categoriesWrapper.append(categoriesContainer);

    return categoriesWrapper;
}

function createSubmitButton() {
    const submitBtn = document.createElement('button');
    submitBtn.type = 'submit';
    submitBtn.className = 'w-full px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors';
    submitBtn.textContent = 'Adicionar';

    return submitBtn;
}
