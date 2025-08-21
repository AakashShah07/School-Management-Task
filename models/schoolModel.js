const db = require('../config/database');

const School = {
  // Create a new school
  create: (schoolData, callback) => {
    const { name, address, latitude, longitude } = schoolData;
    const query = 'INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)';
    db.execute(query, [name, address, latitude, longitude], callback);
  },

  // Get all schools
  getAll: (callback) => {
    const query = 'SELECT * FROM schools';
    db.execute(query, callback);
  }
};

module.exports = School;