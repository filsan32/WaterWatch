import WaterStation from '../models/WaterStation.js';

// @desc    Get all water stations
// @route   GET /api/water-stations
// @access  Public
export const getWaterStations = async (req, res) => {
  try {
    const { status, near } = req.query;
    
    let query = {};
    if (status) query.status = status;

    let stations;
    if (near) {
      // Geo-spatial query for nearby stations
      const [lng, lat] = near.split(',').map(coord => parseFloat(coord));
      stations = await WaterStation.find({
        ...query,
        location: {
          $near: {
            $geometry: {
              type: "Point",
              coordinates: [lng, lat]
            },
            $maxDistance: 10000 // 10km radius
          }
        }
      });
    } else {
      stations = await WaterStation.find(query);
    }

    res.json({
      success: true,
      data: stations,
      count: stations.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching water stations',
      error: error.message
    });
  }
};

// @desc    Get single water station
// @route   GET /api/water-stations/:id
// @access  Public
export const getWaterStation = async (req, res) => {
  try {
    const station = await WaterStation.findById(req.params.id);

    if (!station) {
      return res.status(404).json({
        success: false,
        message: 'Water station not found'
      });
    }

    res.json({
      success: true,
      data: station
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching water station',
      error: error.message
    });
  }
};

// @desc    Update water station status
// @route   PUT /api/water-stations/:id/status
// @access  Private (Admin)
export const updateWaterStationStatus = async (req, res) => {
  try {
    const { status, currentLevel, waterQuality } = req.body;

    const station = await WaterStation.findById(req.params.id);
    if (!station) {
      return res.status(404).json({
        success: false,
        message: 'Water station not found'
      });
    }

    if (status) station.status = status;
    if (currentLevel !== undefined) station.currentLevel = currentLevel;
    if (waterQuality) {
      station.waterQuality = {
        ...station.waterQuality,
        ...waterQuality,
        lastTested: new Date()
      };
    }

    await station.save();

    res.json({
      success: true,
      data: station
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating water station',
      error: error.message
    });
  }
};