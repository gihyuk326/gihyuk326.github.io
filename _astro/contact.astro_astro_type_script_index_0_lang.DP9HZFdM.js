import"./reveal.CVEOa9Ss.js";var e=document.querySelector(`[data-quote-form]`);e?.addEventListener(`submit`,t=>{t.preventDefault();let n=[...e.querySelectorAll(`[data-label]`)].filter(e=>e.value.trim()).map(e=>e.tagName===`TEXTAREA`?`
${e.dataset.label}:
${e.value.trim()}`:`${e.dataset.label}: ${e.value.trim()}`),r=e.elements.namedItem(`company`).value.trim(),i=`${e.dataset.subject} - ${r}`;location.href=`mailto:${e.dataset.to}?subject=${encodeURIComponent(i)}&body=${encodeURIComponent(n.join(`
`))}`});