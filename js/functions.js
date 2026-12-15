const share = document.querySelector(".share");
const shareToggle = document.querySelector(".share__toggle");
const shareMenu = document.querySelector(".share__menu");

function setShareMenu(open) {
    shareToggle.setAttribute("aria-expanded", String(open));
    shareMenu.classList.toggle("is-open", open);
}

shareToggle.addEventListener("click", () => {
    const open = shareToggle.getAttribute("aria-expanded") !== "true";
    setShareMenu(open);
});

document.addEventListener("click", (event) => {
    if (!share.contains(event.target)) {
        setShareMenu(false);
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        setShareMenu(false);
        shareToggle.focus();
    }
});

const copyButton = document.querySelector("[data-copy-link]");

copyButton.addEventListener("click", async () => {
    const link = "https://vlad-kusb.github.io/anigrum/";

    try {
        await navigator.clipboard.writeText(link);
    } catch (error) {
        const input = document.createElement("textarea");
        input.value = link;
        input.setAttribute("readonly", "");
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.append(input);
        input.select();
        document.execCommand("copy");
        input.remove();
    }

    copyButton.title = "Ссылка скопирована";
    setTimeout(() => {
        copyButton.title = "Скопировать ссылку";
    }, 1800);
});
