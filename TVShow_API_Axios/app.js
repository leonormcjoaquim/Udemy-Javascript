const form = document.querySelector("#searchForm");

form.addEventListener("submit", async function (e) {
  e.preventDefault();
  const searchTerm = form.elements.query.value;

  const response = await axios.get("https://api.tvmaze.com/search/shows", {
    params: { q: searchTerm },
  });

  makeImages(response.data);

  form.elements.query.value = "";
});

const makeImages = (shows) => {
  for (let result of shows) {
    if (result.show.image) {
      const newImage = document.createElement("img");
      newImage.src = result.show.image.medium;
      document.body.append(newImage);
    }
  }
};
