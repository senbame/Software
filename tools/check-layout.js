// Paste this entire file into the DevTools Console on each page at the target width.
(() => {
  const overflowPages = [];
  const overflowElements = [];

  const pageWidth = {
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    viewport: window.innerWidth
  };

  if (pageWidth.scrollWidth > pageWidth.clientWidth) overflowPages.push(pageWidth);

  for (const element of document.querySelectorAll('body *')) {
    if (element.closest('[aria-hidden="true"]')) continue;
    const style = getComputedStyle(element);
    if (style.position === 'fixed' || style.position === 'absolute') continue;

    const rect = element.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) continue;

    const horizontalOverflow = element.scrollWidth > element.clientWidth + 1;
    const clippedText = element.scrollHeight > element.clientHeight + 1 && ['auto', 'hidden', 'clip'].includes(style.overflowY);

    if (horizontalOverflow || clippedText) {
      overflowElements.push({
        tag: element.tagName.toLowerCase(),
        className: typeof element.className === 'string' ? element.className : '',
        text: (element.textContent || '').trim().slice(0, 80),
        scrollWidth: element.scrollWidth,
        clientWidth: element.clientWidth,
        scrollHeight: element.scrollHeight,
        clientHeight: element.clientHeight
      });
    }
  }

  console.table(overflowPages);
  console.table(overflowElements);
  console.log(JSON.stringify({
    url: location.pathname + location.search,
    pageWidth,
    overflowPageCount: overflowPages.length,
    overflowElementCount: overflowElements.length
  }, null, 2));
})();
