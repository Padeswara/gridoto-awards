(function () {
  'use strict';

  const gallery = document.getElementById('gallery');
  const dialog = gallery.querySelector('.gallery-dialog');
  const thumbnails = Array.from(gallery.querySelectorAll('.gallery-thumbnail'));
  const photo = dialog.querySelector('.gallery-dialog__photo');
  const count = dialog.querySelector('.gallery-dialog__count');
  const previous = dialog.querySelector('.gallery-dialog__prev');
  const next = dialog.querySelector('.gallery-dialog__next');
  let currentIndex = 0;
  let pressedBackdrop = false;

  function showPhoto(index) {
    currentIndex = (index + thumbnails.length) % thumbnails.length;
    const image = thumbnails[currentIndex].querySelector('img');
    photo.src = image.currentSrc || image.src;
    photo.alt = image.alt;
    count.textContent = `${currentIndex + 1} / ${thumbnails.length}`;
  }

  function openGallery(index) {
    showPhoto(index);
    dialog.showModal();
  }

  thumbnails.forEach((thumbnail, index) => {
    thumbnail.addEventListener('click', () => openGallery(index));
  });
  previous.addEventListener('click', () => showPhoto(currentIndex - 1));
  next.addEventListener('click', () => showPhoto(currentIndex + 1));

  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showPhoto(currentIndex + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });

  dialog.addEventListener('pointerdown', event => {
    pressedBackdrop = event.target === dialog;
  });
  dialog.addEventListener('click', event => {
    if (pressedBackdrop && event.target === dialog) dialog.close();
    pressedBackdrop = false;
  });
})();
