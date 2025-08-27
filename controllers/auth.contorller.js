import jwt from 'jsonwebtoken';
import User from '../models/user.mode.js';


const signToken = (user) =>
jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });


export const register = async (req, res) => {
try {
const { name, email, password, role } = req.body;
const exists = await User.findOne({ email });
if (exists) return res.status(409).json({ message: 'Email already in use' });


const user = await User.create({ name, email, password, role });
const token = signToken(user);
res.status(201).json({
user: { id: user._id, name: user.name, email: user.email, role: user.role },
token
});
} catch (e) {
res.status(500).json({ message: 'Register error', error: e.message });
}
};


export const login = async (req, res) => {
try {
const { email, password } = req.body;
const user = await User.findOne({ email });
if (!user) return res.status(404).json({ message: 'User not found' });
const ok = await user.comparePassword(password);
if (!ok) return res.status(401).json({ message: 'Invalid credentials' });


const token = signToken(user);
res.json({
user: { id: user._id, name: user.name, email: user.email, role: user.role },
token
});
} catch (e) {
res.status(500).json({ message: 'Login error', error: e.message });
}
};


export const me = async (req, res) => {
try {
const user = await User.findById(req.user.id).select('-password');
res.json({ user });
} catch (e) {
res.status(500).json({ message: 'Me error', error: e.message });
}
};