// Toggle Content Button
function toggleContent(dotsId, moreTextId, btnId) {
  var dots = document.getElementById(dotsId);
  var moreText = document.getElementById(moreTextId);
  var btnText = document.getElementById(btnId);

  if (dots.style.display === "none") {
    dots.style.display = "inline";
    btnText.innerHTML = "Read More ...";
    moreText.style.display = "none";
  } else {
    dots.style.display = "none";
    btnText.innerHTML = "Read Less";
    moreText.style.display = "inline";
  }
}

// Initialize AOS
AOS.init({
  duration: 800,
  easing: "ease-in-out",
  once: true,
});

// Dynamic modal title based on which button was clicked
const leadModal = document.getElementById("popupModal");
if (leadModal) {
  leadModal.addEventListener("show.bs.modal", function (event) {
    const button = event.relatedTarget;
    const modalTitle = button.getAttribute("data-modal-title");
    const modalTitleElement = leadModal.querySelector(".modal-title");

    if (modalTitle && modalTitleElement) {
      modalTitleElement.textContent = modalTitle;
    }
  });
}

// Gallery lightbox functionality
const galleryItems = document.querySelectorAll(".gallery-item");
galleryItems.forEach((item) => {
  item.addEventListener("click", function () {
    const imgSrc = this.querySelector("img").getAttribute("src");
    const imgAlt = this.querySelector("img").getAttribute("alt");

    // Create modal for lightbox
    const lightboxModal = document.createElement("div");
    lightboxModal.classList.add("modal", "fade");
    lightboxModal.id = "galleryLightbox";
    lightboxModal.setAttribute("tabindex", "-1");
    lightboxModal.setAttribute("aria-hidden", "true");

    lightboxModal.innerHTML = `
                        <div class="modal-dialog modal-dialog-centered modal-lg">
                            <div class="modal-content bg-dark">
                                <div class="modal-header border-0">
                                    <h5 class="modal-title text-white">${imgAlt}</h5>
                                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
                                </div>
                                <div class="modal-body">
                                    <img src="${imgSrc}" class="img-fluid" alt="${imgAlt}">
                                </div>
                            </div>
                        </div>
                    `;

    document.body.appendChild(lightboxModal);

    const modal = new bootstrap.Modal(lightboxModal);
    modal.show();

    lightboxModal.addEventListener("hidden.bs.modal", function () {
      lightboxModal.remove();
    });
  });
});
