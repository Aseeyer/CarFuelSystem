class CarFuelSystem {
constructor(fuelEfficiency) {
    this.fuelEfficiency = fuelEfficiency;
    this.fuelLevel = 0;
    this.maxFuel = 50;
    this.running = false;
  }

  start() {
    this.running = true;
  }

  stop() {
    this.running = false;
  }

  isRunning() {
    return this.running;
  }

  refuel(amount) {
    this.fuelLevel = Math.min(this.fuelLevel + amount, this.maxFuel);
  }

  drive(distance) {
    if (!this.running || this.fuelLevel <= 0) return;
    const fuelNeeded = distance / this.fuelEfficiency;
    if (fuelNeeded <= this.fuelLevel) {
      this.fuelLevel -= fuelNeeded;
    } else {
      this.fuelLevel = 0;
    }
  }

  getFuelLevel() {
    return this.fuelLevel;
  }
}

module.exports = CarFuelSystem;
