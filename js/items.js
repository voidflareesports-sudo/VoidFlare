/* Ikony przedmiotów: assets/items/<nazwa>.webp. Gdy pliku brak, pokazuje się sama nazwa tekstem. */
const itKey = n => String(n).trim().toLowerCase().replace(/['’]/g, "").replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "").replace(/-+/g, "-").replace(/^-|-$/g, "");
const it = n => {
    const k = itKey(n);
    return `<img class="itm" src="assets/items/${k}.png" alt="${esc(n)}" title="${esc(n)}" width="28" height="28" onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='assets/items/${k}.webp';}else{this.replaceWith(document.createTextNode(this.alt+' '));}">`;
};