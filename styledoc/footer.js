document.addEventListener("DOMContentLoaded", () => {
    const footer = document.querySelector("footer.site-footer");
    const pageTable = document.querySelector("body > table");

    if (
        footer?.parentElement === document.body &&
        pageTable &&
        footer.compareDocumentPosition(pageTable) & Node.DOCUMENT_POSITION_FOLLOWING
    ) {
        document.body.appendChild(footer);
    }
});
