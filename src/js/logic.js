import {galleryItems} from "./app.js"


const refs = {
  gallery: document.querySelector(".js-gallery"),
  lightbox: document.querySelector(".js-lightbox"),
  lightboxImage: document.querySelector(".lightbox__image"),
  buttonClose: document.querySelector('button[data-action="close-lightbox"]'),
  elem: document.querySelector(".gallery__image"),
  lightboxOverlay: document.querySelector(".lightbox__overlay"),
};

const { gallery, lightbox, lightboxImage, buttonClose, elem, lightboxOverlay } = refs;



galleryItems.map(item => {
    gallery.insertAdjacentHTML(
      "beforeend",
      `<li class="gallery__item">
  <a
    class="gallery__link"
    href="${item.original}"
  >
    <img
      class="gallery__image"
      src="${item.preview}"
      data-source="${item.original}"
      alt="Tulips"
    />
  </a>
</li>
`     
);
})


gallery.addEventListener("click", onGalleryClick)

function onGalleryClick(event) {
  event.preventDefault()

  if (event.target.classList.contains("gallery__image")) {
     lightbox.classList.add("is-open");
     lightboxImage.src = event.target.src;
  }
}




buttonClose.addEventListener("click", onCloseButtonClick)

function onCloseButtonClick() {
  lightbox.classList.remove("is-open");
  lightboxImage.src = "";
} 



lightboxOverlay.addEventListener("click", onOverlayClick)

function onOverlayClick() {
  lightbox.classList.remove("is-open");
  lightboxImage.src = "";
}



document.addEventListener("keydown", onEscape)

function onEscape(event) {

  if (event.code === "Escape") {
    lightbox.classList.remove("is-open");
    lightboxImage.src = "";
  }
}