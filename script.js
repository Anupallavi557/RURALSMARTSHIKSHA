// SMARTSHIKSHA EXPERIMENT DATABASE

const experiments = [

{
    id: 1,
    name: "LED Blinking",
    category: "Electronics",
    level: "Beginner",
    icon: "💡",
    description: "Control an LED using Arduino.",

    objective: "To understand digital output and basic Arduino programming.",

    components: [
        "Arduino Uno",
        "LED",
        "220 ohm resistor",
        "Breadboard",
        "Jumper wires"
    ],

    theory: "An LED is a semiconductor device that produces light when current flows through it in the correct direction. Arduino can control an LED using digital output pins.",

    procedure: [
        "Connect the LED anode to Arduino pin 13 through a suitable resistor.",
        "Connect the LED cathode to GND.",
        "Connect Arduino to the computer.",
        "Upload the program.",
        "Observe the LED blinking."
    ],

    code: `int led = 13;

void setup() {
    pinMode(led, OUTPUT);
}

void loop() {
    digitalWrite(led, HIGH);
    delay(1000);

    digitalWrite(led, LOW);
    delay(1000);
}`,

    output: "The LED switches ON for one second and OFF for one second repeatedly.",

    applications: [
        "Indicator systems",
        "Electronic displays",
        "Basic embedded systems"
    ],

    safety: "Use a current-limiting resistor and low-voltage USB power."
},

{
    id: 2,
    name: "Traffic Light System",
    category: "Electronics",
    level: "Beginner",
    icon: "🚦",
    description: "Understand traffic signal sequencing.",

    objective: "To control multiple LEDs using Arduino digital output pins.",

    components: [
        "Arduino Uno",
        "Red LED",
        "Yellow LED",
        "Green LED",
        "Three resistors",
        "Breadboard",
        "Jumper wires"
    ],

    theory: "A traffic light system controls vehicle movement using different signal lights. Arduino can reproduce this sequence by controlling LEDs.",

    procedure: [
        "Connect red, yellow and green LEDs to pins 8, 9 and 10 through resistors.",
        "Connect the LED cathodes to GND.",
        "Upload the program.",
        "Observe the signal sequence."
    ],

    code: `int red = 8;
int yellow = 9;
int green = 10;

void setup() {
    pinMode(red, OUTPUT);
    pinMode(yellow, OUTPUT);
    pinMode(green, OUTPUT);
}

void loop() {

    digitalWrite(red, HIGH);
    delay(3000);
    digitalWrite(red, LOW);

    digitalWrite(green, HIGH);
    delay(3000);
    digitalWrite(green, LOW);

    digitalWrite(yellow, HIGH);
    delay(1000);
    digitalWrite(yellow, LOW);
}`,

    output: "The red, green and yellow LEDs glow in sequence.",

    applications: [
        "Traffic signal demonstrations",
        "Embedded system learning",
        "Automation projects"
    ],

    safety: "Use resistors with all LEDs. This is a low-voltage educational model, not a real traffic controller."
},

{
    id: 3,
    name: "Temperature Monitoring",
    category: "IoT",
    level: "Beginner",
    icon: "🌡️",
    description: "Measure temperature using a DHT22 sensor.",

    objective: "To measure temperature and humidity using a digital sensor.",

    components: [
        "Arduino Uno",
        "DHT22 sensor",
        "Jumper wires",
        "USB cable"
    ],

    theory: "DHT22 is a digital sensor used to measure temperature and relative humidity. It sends the measured information to a microcontroller.",

    procedure: [
        "Connect VCC to 5V.",
        "Connect GND to GND.",
        "Connect DATA to Arduino digital pin 2.",
        "Install the DHT sensor library.",
        "Upload the program and open Serial Monitor."
    ],

    code: `#include <DHT.h>

#define DHTPIN 2
#define DHTTYPE DHT22

DHT dht(DHTPIN, DHTTYPE);

void setup() {
    Serial.begin(9600);
    dht.begin();
}

void loop() {

    float temperature = dht.readTemperature();
    float humidity = dht.readHumidity();

    if (isnan(temperature) || isnan(humidity)) {
        Serial.println("Sensor reading failed");
        delay(2000);
        return;
    }

    Serial.print("Temperature: ");
    Serial.print(temperature);

    Serial.print(" C  Humidity: ");
    Serial.println(humidity);

    delay(2000);
}`,

    output: "Temperature in Celsius and humidity percentage are displayed on Serial Monitor.",

    applications: [
        "Weather monitoring",
        "Greenhouse monitoring",
        "Environmental monitoring"
    ],

    safety: "Check the sensor pin configuration and voltage requirements before connecting."
},

{
    id: 4,
    name: "Distance Measurement",
    category: "Robotics",
    level: "Beginner",
    icon: "📏",
    description: "Measure distance using an ultrasonic sensor.",

    objective: "To measure the distance of an object using ultrasonic waves.",

    components: [
        "Arduino Uno",
        "HC-SR04 ultrasonic sensor",
        "Jumper wires"
    ],

    theory: "The ultrasonic sensor sends sound waves and measures the time taken for the reflected waves to return. Distance is calculated using the time of flight.",

    procedure: [
        "Connect VCC to 5V.",
        "Connect GND to GND.",
        "Connect TRIG to pin 9.",
        "Connect ECHO to pin 10.",
        "Upload the program.",
        "Observe distance readings in Serial Monitor."
    ],

    code: `int trig = 9;
int echo = 10;

void setup() {

    Serial.begin(9600);

    pinMode(trig, OUTPUT);
    pinMode(echo, INPUT);
}

void loop() {

    digitalWrite(trig, LOW);
    delayMicroseconds(2);

    digitalWrite(trig, HIGH);
    delayMicroseconds(10);

    digitalWrite(trig, LOW);

    long duration = pulseIn(echo, HIGH);

    float distance = duration * 0.0343 / 2;

    Serial.print("Distance: ");
    Serial.print(distance);
    Serial.println(" cm");

    delay(500);
}`,

    output: "The measured distance is displayed in centimetres.",

    applications: [
        "Obstacle detection",
        "Robotics",
        "Parking assistance models"
    ],

    safety: "Keep the sensor dry and avoid connecting its signal pins to incompatible voltage levels."
},

{
    id: 5,
    name: "Soil Moisture Monitoring",
    category: "IoT",
    level: "Intermediate",
    icon: "🌱",
    description: "Measure soil moisture using a sensor.",

    objective: "To understand soil moisture measurement using Arduino.",

    components: [
        "Arduino Uno",
        "Soil moisture sensor",
        "Jumper wires"
    ],

    theory: "A soil moisture sensor detects the moisture level in soil. Its output can be read by Arduino to monitor soil conditions.",

    procedure: [
        "Connect the sensor VCC and GND according to its specifications.",
        "Connect its analog output to Arduino A0.",
        "Upload the program.",
        "Observe readings for dry and moist soil."
    ],

    code: `int sensor = A0;

void setup() {
    Serial.begin(9600);
}

void loop() {

    int value = analogRead(sensor);

    Serial.print("Soil Reading: ");
    Serial.println(value);

    delay(1000);
}`,

    output: "The analog sensor readings are displayed in Serial Monitor. Calibrate the readings for the particular sensor and soil.",

    applications: [
        "Smart agriculture",
        "Plant monitoring",
        "Irrigation systems"
    ],

    safety: "Keep electronic connections protected from water. Disconnect power before changing wiring."
},

{
    id: 6,
    name: "Servo Motor Control",
    category: "Robotics",
    level: "Intermediate",
    icon: "⚙️",
    description: "Control servo motor position using Arduino.",

    objective: "To understand angular position control using a servo motor.",

    components: [
        "Arduino Uno",
        "SG90 servo motor",
        "Jumper wires"
    ],

    theory: "A servo motor is used to control angular position. It receives control pulses that determine its target position.",

    procedure: [
        "Connect servo signal wire to pin 9.",
        "Connect power and GND according to servo specifications.",
        "Upload the program.",
        "Observe the movement of the servo motor."
    ],

    code: `#include <Servo.h>

Servo motor;

void setup() {
    motor.attach(9);
}

void loop() {

    motor.write(0);
    delay(1000);

    motor.write(90);
    delay(1000);

    motor.write(180);
    delay(1000);
}`,

    output: "The servo motor moves between 0, 90 and 180 degrees.",

    applications: [
        "Robotic arms",
        "Automatic doors",
        "Robotics projects"
    ],

    safety: "Use an appropriate power supply for the servo. Do not overload the motor."
}

];


