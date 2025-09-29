const roomsModel = require('../models/roomsModel');

const getRooms = async (req, res) => {
  try {
    const rooms = await roomsModel.getRooms();
    res.json(rooms);
  } catch (error) {
    console.error('Error fetching rooms:', error);
    res.status(500).json({ message: 'Error fetching rooms' });
  }
};

module.exports = {
  getRooms
};