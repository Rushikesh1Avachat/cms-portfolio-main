import jwt from 'jsonwebtoken';
import supabase from '../config/supabaseClient.js';
import User from '../models/User.js';
import { hashPassword, comparePassword } from '../utils/passwordUtils.js';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
const REFRESH_SECRET = process.env.REFRESH_SECRET || 'your-refresh-secret';

export const register = async (req, res) => {
    try {
        console.log("line 10")
        const { email, password, name } = req.body;

        if (!email || !password || !name) {
            return res.status(400).json({ message: 'All fields required' });
        }
        console.log("line 16 \n email, password, name", email, password, name)
        const existingUser = await User.getByEmail(supabase, email);
        if (existingUser) {
            return res.status(409).json({ message: 'Email already registered' });
        }

        const hashedPassword = await hashPassword(password);
        const user = await User.create(supabase, {
            email,
            password: hashedPassword,
            name,
            role: 'admin'
        });

        const accessToken = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, {
            expiresIn: '1h'
        });

        const refreshToken = jwt.sign({ id: user.id }, REFRESH_SECRET, {
            expiresIn: '7d'
        });

        await User.addRefreshToken(supabase, user.id, refreshToken);

        res.status(201).json({
            message: 'User registered successfully',
            accessToken,
            refreshToken,
            user: { id: user.id, email: user.email, name: user.name, role: user.role }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        console.log("email:", email)

        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password required' });
        }

        const user = await User.getByEmail(supabase, email);
        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const isPasswordValid = await comparePassword(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const accessToken = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, {
            expiresIn: '1h'
        });

        const refreshToken = jwt.sign({ id: user.id }, REFRESH_SECRET, {
            expiresIn: '7d'
        });

        await User.addRefreshToken(supabase, user.id, refreshToken);

        res.json({
            message: 'Login successful',
            accessToken,
            refreshToken,
            user: { id: user.id, email: user.email, name: user.name, role: user.role }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const refresh = async (req, res) => {
    try {
        const { refreshToken } = req.body;

        if (!refreshToken) {
            return res.status(401).json({ message: 'Refresh token required' });
        }

        const decoded = jwt.verify(refreshToken, REFRESH_SECRET);
        const user = await User.getById(supabase, decoded.id);

        if (!user || !(user.refresh_tokens || []).includes(refreshToken)) {
            return res.status(401).json({ message: 'Invalid refresh token' });
        }

        const newAccessToken = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, {
            expiresIn: '1h'
        });

        res.json({ accessToken: newAccessToken });
    } catch (error) {
        res.status(403).json({ message: 'Invalid refresh token' });
    }
};

export const logout = async (req, res) => {
    try {
        const { refreshToken } = req.body;
        await User.removeRefreshToken(supabase, req.user.id, refreshToken);

        res.json({ message: 'Logged out successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};