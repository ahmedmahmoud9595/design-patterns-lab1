class EngineVehicle {
  startEngine() {
    console.log("Engine started");
  }
}

class NonEngineVehicle {
  move() {
    console.log("Moving manually");
  }
}

class Car extends EngineVehicle {}

class Bicycle extends NonEngineVehicle {}

const car = new Car();
car.startEngine();

const bike = new Bicycle();
bike.move();
