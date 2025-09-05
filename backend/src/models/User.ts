import mongoose, { Schema, Document } from 'mongoose';
import bcrypt from 'bcrypt';

interface IFavoriteCity {
  name: string;
  country: string;
  addedAt: Date;
}

export interface IUser extends Document {
  email: string;
  password: string;
  favorites: IFavoriteCity[];
  comparePassword(candidatePassword: string): Promise<boolean>;
}

const FavoriteCitySchema: Schema = new Schema({
  name: {
    type: String,
    required: true
  },
  country: {
    type: String,
    required: true
  },
  addedAt: {
    type: Date,
    default: Date.now
  }
});

const UserSchema: Schema = new Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  password: {
    type: String,
    required: true
  },
  favorites: [FavoriteCitySchema]
}, {
  timestamps: true
});

// 密码加密中间件
UserSchema.pre('save', async function(this: IUser, next) {
  if (!this.isModified('password')) {
    return next();
  }

  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error as Error);
  }
});

// 密码比较方法
UserSchema.methods.comparePassword = async function(candidatePassword: string): Promise<boolean> {
  try {
    return await bcrypt.compare(candidatePassword, this.password);
  } catch (error) {
    throw new Error('Password comparison failed');
  }
};

export default mongoose.model<IUser>('User', UserSchema);