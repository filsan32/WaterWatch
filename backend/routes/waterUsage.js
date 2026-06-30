import express from 'express'
import WaterUsage from '../models/WaterUsage.js'
import { protect } from '../middleware/auth.js'

const router = express.Router()

router.use(protect)

// Get water usage data
router.get('/', async (req, res) => {
  try {
    const { period = 'monthly', limit = 12 } = req.query

    const usageData = await WaterUsage.find({ 
      user: req.user.id,
      period 
    })
    .sort({ date: -1 })
    .limit(parseInt(limit))

    res.json({
      success: true,
      data: usageData
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching water usage',
      error: error.message
    })
  }
})

// Add water usage
router.post('/', async (req, res) => {
  try {
    const { date, consumption, period, station } = req.body

    const waterUsage = await WaterUsage.create({
      user: req.user.id,
      date,
      consumption,
      period,
      station
    })

    res.status(201).json({
      success: true,
      data: waterUsage
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating water usage record',
      error: error.message
    })
  }
})

export default router