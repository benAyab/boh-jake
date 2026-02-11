const threshold = [
  {
    "id": "0001",
    "zone": "Douala",
    "metric_type": "pm25",
    "threshold_value": 55.0,
    "alert_level": "warning",
    "is_active": true
  },
  {
    "id": "0002",
    "zone": "Maroua Centre",
    "metric_type": "pm25",
    "threshold_value": 75.0,
    "alert_level": "danger",
    "is_active": true
  },
  {
    "id": "0003",
    "zone": "Garoua Roumdé",
    "metric_type": "co2",
    "threshold_value": 800,
    "alert_level": "warning",
    "is_active": true
  },
  {
    "id": "0004",
    "zone": "Yaoundé",
    "metric_type": "cov",
    "threshold_value": 150,
    "alert_level": "danger",
    "is_active": false
  },
  {
    "id": "0005",
    "zone": "Bafoussam",
    "metric_type": "pm25",
    "threshold_value": 35.0,
    "alert_level": "warning",
    "is_active": true
  },
  {
    "id": "0006",
    "zone": "Bamenda",
    "metric_type": "co2",
    "threshold_value": 600,
    "alert_level": "critical",
    "is_active": true
  },
  {
    "id": "0007",
    "zone": "Ngaoundéré",
    "metric_type": "cov",
    "threshold_value": 120,
    "alert_level": "warning",
    "is_active": true
  },
  {
    "id": "0008",
    "zone": "Kumba",
    "metric_type": "pm25",
    "threshold_value": 65.0,
    "alert_level": "danger",
    "is_active": true
  },
  {
    "id": "0009",
    "zone": "Bertoua",
    "metric_type": "co2",
    "threshold_value": 700,
    "alert_level": "warning",
    "is_active": false
  },
  {
    "id": "0010",
    "zone": "Limbe",
    "metric_type": "cov",
    "threshold_value": 100,
    "alert_level": "critical",
    "is_active": true
  }
]

const fakeMeasures = [
  {
    "zone": "Maroua Centre",
    "pm25": 45.2,
    "co2": 620,
    "cov": 125,
    "temperature": 34.5,
    "humidity": 28,
    "timestamp": "2024-01-15T08:30:00Z",
    "overall_quality": "poor"
  },
  {
    "zone": "Garoua Roumdé",
    "pm25": 32.7,
    "co2": 580,
    "cov": 98,
    "temperature": 36.2,
    "humidity": 25,
    "timestamp": "2024-01-15T09:15:00Z",
    "overall_quality": "moderate"
  },
  {
    "zone": "Douala",
    "pm25": 68.9,
    "co2": 890,
    "cov": 210,
    "temperature": 29.8,
    "humidity": 85,
    "timestamp": "2024-01-15T10:45:00Z",
    "overall_quality": "very_poor"
  },
  {
    "zone": "Yaoundé",
    "pm25": 28.3,
    "co2": 520,
    "cov": 87,
    "temperature": 26.5,
    "humidity": 78,
    "timestamp": "2024-01-15T11:20:00Z",
    "overall_quality": "good"
  },
  {
    "zone": "Bafoussam",
    "pm25": 22.1,
    "co2": 480,
    "cov": 65,
    "temperature": 24.3,
    "humidity": 72,
    "timestamp": "2024-01-15T12:00:00Z",
    "overall_quality": "good"
  },
  {
    "zone": "Bamenda",
    "pm25": 18.7,
    "co2": 450,
    "cov": 58,
    "temperature": 22.8,
    "humidity": 68,
    "timestamp": "2024-01-15T13:30:00Z",
    "overall_quality": "excellent"
  },
  {
    "zone": "Ngaoundéré",
    "pm25": 38.4,
    "co2": 610,
    "cov": 112,
    "temperature": 30.1,
    "humidity": 45,
    "timestamp": "2024-01-15T14:15:00Z",
    "overall_quality": "moderate"
  },
  {
    "zone": "Kumba",
    "pm25": 55.8,
    "co2": 720,
    "cov": 165,
    "temperature": 28.7,
    "humidity": 82,
    "timestamp": "2024-01-15T15:45:00Z",
    "overall_quality": "poor"
  },
  {
    "zone": "Bertoua",
    "pm25": 25.6,
    "co2": 495,
    "cov": 72,
    "temperature": 27.3,
    "humidity": 75,
    "timestamp": "2024-01-15T16:20:00Z",
    "overall_quality": "good"
  },
  {
    "zone": "Limbe",
    "pm25": 15.3,
    "co2": 430,
    "cov": 42,
    "temperature": 27.9,
    "humidity": 88,
    "timestamp": "2024-01-15T17:00:00Z",
    "overall_quality": "excellent"
  }
];

export {fakeMeasures, threshold};