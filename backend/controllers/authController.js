import User from '../models/User.js';
import generateToken from '../utils/generateToken.js';

function userPayload(user) {
  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    avatarUrl: user.avatarUrl,
    currency: user.currency
  };
}

export async function register(req, res, next) {
  try {
    const { name, email, password, avatarUrl } = req.body;
    const exists = await User.findOne({ email });
    if (exists) {
      res.status(409);
      throw new Error('User already exists');
    }

    const user = await User.create({ name, email, password, avatarUrl });
    res.status(201).json({ user: userPayload(user), token: generateToken(user._id) });
  } catch (error) {
    next(error);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user || !(await user.matchPassword(password))) {
      res.status(401);
      throw new Error('Invalid email or password');
    }

    res.json({ user: userPayload(user), token: generateToken(user._id) });
  } catch (error) {
    next(error);
  }
}
