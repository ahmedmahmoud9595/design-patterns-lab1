interface Shape {
  draw(): void;
}

class Circle implements Shape {
  draw(): void {
    console.log("Drawing Circle");
  }
}

class Square implements Shape {
  draw(): void {
    console.log("Drawing Square");
  }
}

class ShapeDrawer {
  draw(shape: Shape): void {
    shape.draw();
  }
}

const drawer = new ShapeDrawer();
drawer.draw(new Circle());
drawer.draw(new Square());