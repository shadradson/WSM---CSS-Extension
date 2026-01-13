const observeNotePopup = () => {
  const observer = new MutationObserver(() => {
    const rteToolbar = document.querySelector('.rich-text-editor__toolbar'); // Adjust selector
    if (rteToolbar && !document.querySelector('#custom-size-buttons')) {
      addFontSizeButtons(rteToolbar);
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
  });
};


function addFontSizeButtons(toolbar) {
  const container = document.createElement('div');
  container.id = 'custom-size-buttons';
  container.style.display = 'inline-block';
  container.style.marginLeft = '8px';

  const sizes = ['10px', '14px', '18px', '24px', '32px'];
  sizes.forEach(size => {
    const button = document.createElement('button');
    button.textContent = size;
    button.style.margin = '0 2px';
    button.style.fontSize = size;
    button.style.cursor = 'pointer';
    button.title = `Set font size to ${size}`;
    button.addEventListener('click', () => {
      document.execCommand('fontSize', false, 7); // use execCommand to insert a span
      fixFontSizeSpan(size);
    });
    container.appendChild(button);
  });

  toolbar.appendChild(container);
}


function fixFontSizeSpan(size) {
  const editor = document.querySelector('.rich-text-editor__input'); // Adjust selector
  if (!editor) return;

  const fontElements = editor.querySelectorAll('font[size="7"]');
  fontElements.forEach(el => {
    el.removeAttribute('size');
    el.style.fontSize = size;
  });
}
