const express = require('express');
const axios = require('axios');

const router = express.Router();

/* ---------------- GET Weather ---------------- */

router.get('/current', async (req, res) => {
  try {
    const { lat, lon, city } = req.query;

    // Mock Weather Data
    // Later real API se replace kar sakte ho

    const mockWeather = {
      location: city || 'Delhi, India',

      current: {
        temp: 32.5,
        humidity: 65,
        wind_speed: 12.5,
        rain_prob: 30,
        description: 'Clear Sky',
        icon: '01d'
      },

      forecast: [
        {
          day: 'Today',
          temp_max: 34,
          temp_min: 25,
          rain_prob: 30
        },

        {
          day: 'Mon',
          temp_max: 35,
          temp_min: 26,
          rain_prob: 10
        },

        {
          day: 'Tue',
          temp_max: 33,
          temp_min: 24,
          rain_prob: 60
        },

        {
          day: 'Wed',
          temp_max: 31,
          temp_min: 23,
          rain_prob: 20
        },

        {
          day: 'Thu',
          temp_max: 36,
          temp_min: 27,
          rain_prob: 5
        },

        {
          day: 'Fri',
          temp_max: 34,
          temp_min: 25,
          rain_prob: 80
        },

        {
          day: 'Sat',
          temp_max: 32,
          temp_min: 24,
          rain_prob: 15
        }
      ]
    };

    res.status(200).json({
      success: true,
      data: mockWeather
    });
  } catch (error) {
    console.log('Weather Route Error:', error.message);

    res.status(500).json({
      success: false,
      message: 'Weather data unavailable'
    });
  }
});

module.exports = router;