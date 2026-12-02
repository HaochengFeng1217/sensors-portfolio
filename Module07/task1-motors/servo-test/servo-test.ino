constexpr int servoPin = 2;
constexpr unsigned int frameUs = 20000;

void sendFrame(unsigned int pulseUs) {
  digitalWrite(servoPin, HIGH);
  delayMicroseconds(pulseUs);
  digitalWrite(servoPin, LOW);
  delayMicroseconds(frameUs - pulseUs);
}

void holdPulse(unsigned int pulseUs, int frames) {
  for (int i = 0; i < frames; ++i) {
    sendFrame(pulseUs);
  }
}

void testFixedPulse(unsigned int pulseUs) {
  Serial.print("Fixed pulse command received (us): ");
  Serial.println(pulseUs);
  holdPulse(pulseUs, 125);
  Serial.println("Fixed pulse test finished.");
}

void setup() {
  pinMode(servoPin, OUTPUT);
  digitalWrite(servoPin, LOW);
  Serial.begin(115200);
}

void loop() {
  const int command = Serial.read();
  switch (command) {
    case '0': testFixedPulse(1000); return;
    case '1': testFixedPulse(1500); return;
    case '2': testFixedPulse(2000); return;
    case 's': break;
    default: return;
  }

  Serial.println("Sweep command received.");
  holdPulse(1500, 25);
  for (int pulse = 1500; pulse <= 2000; pulse += 20) {
    sendFrame(pulse);
  }
  holdPulse(2000, 15);
  for (int pulse = 1980; pulse >= 1000; pulse -= 20) {
    sendFrame(pulse);
  }
  holdPulse(1000, 15);
  for (int pulse = 1020; pulse <= 1500; pulse += 20) {
    sendFrame(pulse);
  }
  holdPulse(1500, 15);
  Serial.println("Pulse sequence finished. Check the shaft movement.");
}
