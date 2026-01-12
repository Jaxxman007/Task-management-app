import User from "../models/User.js";

// Render register page
export const getRegister = (req, res) => {
  res.render("register", { title: "Register" });
};

// Handle registration
export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if user already exists
    const exists = await User.findOne({ email });
    if (exists) {
      req.flash("error", "Email already registered");
      return res.redirect("/auth/register");
    }

    // Create user (password will be hashed by pre-save hook)
    const user = await User.create({ name, email, password });

    // Save session
    req.session.user = { _id: user._id, name: user.name, email: user.email };
    req.flash("success", "Account created successfully");
    return res.redirect("/tasks/dashboard");
  } catch (err) {
    console.error("Registration error:", err.message);
    req.flash("error", "Registration failed: " + err.message);
    return res.redirect("/auth/register");
  }
};

// Render login page
export const getLogin = (req, res) => {
  res.render("login", { title: "Login" });
};

// Handle login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    console.log("Login attempt for email:", email, user);

    if (!user) {
      req.flash("error", "User not found");
      return res.redirect("/auth/login");
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      req.flash("error", "Invalid credentials");
      return res.redirect("/auth/login");
    }

    req.session.user = { _id: user._id, name: user.name, email: user.email };
    req.flash("success", "Logged in successfully");
    return res.redirect("/tasks/dashboard");
  } catch (err) {
    console.error("Login error:", err.message);
    req.flash("error", "Login failed: " + err.message);
    return res.redirect("/auth/login");
  }
};

// Handle logout
export const logout = (req, res) => {
  req.session.destroy(() => {
    res.redirect("/");
  });
};
