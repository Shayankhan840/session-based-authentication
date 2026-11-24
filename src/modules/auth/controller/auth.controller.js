import User from "../models/auth.schema.js";

// 1. REGISTER — creates the session & automatically sends the cookie
export const register = async (req, res) => {
  try {
    console.log("[AUTH CONTROLLER] Register controller started");

    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      console.log(
        "[AUTH CONTROLLER] Registration failed: email already exists",
        email,
      );
      return res.status(400).json({ message: "Email already exists" });
    }

    // const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password });
    console.log("[AUTH CONTROLLER] User created successfully", user._id);

    // Saving to req.session tells express-session to save the session
    // and attach the 'connect.sid' cookie to the response automatically
    req.session.userId = user._id;
    console.log("[AUTH CONTROLLER] Session created for user", user._id);

    res.status(201).json({
      message: "User registered",
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (error) {
    console.error("[AUTH CONTROLLER] Register controller error:", error);
    res.status(500).json({ message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    console.log("[AUTH CONTROLLER] Login controller started");
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user || user.password !== password) {
      console.log(
        "[AUTH CONTROLLER] Login failed: invalid email or password",
        email,
      );
      return res.status(401).json({ message: "Invalid email or password" });
    }

    console.log("[AUTH CONTROLLER] User credentials verified", user._id);

    req.session.regenerate((err) => {
      if (err) {
        console.error("[AUTH CONTROLLER] Session regeneration failed:", err);
        return res.status(500).json({ message: "Session error" });
      }

      console.log(
        "[AUTH CONTROLLER] Session regenerated successfully",
        req.sessionID,
      );

      req.session.userId = user._id;
      console.log("[AUTH CONTROLLER] Login successful", user._id);

      res.json({
        message: "Logged in",
        user: { id: user._id, name: user.name, email: user.email },
      });
    });
  } catch (error) {
    console.error("[AUTH CONTROLLER] Login controller error:", error);
    res.status(500).json({ message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    console.log("[AUTH CONTROLLER] Login controller started");
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user || user.password !== password) {
      console.log(
        "[AUTH CONTROLLER] Login failed: invalid email or password",
        email,
      );
      return res.status(401).json({ message: "Invalid email or password" });
    }

    console.log("[AUTH CONTROLLER] User credentials verified", user._id);

    req.session.regenerate((err) => {
      if (err) {
        console.error("[AUTH CONTROLLER] Session regeneration failed:", err);
        return res.status(500).json({ message: "Session error" });
      }

      console.log(
        "[AUTH CONTROLLER] Session regenerated successfully",
        req.sessionID,
      );

      req.session.userId = user._id;
      console.log("[AUTH CONTROLLER] Login successful", user._id);

      res.json({
        message: "Logged in",
        user: { id: user._id, name: user.name, email: user.email },
      });
    });
  } catch (error) {
    console.error("[AUTH CONTROLLER] Login controller error:", error);
    res.status(500).json({ message: error.message });
  }
};

export const profile = async (req, res) => {
  try {
    console.log("[AUTH CONTROLLER] Profile controller started");
    res.json({
      message: "Profile retrieved",
      user: "This is the user profile data",
    });
  } catch (error) {
    console.error("[AUTH CONTROLLER] Profile controller error:", error);
    res.status(500).json({ message: error.message });
  }
};

export const logout = (req, res) => {
  req.session.destroy((error) => {
    if (error) {
      console.error("[AUTH CONTROLLER] Logout controller error:", error);
      return res.status(500).json({ message: "Logout failed" });
    }

    res.clearCookie("connect.sid");
    return res.json({ message: "Logged out" });
  });
};
