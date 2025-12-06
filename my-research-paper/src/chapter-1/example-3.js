// This is a placeholder for a hands-on activity for Lesson 1.3.
// This could be a simulation of a smart home device.

class SmartThermostat {
  constructor() {
    this.temperature = 70;
    this.presenceDetected = false;
  }

  // Simulate presence detection
  detectPresence() {
    this.presenceDetected = Math.random() < 0.5;
    console.log(`Presence detected: ${this.presenceDetected}`);
  }

  // Adjust temperature based on presence
  adjustTemperature() {
    if (this.presenceDetected) {
      this.temperature = 72;
      console.log("Presence detected. Adjusting temperature to 72°F.");
    } else {
      this.temperature = 68;
      console.log("No presence detected. Saving energy by adjusting temperature to 68°F.");
    }
    console.log(`Current temperature: ${this.temperature}°F`);
  }

  run() {
    setInterval(() => {
      this.detectPresence();
      this.adjustTemperature();
      console.log("---");
    }, 5000);
  }
}

const thermostat = new SmartThermostat();
thermostat.run();