// DISPLAY EXPERIMENTS

const grid = document.getElementById("experimentGrid");

function displayExperiments(category = "All", search = "") {

    const filtered = experiments.filter(exp => {

        const matchesCategory =
            category === "All" || exp.category === category;

        const matchesSearch =
            exp.name.toLowerCase().includes(search.toLowerCase()) ||
            exp.description.toLowerCase().includes(search.toLowerCase());

        return matchesCategory && matchesSearch;

    });

    grid.innerHTML = "";

    if (filtered.length === 0) {
        grid.innerHTML = "<p>No experiments found.</p>";
        return;
    }

    filtered.forEach(exp => {

        grid.innerHTML += `

            <div class="experiment-card">

                <div class="icon">${exp.icon}</div>

                <span class="category-label">
                    ${exp.category} | ${exp.level}
                </span>

                <h3>${exp.name}</h3>

                <p>${exp.description}</p>

                <button onclick="showExperiment(${exp.id})">
                    View Experiment →
                </button>

            </div>

        `;

    });

}


// EXPERIMENT DETAILS

function showExperiment(id) {

    const exp = experiments.find(item => item.id === id);

    const details = document.getElementById("experimentDetails");

    details.innerHTML = `

        <span class="category-label">${exp.category}</span>

        <h2>${exp.icon} ${exp.name}</h2>

        <p><b>Level:</b> ${exp.level}</p>

        <h3>Objective</h3>
        <p>${exp.objective}</p>

        <h3>Components Required</h3>
        <ul>
            ${exp.components.map(item => `<li>${item}</li>`).join("")}
        </ul>

        <h3>Theory</h3>
        <p>${exp.theory}</p>

        <h3>Procedure</h3>
        <ol>
            ${exp.procedure.map(item => `<li>${item}</li>`).join("")}
        </ol>

        <h3>Arduino Program</h3>

        <pre id="experimentCode"></pre>

        <h3>Expected Output</h3>
        <p>${exp.output}</p>

        <h3>Applications</h3>
        <ul>
            ${exp.applications.map(item => `<li>${item}</li>`).join("")}
        </ul>

        <h3>Safety Precautions</h3>
        <p>${exp.safety}</p>

    `;

    // Display code safely as text
    document.getElementById("experimentCode").textContent = exp.code;

    document.getElementById("experimentModal").style.display = "flex";

}


// SEARCH FUNCTION

document.getElementById("searchInput").addEventListener("input", function() {

    const activeButton = document.querySelector(".filter-btn.active");

    displayExperiments(activeButton.dataset.filter, this.value);

});


// CATEGORY FILTER

document.querySelectorAll(".filter-btn").forEach(button => {

    button.addEventListener("click", function() {

        document.querySelector(".filter-btn.active")
            .classList.remove("active");

        this.classList.add("active");

        displayExperiments(
            this.dataset.filter,
            document.getElementById("searchInput").value
        );

    });

});


// CLOSE MODAL

document.getElementById("closeModal").addEventListener("click", function() {

    document.getElementById("experimentModal").style.display = "none";

});

document.getElementById("experimentModal").addEventListener("click", function(event) {

    if (event.target === this) {
        this.style.display = "none";
    }

});


// INITIAL DISPLAY

displayExperiments();