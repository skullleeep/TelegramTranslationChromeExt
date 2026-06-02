const processed = new WeakSet();

async function translate(text) {

    try {

        const response = await fetch(
            "https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=en&dt=t&q="
            + encodeURIComponent(text)
        );

        const data = await response.json();

        return data[0]
            .map(x => x[0])
            .join("");

    } catch (e) {

        console.error(e);
        return null;
    }
}

async function processMessage(element) {

    if (processed.has(element))
        return;

    processed.add(element);

    const text = element.innerText.trim();

    if (!text)
        return;

    const translated = await translate(text);

    if (!translated)
        return;

    if (translated === text)
        return;

    const translationDiv = document.createElement("div");

    translationDiv.className = "telegram-translation";

    translationDiv.innerText = translated;

    element.appendChild(translationDiv);
}

function scanMessages() {

    document
        .querySelectorAll(".text-content")
        .forEach(processMessage);
}

const observer = new MutationObserver(scanMessages);

observer.observe(document.body, {
    childList: true,
    subtree: true
});

scanMessages();