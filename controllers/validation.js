const validateSchoolData = (req, res, next) => {
  const { name, address, latitude, longitude } = req.body;
  const errors = [];

  // Check if all fields are present
  if (!name || !address || !latitude || !longitude) {
    errors.push('All fields (name, address, latitude, longitude) are required');
  }

  // Validate name and address are strings
  if (name && typeof name !== 'string') {
    errors.push('Name must be a string');
  }

  if (address && typeof address !== 'string') {
    errors.push('Address must be a string');
  }

  // Validate latitude and longitude are numbers
  if (latitude && typeof latitude !== 'number') {
    errors.push('Latitude must be a number');
  }

  if (longitude && typeof longitude !== 'number') {
    errors.push('Longitude must be a number');
  }

  // Validate latitude range (-90 to 90)
  if (latitude && (latitude < -90 || latitude > 90)) {
    errors.push('Latitude must be between -90 and 90');
  }

  // Validate longitude range (-180 to 180)
  if (longitude && (longitude < -180 || longitude > 180)) {
    errors.push('Longitude must be between -180 and 180');
  }

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  next();
};

module.exports = {
  validateSchoolData
};