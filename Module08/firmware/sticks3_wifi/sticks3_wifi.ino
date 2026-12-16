#include <M5Unified.h>
#include <WiFi.h>
#include <lwip/sockets.h>
#include <math.h>

constexpr char AP_NAME[] = "MotionPool-S3";
#include "motion_pool_wifi_local.h"
constexpr char AP_PASSWORD[] = MOTION_POOL_AP_PASSWORD;
constexpr uint16_t TCP_PORT = 4210;
constexpr uint32_t SAMPLE_MS = 20;
constexpr uint32_t DISPLAY_MS = 250;

WiFiServer server(TCP_PORT);
WiFiClient client;
bool apReady = false;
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
  Serial.setTxTimeoutMs(0);
  M5.Display.setRotation(1);
  M5.Display.clear();
  M5.Display.setTextSize(2);
  M5.Display.setCursor(4, 4);
  M5.Display.println("Motion Pool");
  WiFi.mode(WIFI_AP);
  apReady = WiFi.softAPConfig(IPAddress(192, 168, 4, 1), IPAddress(192, 168, 4, 1),
                             IPAddress(255, 255, 255, 0))
            && WiFi.softAP(AP_NAME, AP_PASSWORD, 6, false, 1);
  if (apReady) server.begin();
  Serial.printf("# MP2 boot, IMU=%d, SoftAP=%d\n", M5.Imu.isEnabled(), apReady);
}

void loop() {
  M5.update();
  if (M5.BtnA.wasPressed() || M5.BtnB.wasPressed()) ++buttonPresses;
  if (apReady && !client.connected()) {
    client = server.accept();
    if (client) client.setNoDelay(true);
  }
  const uint32_t now = millis();
  if (M5.Imu.isEnabled() && now - lastSample >= SAMPLE_MS) {
    lastSample = now;
    if (M5.Imu.update()) {
      const auto imu = M5.Imu.getImuData();
      if (isfinite(imu.accel.x) && isfinite(imu.accel.y) && isfinite(imu.accel.z) &&
          isfinite(imu.gyro.x) && isfinite(imu.gyro.y) && isfinite(imu.gyro.z)) {
        char line[160];
        const int length = snprintf(line, sizeof(line),
            "MP2,%lu,%lu,%.5f,%.5f,%.5f,%.4f,%.4f,%.4f,%lu\n",
            (unsigned long)++sequence, (unsigned long)now,
            imu.accel.x, imu.accel.y, imu.accel.z, imu.gyro.x, imu.gyro.y, imu.gyro.z,
            (unsigned long)buttonPresses);
        if (length > 0 && length < int(sizeof(line))) {
          if (Serial && Serial.availableForWrite() >= length) {
            Serial.write(reinterpret_cast<const uint8_t*>(line), length);
          }
          // Close a slow TCP session rather than block sampling or keep a partial frame.
          if (client.connected() && send(client.fd(), line, length, MSG_DONTWAIT) != length) {
            client.stop();
          }
        }
      }
    }
  }
  if (now - lastDisplay >= DISPLAY_MS) {
    lastDisplay = now;
    M5.Display.setTextSize(1);
    M5.Display.setTextColor(TFT_WHITE, TFT_BLACK);
    M5.Display.setCursor(4, 30);
    M5.Display.println(apReady ? AP_NAME : "Wi-Fi AP failed");
    M5.Display.println(M5.Imu.isEnabled() ? "BMI270 ready" : "IMU missing");
    M5.Display.println(client.connected() ? "TCP connected    " : "Waiting for Mac  ");
    M5.Display.printf("Samples: %-10lu\n", (unsigned long)sequence);
  }
  delay(1);
}
