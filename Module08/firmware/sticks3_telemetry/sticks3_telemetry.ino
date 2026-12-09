#include <M5Unified.h>
#include <math.h>

// Motion Pool independent USB telemetry v1. No aiming or strike events.
// Only the onboard BMI270 is used. No external sensors are initialized.
constexpr uint32_t SAMPLE_MS = 20;    // Target cadence; actual rate is measured on PC.
constexpr uint32_t DISPLAY_MS = 250;
uint32_t lastSample = 0;
uint32_t lastDisplay = 0;
uint32_t sequence = 0;
uint32_t buttonPresses = 0;

void setup() {
  auto config = M5.config();
  config.external_imu = false;
  config.external_rtc = false;
  M5.begin(config);
  Serial.begin(115200);
  M5.Display.setRotation(1);
  M5.Display.clear();
  M5.Display.setTextSize(2);
  M5.Display.setCursor(4,4);
  M5.Display.println("Motion Pool");
  M5.Display.setTextSize(1);
  M5.Display.println(M5.Imu.isEnabled() ? "BMI270 ready" : "IMU missing");
  Serial.printf("# MP2 boot, IMU=%d, USB only\n", M5.Imu.isEnabled());
}

void loop() {
  M5.update();
  // Both non-power user keys provide the same debounced toggle.
  if (M5.BtnA.wasPressed() || M5.BtnB.wasPressed()) ++buttonPresses;
  const uint32_t now = millis();
  if (M5.Imu.isEnabled() && now - lastSample >= SAMPLE_MS) {
    lastSample = now;
    if (M5.Imu.update()) {
      const auto imu = M5.Imu.getImuData();
      if (isfinite(imu.accel.x) && isfinite(imu.accel.y) && isfinite(imu.accel.z) &&
          isfinite(imu.gyro.x) && isfinite(imu.gyro.y) && isfinite(imu.gyro.z)) {
        // Timestamp: board uptime ms. Acceleration: g; angular rate: degrees/s.
        Serial.printf("MP2,%lu,%lu,%.5f,%.5f,%.5f,%.4f,%.4f,%.4f,%lu\n",
          (unsigned long)++sequence, (unsigned long)now,
          imu.accel.x, imu.accel.y, imu.accel.z, imu.gyro.x, imu.gyro.y, imu.gyro.z, (unsigned long)buttonPresses);
      }
    }
  }
  if (now - lastDisplay >= DISPLAY_MS) {
    lastDisplay = now;
    M5.Display.setCursor(4,50);
    M5.Display.setTextColor(TFT_WHITE,TFT_BLACK);
    M5.Display.printf("Samples: %-10lu\n", (unsigned long)sequence);
    M5.Display.println("USB telemetry only");
    M5.Display.println("ToF / radio: N/A");
  }
  delay(1);
}
