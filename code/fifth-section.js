document.addEventListener('DOMContentLoaded', () => {
  const cells = document.querySelectorAll('.cell');
  let draggedCell = null;

  cells.forEach(cell => {
    if (cell.querySelector('img')) {
      cell.setAttribute('draggable', 'true');
    }

    cell.addEventListener('dragstart', (e) => {
      if (!cell.querySelector('img')) {
        e.preventDefault();
        return;
      }
      draggedCell = cell;
      setTimeout(() => cell.classList.add('dragging'), 0);
    });

    cell.addEventListener('dragend', () => {
      cell.classList.remove('dragging');
      cells.forEach(c => c.classList.remove('drag-over'));
      draggedCell = null;
    });

    cell.addEventListener('dragover', (e) => {
      e.preventDefault(); 
    });

    cell.addEventListener('dragenter', (e) => {
      e.preventDefault();
      if (cell !== draggedCell) {
        cell.classList.add('drag-over');
      }
    });

    cell.addEventListener('dragleave', () => {
      cell.classList.remove('drag-over');
    });

    cell.addEventListener('drop', (e) => {
      e.preventDefault();
      cell.classList.remove('drag-over');

      if (draggedCell && draggedCell !== cell) {
        const sourceHTML = draggedCell.innerHTML;
        const targetHTML = cell.innerHTML;

        draggedCell.innerHTML = targetHTML;
        cell.innerHTML = sourceHTML;

        if (cell.querySelector('img')) {
          cell.classList.add('swapped');
          setTimeout(() => cell.classList.remove('swapped'), 500);
        }
        if (draggedCell.querySelector('img')) {
          draggedCell.classList.add('swapped');
          setTimeout(() => draggedCell.classList.remove('swapped'), 500);
        }

        updateDraggable(draggedCell);
        updateDraggable(cell);
      }
    });
  });

  function updateDraggable(el) {
    if (el.querySelector('img')) {
      el.setAttribute('draggable', 'true');
    } else {
      el.removeAttribute('draggable');
    }
  }
});

