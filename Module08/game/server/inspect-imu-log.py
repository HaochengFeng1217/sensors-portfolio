"""Summarize observed MP1 samples; never synthesize measurements."""
import argparse
import json
import math
from statistics import mean, median, pstdev

parser = argparse.ArgumentParser()
parser.add_argument('log')
parser.add_argument('--since-ms', type=int, default=0)
parser.add_argument('--until-ms', type=int, default=2**63-1)
a = parser.parse_args()
rows = []
invalid = 0
with open(a.log, encoding='utf8') as f:
    for line in f:
        try:
            r = json.loads(line)
        except json.JSONDecodeError:
            continue  # Live log may end with a partial line.
        t = r.get('received_at_ms', -1)
        if not a.since_ms <= t <= a.until_ms:
            continue
        if r.get('valid') is True:
            rows.append(r)
        else:
            invalid += 1
if len(rows) < 2:
    raise SystemExit('Not enough valid hardware samples to calculate a rate.')
span = (rows[-1]['received_at_ms'] - rows[0]['received_at_ms']) / 1000
rx_intervals = [b['received_at_ms']-a['received_at_ms'] for a,b in zip(rows, rows[1:])]
dev_intervals = [b['sensor_timestamp_ms']-a['sensor_timestamp_ms'] for a,b in zip(rows, rows[1:]) if b['sensor_timestamp_ms'] > a['sensor_timestamp_ms']]
gaps = sum(max(0,b['sequence']-a['sequence']-1) for a,b in zip(rows, rows[1:]) if b['sequence'] > a['sequence'])
result = {'actual_valid_frames': len(rows), 'non_sample_lines': invalid,
          'host_elapsed_s': span, 'host_receive_hz': (len(rows)-1)/span if span > 0 else None,
          'host_interval_median_ms': median(rx_intervals),
          'host_interval_max_ms': max(rx_intervals),
          'device_interval_median_ms': median(dev_intervals) if dev_intervals else None,
          'sequence_gaps': gaps,
          'axis_stats': {}}
for field in ('ax','ay','az','gx','gy','gz'):
    values = [r[field] for r in rows]
    result['axis_stats'][field] = {'min': min(values), 'max': max(values), 'mean': mean(values), 'std': pstdev(values)}
result['acceleration_norm_mean_g'] = mean(math.sqrt(sum(r[k]**2 for k in ('ax','ay','az'))) for r in rows)
print(json.dumps(result, indent=2))
