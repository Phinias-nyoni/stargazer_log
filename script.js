async function loadStarredRepositories() {
  const list = document.querySelector("#starred");
  const status = document.querySelector("#status");

  try {
    const response = await fetch("events.json");
    if (!response.ok) {
      throw new Error(`Could not load events.json (${response.status})`);
    }

    const events = await response.json();
    const items = events.map((event) => {
      const item = document.createElement("li");
      item.textContent = `${event.name} — starred ${event.starred}`;
      return item;
    });

    list.replaceChildren(...items);
    status.textContent = "";
  } catch (error) {
    console.error("Unable to load starred repositories.", error);
    status.textContent = "Starred repositories could not be loaded.";
  }
}

loadStarredRepositories();
