const container = document.querySelector('.first-section_content');
const items = document.querySelectorAll('.first-section_content-block');

items.forEach(item => {
  item.addEventListener('dragstart', () => {
    setTimeout(() => item.classList.add('dragging'), 0);
  });

  item.addEventListener('dragend', () => {
    item.classList.remove('dragging');
    items.forEach(i => {
      i.style.transform = '';
      i.style.transition = '';
    });
  });
});

container.addEventListener('dragover', (e) => {
  e.preventDefault(); 
  
  const draggingItem = document.querySelector('.dragging');
  if (!draggingItem) return;

  const nextElement = getDragAfterElement(container, e.clientX);

  if (draggingItem.nextElementSibling === nextElement) {
    return;
  }



  const siblings = [...container.querySelectorAll('.first-section_content-block:not(.dragging)')];
  const firstPositions = siblings.map(sibling => sibling.getBoundingClientRect());

  if (nextElement == null) {
    container.appendChild(draggingItem);
  } else {
    container.insertBefore(draggingItem, nextElement);
  }

  siblings.forEach((sibling, index) => {
    const firstBox = firstPositions[index];
    const lastBox = sibling.getBoundingClientRect(); 

    const deltaX = firstBox.left - lastBox.left;
    const deltaY = firstBox.top - lastBox.top; 

    if (deltaX !== 0 || deltaY !== 0) {
      sibling.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
      sibling.style.transition = 'none';

      requestAnimationFrame(() => {
        sibling.style.transform = '';
        sibling.style.transition = 'transform 0.3s cubic-bezier(0.25, 1, 0.5, 1)';
      });
    }
  });
});

function getDragAfterElement(container, x) {
  const draggableElements = [...container.querySelectorAll('.first-section_content-block:not(.dragging)')];

  return draggableElements.reduce((closest, child) => {
    const box = child.getBoundingClientRect();
    const offset = x - box.left - box.width / 2;

    if (offset < 0 && offset > closest.offset) {
      return { offset: offset, element: child };
    } else {
      return closest;
    }
  }, { offset: Number.NEGATIVE_INFINITY }).element;
}
