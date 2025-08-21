const School = require('../models/schoolModel');

// Function to calculate distance between two coordinates using Haversine formula
const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Earth's radius in kilometers
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  const distance = R * c; // Distance in kilometers
  return distance;
};

const schoolController = {
  // Add a new school
  addSchool: (req, res) => {
    const schoolData = req.body;
    
    School.create(schoolData, (err, results) => {
      if (err) {
        console.error('Error adding school:', err);
        return res.status(500).json({ error: 'Failed to add school' });
      }
      
      res.status(201).json({
        message: 'School added successfully',
        schoolId: results.insertId
      });
    });
  },

  // List all schools sorted by proximity
  listSchools: (req, res) => {
    const userLat = parseFloat(req.query.latitude);
    const userLon = parseFloat(req.query.longitude);
    
    // Validate user coordinates
    if (isNaN(userLat) || isNaN(userLon) || 
        userLat < -90 || userLat > 90 || 
        userLon < -180 || userLon > 180) {
      return res.status(400).json({ error: 'Valid latitude and longitude parameters are required' });
    }
    
    School.getAll((err, results) => {
      if (err) {
        console.error('Error fetching schools:', err);
        return res.status(500).json({ error: 'Failed to fetch schools' });
      }
      
      // Calculate distance for each school and add it to the result
      const schoolsWithDistance = results.map(school => {
        const distance = calculateDistance(
          userLat, userLon, 
          school.latitude, school.longitude
        );
        return {
          ...school,
          distance: parseFloat(distance.toFixed(2)) // Distance in km with 2 decimal places
        };
      });
      
      // Sort schools by distance (ascending order)
      schoolsWithDistance.sort((a, b) => a.distance - b.distance);
      
      res.json(schoolsWithDistance);
    });
  }
};

module.exports = schoolController;