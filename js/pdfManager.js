export async function extractBookData(file) {
    if (!file || file.type !== "application/pdf") {
        console.error("Arquivo inválido.");
        return null;
    }

    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

    // 1. Extrair número total de páginas
    const numPages = pdf.numPages;

    // 2. Extrair a capa (Página 1)
    const page = await pdf.getPage(1);
    const viewport = page.getViewport({ scale: 1.0 });
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');

    canvas.height = viewport.height;
    canvas.width = viewport.width;

    await page.render({ canvasContext: context, viewport: viewport }).promise;

    // Converte o canvas para uma string Base64 (imagem)
    const coverBase64 = canvas.toDataURL('image/jpeg', 0.8);

    return {
        total_pages: numPages,
        cover_image: coverBase64
    };
}

export function openPdf(book) {
    const fileURL = URL.createObjectURL(book.file);
    window.open(fileURL, '_blank');
    setTimeout(() => URL.revokeObjectURL(fileURL), 10000);
}