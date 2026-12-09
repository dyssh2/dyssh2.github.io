document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("vk_groups");
    if (!container) return;

    const groupId = Number(container.dataset.groupId);
    const showLoadError = () => {
        container.innerHTML = '<p>Не удалось загрузить стену. <a href="https://vk.ru/club161553232">Открыть группу ВКонтакте</a></p>';
    };

    const widgetScript = document.createElement("script");
    widgetScript.src = "https://vk.com/js/api/openapi.js?169";
    widgetScript.async = true;
    widgetScript.onerror = showLoadError;
    widgetScript.onload = () => {
        if (!window.VK?.Widgets?.Group) {
            showLoadError();
            return;
        }

        const wall = container.parentElement;
        let renderedWidth = 0;
        const renderWidget = () => {
            const wallStyle = window.getComputedStyle(wall);
            const horizontalPadding =
                parseFloat(wallStyle.paddingLeft) + parseFloat(wallStyle.paddingRight);
            const width = Math.floor(wall.clientWidth - horizontalPadding);
            if (!width || width === renderedWidth) return;

            renderedWidth = width;
            container.replaceChildren();
            window.VK.Widgets.Group(container.id, {
                mode: 4,
                width,
                height: 700,
                wide: 1
            }, groupId);
        };

        renderWidget();
        if ("ResizeObserver" in window) {
            new ResizeObserver(renderWidget).observe(wall);
        } else {
            window.addEventListener("resize", renderWidget);
        }
    };

    document.head.appendChild(widgetScript);
});
