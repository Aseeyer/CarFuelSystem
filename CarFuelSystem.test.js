const CarFuelSystem = require('./CarFuelSystem');

describe('Car Fuel System', () => {
  let car;

  beforeEach(() => {
    car = new CarFuelSystem(10);
  });

  test('should start the car', () => {
    car.start();
    expect(car.isRunning()).toBe(true);
  });

  test('should stop the car', () => {
    car.start();
    car.stop();
    expect(car.isRunning()).toBe(false);
  });

  test('should refuel the car up to max 50 liters', () => {
    car.refuel(20);
    expect(car.getFuelLevel()).toBe(20);

    car.refuel(40);
    expect(car.getFuelLevel()).toBe(50);
  });

  test('should drive and consume fuel correctly', () => {
    car.refuel(10);
    car.start();
    car.drive(50);
    expect(car.getFuelLevel()).toBe(5);
  });

  test('should not drive if car is not started', () => {
    car.refuel(10);
    car.drive(20);
    expect(car.getFuelLevel()).toBe(10);
  });

  test('should not drive if there is no fuel', () => {
    car.start();
    car.drive(20);
    expect(car.getFuelLevel()).toBe(0);
  });
});
