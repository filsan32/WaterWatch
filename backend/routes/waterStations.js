import express from 'express'
import { 
  getWaterStations, 
  getWaterStation, 
  updateWaterStationStatus 
} from '../controllers/waterStationController.js'
import { protect } from '../middleware/auth.js'

const router = express.Router()

router.route('/')
  .get(getWaterStations)

router.route('/:id')
  .get(getWaterStation)

router.route('/:id/status')
  .put(protect, updateWaterStationStatus)

export default router