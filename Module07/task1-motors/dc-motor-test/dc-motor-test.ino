constexpr int motorPinA = 16;
constexpr int motorPinB = 17;
constexpr unsigned long pulseTimeMs = 800;

void stopMotor() {
  digitalWrite(motorPinA, LOW);
  digitalWrite(motorPinB, LOW);
}

void testPwm(unsigned int dutyPercent) {
  constexpr unsigned int periodUs = 2000;
  constexpr int cycles = 750;
  const unsigned int onUs = periodUs * dutyPercent / 100;
  const unsigned int offUs = periodUs - onUs;
  Serial.print("PWM command received. Duty (%): ");
  Serial.println(dutyPercent);
  digitalWrite(motorPinB, LOW);
  if (offUs == 0) {
    digitalWrite(motorPinA, HIGH);
    delay(periodUs * cycles / 1000);
  } else {
    for (int cycle = 0; cycle < cycles; ++cycle) {
      digitalWrite(motorPinA, HIGH);
      delayMicroseconds(onUs);
      digitalWrite(motorPinA, LOW);
      delayMicroseconds(offUs);
    }
  }
  stopMotor();
  Serial.println("PWM sequence finished. Check the motor movement.");
}

void setup() {
  pinMode(motorPinA, OUTPUT);
  pinMode(motorPinB, OUTPUT);
  stopMotor();
  Serial.begin(115200);
  Serial.println("Ready: a/b=direction, 3/6/9=30/60/100 percent PWM.");
}

void loop() {
  const int command = Serial.read();
  switch (command) {
    case '3': testPwm(30); return;
    case '6': testPwm(60); return;
    case '9': testPwm(100); return;
  }
  if (command != 'a' && command != 'b') {
    return;
  }

  const int activePin = command == 'a' ? motorPinA : motorPinB;
  Serial.print("Command received. Active pin: D");
  Serial.println(activePin);
  digitalWrite(activePin, HIGH);
  delay(pulseTimeMs);
  stopMotor();
  Serial.println("Both control pins are low. Check the motor movement.");
}
