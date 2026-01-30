import mongoose from 'mongoose';

const menuSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, required: true, trim: true },
  price: { type: Number, required: true, min: 0 },
  category: { type: String, required: true, trim: true },
  imageUrl: { type: String, trim: true },
  isAvailable: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

// Update the updatedAt field before saving
menuSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

const Menu = mongoose.model('Menu', menuSchema);
export default Menu;
