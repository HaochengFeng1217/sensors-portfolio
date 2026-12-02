constexpr int relayPin = 22;
constexpr unsigned long testPulseMs = 600;

void setup() {
  pinMode(relayPin, INPUT);
  Serial.begin(115200);
  Serial.println("Relay test with load disconnected: l=LOW, h=HIGH, ?=status.");
}

void loop() {
  const int command = Serial.read();
  if (command == '?') {
    Serial.println("Ready: l=LOW, h=HIGH. Relay output pin is high impedance when idle.");
    return;
  }
  if (command != 'l' && command != 'h') {
    return;
  }

  const bool driveLow = command == 'l';
  Serial.println(driveLow ? "LOW test command received" : "HIGH test command received");
  if (driveLow) {
    pinMode(relayPin, OUTPUT_OPEN_DRAIN);
    digitalWrite(relayPin, LOW);
  } else {
    digitalWrite(relayPin, HIGH);
    pinMode(relayPin, OUTPUT);
  }
  delay(testPulseMs);
  pinMode(relayPin, INPUT);
  Serial.println("Pulse complete. Check the relay click and indicator.");
}
