document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector(".vision-toggle");
    if (!button) return;

    const enabled = window.localStorage.getItem("vision") === "on";
    document.body.classList.toggle("lowvision", enabled);

    const updateButton = () => {
        const lowVisionEnabled = document.body.classList.contains("lowvision");
        button.textContent = lowVisionEnabled
            ? "Обычная версия"
            : "Версия для слабовидящих";
        button.setAttribute("aria-pressed", String(lowVisionEnabled));
    };

    button.addEventListener("click", () => {
        const enabledNow = document.body.classList.toggle("lowvision");
        window.localStorage.setItem("vision", enabledNow ? "on" : "off");
        updateButton();
    });

    updateButton();
});
