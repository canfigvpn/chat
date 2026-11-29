/** File picker accessibility. */
export function initFiles(){document.querySelectorAll('input[type="file"]').forEach(i=>i.setAttribute("aria-label",i.getAttribute("aria-label")||"انتخاب فایل"));}
