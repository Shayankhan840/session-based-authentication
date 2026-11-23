import User from '../models/auth.schema.js';

// 1. REGISTER — creates the session & automatically sends the cookie
export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Email already exists' });
    }

    // const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password });

    // Saving to req.session tells express-session to save the session
    // and attach the 'connect.sid' cookie to the response automatically
    req.session.userId = user._id;

    res.status(201).json({
      message: 'User registered',
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user || user.password !== password) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    req.session.regenerate((err) => {
      if (err) return res.status(500).json({ message: 'Session error' });

      req.session.userId = user._id;

      res.json({
        message: 'Logged in',
        user: { id: user._id, name: user.name, email: user.email },
      });
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};