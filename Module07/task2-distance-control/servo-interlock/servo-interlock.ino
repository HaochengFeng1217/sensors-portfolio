constexpr int triggerPin = 18;
constexpr int echoPin = 19;
constexpr int servoPin = 21;
constexpr int buttonPin = 23;
constexpr int servoResolution = 16;
constexpr uint32_t restPulseUs = 1300;
constexpr uint32_t activePulseUs = 1700;
bool armed = false;
bool active = false;
int invalidEchoes = 0;

void setServoPulse(uint32_t pulseUs) {
  ledcWrite(servoPin, pulseUs * (1UL << servoResolution) / 20000UL);
}

void handleCommand(int command) {
  if (command == 'g' && !armed) {
    if (digitalRead(buttonPin) == LOW) {
      Serial.println("Release the button before arming.");
      return;
    }
    armed = ledcAttach(servoPin, 50, servoResolution);
    if (armed) {
      setServoPulse(restPulseUs);
    }
    Serial.println(armed ? "Armed" : "PWM setup failed");
  } else if (command == 'x' && armed) {
    ledcDetach(servoPin);
    pinMode(servoPin, OUTPUT);
    digitalWrite(servoPin, LOW);
    armed = false;
    active = false;
    Serial.println("Disarmed: servo signal disabled");
  }
}

void setup() {
  pinMode(triggerPin, OUTPUT);
  digitalWrite(triggerPin, LOW);
  pinMode(echoPin, INPUT);
  pinMode(buttonPin, INPUT_PULLUP);
  pinMode(servoPin, OUTPUT);
  digitalWrite(servoPin, LOW);
  Serial.begin(115200);
}

void loop() {
  handleCommand(Serial.read());
  digitalWrite(triggerPin, HIGH);
  delayMicroseconds(12);
  digitalWrite(triggerPin, LOW);
  const auto echoUs = pulseIn(echoPin, HIGH, 30000);
  const float distanceCm = echoUs * 0.0343f / 2.0f;
  const bool valid = distanceCm >= 2.0f && distanceCm <= 400.0f;
  const bool pressed = digitalRead(buttonPin) == LOW;
  const bool wasActive = active;

  if (!armed || !pressed) {
    active = false;
    invalidEchoes = 0;
  } else if (valid) {
    invalidEchoes = 0;
    if (distanceCm <= 30.0f) {
      active = true;
    } else if (distanceCm >= 35.0f) {
      active = false;
    }
  } else if (invalidEchoes < 3 && ++invalidEchoes == 3) {
    active = false;
  }

  if (armed && active != wasActive) {
    setServoPulse(active ? activePulseUs : restPulseUs);
  }

  static bool previousPressed = false;
  static unsigned long lastLog = 0;
  if (pressed != previousPressed || active != wasActive || millis() - lastLog >= 300) {
    previousPressed = pressed;
    lastLog = millis();
    Serial.print(pressed ? "PRESSED | " : "RELEASED | ");
    if (valid) {
      Serial.print(distanceCm, 2);
      Serial.print(" cm | ");
    } else {
      Serial.print("Invalid echo | ");
    }
    Serial.println(!armed ? "DISARMED" : active ? "ACTIVE command" : "REST command");
  }
  delay(70);
}
