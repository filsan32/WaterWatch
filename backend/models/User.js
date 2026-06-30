// import mongoose from 'mongoose';
// import bcrypt from 'bcryptjs';

// const userSchema = new mongoose.Schema({
//   firstName: {
//     type: String,
//     required: [true, 'First name is required'],
//     trim: true
//   },
//   lastName: {
//     type: String,
//     required: [true, 'Last name is required'],
//     trim: true
//   },
//   email: {
//     type: String,
//     required: [true, 'Email is required'],
//     unique: true,
//     trim: true,
//     lowercase: true,
//     match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
//   },
//   password: {
//     type: String,
//     required: [true, 'Password is required'],
//     minlength: [6, 'Password must be at least 6 characters'],
//     select: false // Don't include password in queries by default
//   },
//   phone: {
//     type: String,
//     trim: true
//   },
// role: {
//   type: String,
//   enum: ['user', 'technician', 'admin', 'super_admin'],
//   default: 'user'
// },
// // In your User model, add:
// profileImage: {
//   type: String,
//   default: ''
// },

//   isActive: {
//     type: Boolean,
//     default: true
//   },
//   address: {
//     street: String,
//     city: String,
//     state: String,
//     zipCode: String
//   },
//   resetPasswordToken: String,
//   resetPasswordExpire: Date
// }, {
//   timestamps: true
// });

// // Virtual property for full name
// userSchema.virtual('name').get(function() {
//   return `${this.firstName} ${this.lastName}`;
// });

// // Ensure virtuals are included when converting to JSON
// userSchema.set('toJSON', { virtuals: true });
// userSchema.set('toObject', { virtuals: true });

// // Hash password before saving
// userSchema.pre('save', async function(next) {
//   // Only hash the password if it has been modified (or is new)
//   if (!this.isModified('password')) {
//     return next();
//   }

//   try {
//     // Generate salt
//     const salt = await bcrypt.genSalt(10);
//     // Hash password
//     this.password = await bcrypt.hash(this.password, salt);
//     next();
//   } catch (error) {
//     next(error);
//   }
// });

// // Compare password method
// userSchema.methods.comparePassword = async function(candidatePassword) {
//   try {
//     // Use bcrypt to compare the candidate password with the hashed password
//     return await bcrypt.compare(candidatePassword, this.password);
//   } catch (error) {
//     throw error;
//   }
// };

// // Method to get user without password
// userSchema.methods.toJSON = function() {
//   const userObject = this.toObject();
//   delete userObject.password;
//   delete userObject.resetPasswordToken;
//   delete userObject.resetPasswordExpire;
//   return userObject;
// };

// // Check if email is taken (static method)
// userSchema.statics.isEmailTaken = async function(email) {
//   const user = await this.findOne({ email });
//   return !!user;
// };

// export default mongoose.model('User', userSchema);


import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: [true, 'First name is required'],
    trim: true
  },
  lastName: {
    type: String,
    required: [true, 'Last name is required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    trim: true,
    lowercase: true,
    match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters'],
    select: false 
  },
  phone: {
    type: String,
    trim: true
  },
  role: {
    type: String,
    enum: ['user', 'technician', 'admin', 'super_admin'],
    default: 'user'
  },
  profileImage: {
    type: String,
    default: ''
  },
  isActive: {
    type: Boolean,
    default: true
  },
  
  // ==========================================
  // ✅ NEW: LEDGER & BILLING FIELDS
  // ==========================================
 accountNumber: { type: String, unique: true },
 // Inside your User Schema
accountBalance: {
  type: Number,
  default: 0
  // Remove: min: 0
},
monthlyFlatRate: { type: Number, default: 1500 },
  // ==========================================
address: {
    street: String,
    city: String,
    state: String,
    zipCode: String
  },

  resetPasswordToken: String,
  resetPasswordExpire: Date,

  // ✅ FIXED: moved INSIDE schema
  area: {
    type: String,
    enum: [
      'Residential Area A',
      'Residential Area B',
      'Residential Area C',
      'School Zone',
      'Industrial Area',
      'Central Market',
      'Hospital Zone'
    ],
    default: 'Residential Area A'
  },
  location: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

// Virtual property for full name
userSchema.virtual('name').get(function() {
  return `${this.firstName} ${this.lastName}`;
});

// Ensure virtuals are included when converting to JSON
userSchema.set('toJSON', { virtuals: true });
userSchema.set('toObject', { virtuals: true });

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    return next();
  }
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  try {
    return await bcrypt.compare(candidatePassword, this.password);
  } catch (error) {
    throw error;
  }
};

// Method to get user without password
userSchema.methods.toJSON = function() {
  const userObject = this.toObject();
  delete userObject.password;
  delete userObject.resetPasswordToken;
  delete userObject.resetPasswordExpire;
  return userObject;
};

// Check if email is taken (static method)
userSchema.statics.isEmailTaken = async function(email) {
  const user = await this.findOne({ email });
  return !!user;
};

export default mongoose.model('User', userSchema);