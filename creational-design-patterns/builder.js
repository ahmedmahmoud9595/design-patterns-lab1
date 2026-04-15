class HTMLBuilder {
  constructor() {
    this.title = "";
    this.image = "";
    this.description = "";
  }

  setTitle(title) {
    this.title = title;
    return this;
  }

  setImage(image) {
    this.image = image;
    return this;
  }

  setDescription(description) {
    this.description = description;
    return this;
  }

  build() {
    return `
      <div class="card">
        <h1>${this.title}</h1>
        <img src="${this.image}" />
        <p>${this.description}</p>
      </div>
    `;
  }
}

const card = new HTMLBuilder()
  .setTitle("My Card")
  .setImage("url.jpg")
  .setDescription("This is a card.")
  .build();

console.log(card);
