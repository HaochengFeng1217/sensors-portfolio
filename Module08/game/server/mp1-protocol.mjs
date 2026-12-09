// Parser for our independently defined Motion Pool v1 USB firmware, never Sensor Lab.
export function parseMp1(line) {
  const fields = line.trim().split(',');
  const v2 = fields[0] === 'MP2';
  if (v2 ? fields.length !== 10 : fields.length !== 9 || fields[0] !== 'MP1') return null;
  if (v2 && (!/^\d+$/.test(fields[9]) || Number(fields[9]) > 0xffffffff)) return null;
  if (!fields.slice(1, 3).every(v => /^\d+$/.test(v))) return null;
  const [sequence, sensor_timestamp_ms] = fields.slice(1, 3).map(Number);
  if (![sequence, sensor_timestamp_ms].every(v => Number.isInteger(v) && v >= 0 && v <= 0xffffffff)) return null;
  const raw = fields.slice(3,9);
  if (!raw.every(v => /^-?\d+(?:\.\d+)?$/.test(v))) return null;
  const [ax, ay, az, gx, gy, gz] = raw.map(Number);
  if (![ax, ay, az, gx, gy, gz].every(Number.isFinite)) return null;
  // This USB-only firmware has no ToF or ESP-NOW fields.
  return { sequence, sensor_timestamp_ms, ax, ay, az, gx, gy, gz, ...(v2 ? {button_presses:Number(fields[9])} : {}) };
}
