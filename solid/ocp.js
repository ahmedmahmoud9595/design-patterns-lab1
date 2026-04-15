class Shape {
  draw() {
    throw new Error("Method 'draw()' must be implemented");
  }
}

class Circle extends Shape {
  draw() {
    console.log("Drawing Circle");
  }
}

class Square extends Shape {
  draw() {
    console.log("Drawing Square");
  }
}

class ShapeDrawer {
  draw(shape) {
    shape.draw();
  }
}

const drawer = new ShapeDrawer();
drawer.draw(new Circle());
drawer.draw(new Square());
