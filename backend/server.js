import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import connectDB from './config/database.js'
import path from 'path'
import { fileURLToPath } from 'url'

// Get __dirname equivalent for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load env vars
dotenv.config()

// Connect to database
connectDB()

const app = express()
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));


// Middleware
app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "http://localhost:5173"
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
)

app.use(express.json())
app.use(express.json());
app.use(express.urlencoded({ extended: true }))

// Routes
import authRoutes from './routes/auth.js'
import analyticsRoutes from './routes/analyticsRoutes.js'
import contactRoutes from './routes/contact.js'
import usersRoutes from './routes/users.js'
import issuesRoutes from './routes/issues.js'
import waterStationsRoutes from './routes/waterStations.js'
import notificationsRoutes from './routes/notifications.js'
import billsRoutes from './routes/bills.js'
import distributionRoutes from './routes/distributionRoutes.js'
// import mpesaRoutes from './routes/mpesaRoutes.js'
import waterUsageRoutes from './routes/waterUsage.js'
import adminRoutes from './routes/admin.js';
// import adminAuthRoutes from './routes/adminAuth.js';

// Add this line after your other app.use() statements
app.use('/api/admin', adminRoutes);
// app.use('/api/admin/auth', adminAuthRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/auth', authRoutes)
app.use('/api/contact', contactRoutes);
app.use('/api/users', usersRoutes)
app.use('/api/issues', issuesRoutes)
app.use('/api/water-stations', waterStationsRoutes)
app.use('/api/notifications', notificationsRoutes)
app.use('/api/bills', billsRoutes)
app.use('/api/distribution', distributionRoutes);
// app.use('/api/mpesa', mpesaRoutes)
app.use('/api/water-usage', waterUsageRoutes)


// Health check
app.get('/', (req, res) => {
  res.json({
    message: 'Garissa Water Management System API',
    version: '1.0.0',
    status: 'Running'
  })
})

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({
    success: false,
    message: 'Something went wrong!'
  })
})

const PORT = process.env.PORT || 5000

const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})

server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.error(`❌ Port ${PORT} is already in use`)
    process.exit(1)
  }
})
