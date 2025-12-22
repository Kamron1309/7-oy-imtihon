
import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useThemeMode } from "../../context/ThemeContext";
import { IconButton, Box, Typography, TextField, Button } from "@mui/material";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";

const Login: React.FC = () => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const { login, loading } = useAuth();
  const { mode, toggleTheme } = useThemeMode();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await login(email, password);
    if (result.success) navigate("/");
    else alert("Login yoki parolda xato: " + (result.error || ""));
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        bgcolor: mode === "dark" ? "#0b0b0b" : "#f0f4f8",
        transition: "all 0.3s ease",
        position: "relative",
        p: 2,
      }}
    >
      {/* Theme Toggle */}
      <Box sx={{ position: "absolute", top: 20, right: 20 }}>
        <IconButton onClick={toggleTheme} color="inherit">
          {mode === "dark" ? <Brightness7Icon sx={{ color: "#fff" }} /> : <Brightness4Icon />}
        </IconButton>
      </Box>

      {/* Login Box */}
      <Box
        sx={{
          width: "100%",
          maxWidth: 420,
          p: 5,
          borderRadius: 3,
          bgcolor: mode === "dark" ? "#1f1f1f" : "#fff",
          boxShadow: mode === "dark"
            ? "0 8px 30px rgba(0,0,0,0.6)"
            : "0 8px 30px rgba(0,123,255,0.15)",
          transition: "all 0.3s ease",
          textAlign: "center",
        }}
      >
        <Typography variant="h4" fontWeight="bold" mb={1} color={mode === "dark" ? "#fff" : "#222"}>
          Xush kelibsiz 🤚🏻
        </Typography>
        <Typography variant="body2" mb={3} color={mode === "dark" ? "#aaa" : "#555"}>
          Hisobingizga kirish uchun email va parolni kiriting
        </Typography>

        <form onSubmit={handleSubmit}>
          <TextField
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            fullWidth
            variant="outlined"
            margin="normal"
            InputProps={{
              sx: {
                bgcolor: mode === "dark" ? "#2a2a2a" : "#f9f9f9",
                color: mode === "dark" ? "#fff" : "#000",
              },
            }}
          />
          <TextField
            label="Parol"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            fullWidth
            variant="outlined"
            margin="normal"
            InputProps={{
              sx: {
                bgcolor: mode === "dark" ? "#2a2a2a" : "#f9f9f9",
                color: mode === "dark" ? "#fff" : "#000",
              },
            }}
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{
              mt: 3,
              py: 1.5,
              fontWeight: "bold",
              fontSize: 16,
              borderRadius: 2,
              bgcolor: mode === "dark" ? "linear-gradient(90deg, #ff8a00, #e52e71)" : "#1976d2",
              color: mode === "dark" ? "#fff" : "#fff",
              transition: "all 0.3s ease",
              "&:hover": {
                transform: "scale(1.05)",
                boxShadow: mode === "dark"
                  ? "0 6px 20px rgba(229,46,113,0.6)"
                  : "0 6px 20px rgba(25,118,210,0.5)",
              },
            }}
            disabled={loading}
          >
            {loading ? "Yuklanmoqda..." : "Kirish"}
          </Button>
        </form>
      </Box>
    </Box>
  );
};

export default Login;
