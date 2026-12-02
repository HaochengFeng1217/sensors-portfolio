constexpr int phasePins[] = {25, 26, 27, 33};  // ULN2003 IN1 to IN4
constexpr byte fullStep[] = {0b0011, 0b0110, 0b1100, 0b1001};
constexpr byte halfStep[] = {0b0011, 0b0010, 0b0110, 0b0100,
                             0b1100, 0b1000, 0b1001, 0b0001};

void setCoils(byte pattern) {
  for (int phase = 0; phase < 4; ++phase) {
    digitalWrite(phasePins[phase], (pattern >> phase) & 1);
  }
}

void runSteps(const byte* sequence, int sequenceLength, int steps, int intervalMs) {
  Serial.print("Step command received: ");
  Serial.println(steps);
  for (int step = 0; step < steps; ++step) {
    setCoils(sequence[(step + 1) % sequenceLength]);
    delay(intervalMs);
  }
  setCoils(0);
  Serial.println("Output sequence finished. Check the shaft movement.");
}

void setup() {
  for (int pin : phasePins) {
    pinMode(pin, OUTPUT);
  }
  setCoils(0);
  Serial.begin(115200);
  Serial.println("Ready: j=short test, f=full-step turn, h=half-step turn.");
}

void loop() {
  switch (Serial.read()) {
    case 'j': runSteps(fullStep, 4, 128, 8); break;
    case 'f': runSteps(fullStep, 4, 2048, 8); break;
    case 'h': runSteps(halfStep, 8, 4096, 4); break;
  }
}
