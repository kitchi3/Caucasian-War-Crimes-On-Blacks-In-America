const search = document.querySelector("#timeline-search");
    const events = [...document.querySelectorAll(".event")];
    const count = document.querySelector("#result-count");
    const empty = document.querySelector("#empty-results");

    function filterTimeline() {
      const query = search.value.trim().toLocaleLowerCase();
      let visible = 0;
      for (const event of events) {
        const matches = !query || `${event.dataset.search} ${event.textContent}`.toLocaleLowerCase().includes(query);
        event.hidden = !matches;
        if (matches) visible++;
      }
      count.textContent = `${visible} of ${events.length} entries`;
      empty.hidden = visible !== 0;
    }
    search.addEventListener("input", filterTimeline);
    filterTimeline();

    const lightbox = document.createElement("dialog");
    lightbox.className = "photo-lightbox";
    lightbox.setAttribute("aria-label", "Full-size photo");
    const closeButton = document.createElement("button");
    closeButton.className = "photo-lightbox__close";
    closeButton.type = "button";
    closeButton.textContent = "Close";
    const fullImage = document.createElement("img");
    fullImage.className = "photo-lightbox__image";
    const caption = document.createElement("p");
    caption.className = "photo-lightbox__caption";
    lightbox.append(closeButton, fullImage, caption);
    document.body.append(lightbox);

    document.querySelectorAll("#uploaded-photos img, .timeline-figure img").forEach((image) => {
      const trigger = document.createElement("button");
      trigger.className = "photo-open";
      trigger.type = "button";
      trigger.setAttribute("aria-label", `View full-size image: ${image.alt}`);
      image.before(trigger);
      trigger.append(image);
      trigger.addEventListener("click", () => {
        fullImage.src = image.currentSrc;
        fullImage.alt = image.alt;
        caption.textContent = image.closest("figure")?.querySelector("figcaption")?.textContent ?? image.alt;
        lightbox.showModal();
        closeButton.focus();
      });
    });

    closeButton.addEventListener("click", () => lightbox.close());
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) lightbox.close();
    });
