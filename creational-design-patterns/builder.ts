class HTMLBuilder {
  private title: string = "";
  private image: string = "";
  private description: string = "";

  setTitle(title: string): this {
    this.title = title;
    return this;
  }

  setImage(image: string): this {
    this.image = image;
    return this;
  }

  setDescription(description: string): this {
    this.description = description;
    return this;
  }

  build(): string {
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