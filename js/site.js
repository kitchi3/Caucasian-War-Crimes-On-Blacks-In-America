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
