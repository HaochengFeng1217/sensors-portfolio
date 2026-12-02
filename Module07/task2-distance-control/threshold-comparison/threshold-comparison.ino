constexpr int triggerPin = 18;
constexpr int echoPin = 19;
constexpr unsigned long echoTimeoutUs = 30000;
constexpr float activateCm = 30.0f;
constexpr float resetCm = 35.0f;
bool hysteresisActive = false;

void setup() {
  pinMode(triggerPin, OUTPUT);
  digitalWrite(triggerPin, LOW);
  pinMode(echoPin, INPUT);
  Serial.begin(115200);
}

void loop() {
  digitalWrite(triggerPin, HIGH);
  delayMicroseconds(12);
  digitalWrite(triggerPin, LOW);

  const unsigned long echoUs = pulseIn(echoPin, HIGH, echoTimeoutUs);
  // Convert round-trip travel time to one-way distance at about 20 C.
  const float distanceCm = echoUs * 0.0343f / 2.0f;
  if (distanceCm < 2.0f || distanceCm > 400.0f) {
    Serial.println("Invalid echo; no decision update.");
  } else {
    const bool singleThresholdActive = distanceCm <= activateCm;
    if (hysteresisActive && distanceCm >= resetCm) {
      hysteresisActive = false;
    } else if (!hysteresisActive && distanceCm <= activateCm) {
      hysteresisActive = true;
    }

    Serial.print("Distance: ");
    Serial.print(distanceCm, 2);
    Serial.print(" cm | Single 30: ");
    Serial.print(singleThresholdActive ? "ON" : "OFF");
    Serial.print(" | Hysteresis 30/35: ");
    Serial.println(hysteresisActive ? "ON" : "OFF");
  }
  delay(300);
}
