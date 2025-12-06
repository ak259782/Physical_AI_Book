// This is a placeholder for a hands-on activity for Lesson 1.1.
// In a real scenario, this file would contain code that demonstrates a key concept of Physical AI.

// For example, we could simulate a simple robot that moves based on sensor input.

class SimpleRobot {
  constructor() {
    this.position = { x: 0, y: 0 };
    this.sensorData = { obstacle: false };
  }

  // Simulate reading from a sensor
  readSensor() {
    // In a real robot, this would get data from a physical sensor.
    // Here, we'll just simulate an obstacle appearing randomly.
    this.sensorData.obstacle = Math.random() < 0.2;
    console.log(`Sensor reading: Obstacle detected = ${this.sensorData.obstacle}`);
  }

  // Simulate moving the robot
  move() {
    if (this.sensorData.obstacle) {
      console.log("Obstacle detected! Changing direction.");
      // Simple avoidance maneuver
      this.position.y += 1;
    } else {
      console.log("Path clear. Moving forward.");
      this.position.x += 1;
    }
    console.log(`New position: (${this.position.x}, ${this.position.y})`);
  }

  run() {
    setInterval(() => {
      this.readSensor();
      this.move();
      console.log("---");
    }, 1000);
  }
}

const robot = new SimpleRobot();
robot.run();
