const express = require('express');
const router = express.Router();
const db = require('../db/connection');

// Book a seat
router.post('/', (req, res) => {
  const { user_id, bus_id, seat_no } = req.body;

  const sql = 'INSERT INTO bookings (user_id, bus_id, seat_no) VALUES (?, ?, ?)';
  db.query(sql, [user_id, bus_id, seat_no], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: '✅ Booking successful', bookingId: result.insertId });
  });
});

// Get bookings for a user
router.get('/:userId', (req, res) => {
    const userId = req.params.userId;
  
    const sql = `
      SELECT b.id, bu.name AS bus_name, b.seat_no, bu.travel_date
      FROM bookings b
      JOIN buses bu ON b.bus_id = bu.id
      WHERE b.user_id = ?`;
  
    db.query(sql, [userId], (err, results) => {
      if (err) return res.status(500).json({ error: err });
      res.json(results);
    });
  });
  module.exports = router;
  