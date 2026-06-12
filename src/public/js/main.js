document.addEventListener('DOMContentLoaded', () => {
  const primaryButtons = document.querySelectorAll('.primary-button');

  primaryButtons.forEach((button) => {
    button.addEventListener('click', () => {
      button.classList.add('primary-button--clicked');
    });
  });

  initWordSearch();
  initTimelineGame();
});

function initWordSearch() {
  const wordSearch = document.querySelector('[data-word-search]');

  if (!wordSearch) {
    return;
  }

  const answerScript = wordSearch.querySelector('[data-word-search-answers]');
  const cells = Array.from(wordSearch.querySelectorAll('.word-search__cell'));
  const form = wordSearch.querySelector('.word-search__actions');
  const hiddenInput = form.querySelector('input[name="foundWords"]');
  const submitButton = form.querySelector('.primary-button');
  const status = wordSearch.querySelector('.word-search__status');
  const answers = new Set(JSON.parse(answerScript.textContent));
  const foundWords = new Set();
  let selectedStart = null;

  const cellsByPosition = new Map(
    cells.map((cell) => [`${cell.dataset.row}:${cell.dataset.col}`, cell])
  );

  function getCell(row, col) {
    return cellsByPosition.get(`${row}:${col}`);
  }

  function clearPreview() {
    cells.forEach((cell) => cell.classList.remove('word-search__cell--selected'));
  }

  function getLine(start, end) {
    const startRow = Number(start.dataset.row);
    const startCol = Number(start.dataset.col);
    const endRow = Number(end.dataset.row);
    const endCol = Number(end.dataset.col);
    const rowDistance = endRow - startRow;
    const colDistance = endCol - startCol;
    const rowStep = Math.sign(rowDistance);
    const colStep = Math.sign(colDistance);
    const length = Math.max(Math.abs(rowDistance), Math.abs(colDistance)) + 1;
    const isStraight =
      rowDistance === 0 ||
      colDistance === 0 ||
      Math.abs(rowDistance) === Math.abs(colDistance);

    if (!isStraight) {
      return [];
    }

    return Array.from({ length }, (_, index) => {
      return getCell(startRow + rowStep * index, startCol + colStep * index);
    }).filter(Boolean);
  }

  function updateProgress() {
    hiddenInput.value = Array.from(foundWords).join(',');
    status.textContent = `${foundWords.size} de ${answers.size} palavras encontradas.`;
    submitButton.disabled = foundWords.size !== answers.size;
  }

  function markWord(word, line) {
    foundWords.add(word);
    line.forEach((cell) => {
      cell.classList.remove('word-search__cell--selected');
      cell.classList.add('word-search__cell--found');
    });

    const clue = wordSearch.querySelector(`[data-clue="${word}"]`);

    if (clue) {
      clue.classList.add('word-search__clue--found');
    }

    updateProgress();
  }

  cells.forEach((cell) => {
    cell.addEventListener('click', () => {
      if (!selectedStart) {
        clearPreview();
        selectedStart = cell;
        cell.classList.add('word-search__cell--selected');
        return;
      }

      const line = getLine(selectedStart, cell);
      const selectedWord = line.map((lineCell) => lineCell.textContent.trim()).join('');
      const reversedWord = selectedWord.split('').reverse().join('');

      if (answers.has(selectedWord) && !foundWords.has(selectedWord)) {
        markWord(selectedWord, line);
      } else if (answers.has(reversedWord) && !foundWords.has(reversedWord)) {
        markWord(reversedWord, line);
      } else {
        clearPreview();
      }

      selectedStart = null;
    });
  });

  updateProgress();
}

function initTimelineGame() {
  const timeline = document.querySelector('[data-timeline-game]');

  if (!timeline) {
    return;
  }

  const track = timeline.querySelector('.timeline-game__track');
  const orderScript = timeline.querySelector('[data-timeline-order]');
  const checkButton = timeline.querySelector('[data-timeline-check]');
  const message = timeline.querySelector('.timeline-game__message');
  const heartsLayer = timeline.querySelector('.timeline-game__hearts');
  const correctOrder = JSON.parse(orderScript.textContent);
  let selectedPhoto = null;
  let draggedPhoto = null;

  function shuffle(items) {
    const shuffled = [...items];

    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
    }

    if (shuffled.every((item, index) => item.dataset.photoId === correctOrder[index])) {
      [shuffled[0], shuffled[1]] = [shuffled[1], shuffled[0]];
    }

    return shuffled;
  }

  function getPhotos() {
    return Array.from(timeline.querySelectorAll('.timeline-game__photo'));
  }

  function swapPhotos(firstPhoto, secondPhoto) {
    const firstSlot = firstPhoto.parentElement;
    const secondSlot = secondPhoto.parentElement;
    const placeholder = document.createElement('span');

    firstSlot.appendChild(placeholder);
    secondSlot.appendChild(firstPhoto);
    firstSlot.appendChild(secondPhoto);
    placeholder.remove();
  }

  function clearSelection() {
    getPhotos().forEach((photo) => photo.classList.remove('timeline-game__photo--selected'));
    selectedPhoto = null;
  }

  function celebrate() {
    timeline.classList.add('timeline-game--success');
    heartsLayer.innerHTML = '';

    Array.from({ length: 24 }, (_, index) => {
      const heart = document.createElement('span');
      heart.textContent = '♥';
      heart.style.left = `${5 + Math.random() * 90}%`;
      heart.style.animationDelay = `${index * 55}ms`;
      heart.style.animationDuration = `${1800 + Math.random() * 900}ms`;
      heartsLayer.appendChild(heart);
      return heart;
    });
  }

  shuffle(getPhotos()).forEach((photo, index) => {
    const slot = track.children[index];
    slot.appendChild(photo);
  });

  getPhotos().forEach((photo) => {
    photo.addEventListener('dragstart', () => {
      draggedPhoto = photo;
      photo.classList.add('timeline-game__photo--dragging');
    });

    photo.addEventListener('dragend', () => {
      photo.classList.remove('timeline-game__photo--dragging');
      draggedPhoto = null;
    });

    photo.addEventListener('dragover', (event) => {
      event.preventDefault();
    });

    photo.addEventListener('drop', (event) => {
      event.preventDefault();

      if (draggedPhoto && draggedPhoto !== photo) {
        swapPhotos(draggedPhoto, photo);
      }
    });

    photo.addEventListener('click', () => {
      if (!selectedPhoto) {
        clearSelection();
        selectedPhoto = photo;
        photo.classList.add('timeline-game__photo--selected');
        return;
      }

      if (selectedPhoto !== photo) {
        swapPhotos(selectedPhoto, photo);
      }

      clearSelection();
    });
  });

  checkButton.addEventListener('click', () => {
    const currentOrder = getPhotos().map((photo) => photo.dataset.photoId);
    const isCorrect = currentOrder.every((photoId, index) => photoId === correctOrder[index]);

    timeline.classList.remove('timeline-game--success');

    if (isCorrect) {
      message.textContent = 'Perfeito! Voce conhece nossa historia tao bem quanto eu.';
      celebrate();
      return;
    }

    message.textContent = 'Quase! Tente novamente.';
  });
}
