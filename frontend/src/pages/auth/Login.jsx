import {
  useState
} from "react";

import {
  TextField,
  Button,
  Card,
  CardContent,
  Typography,
  Box,
} from "@mui/material";

import {
  useNavigate,
  Link
} from "react-router-dom";

import api from "../../api/axios";

import { useAuth } from "../../hooks/useAuth";

const Login = () => {

  const navigate =
    useNavigate();

  const { login } =
    useAuth();

  const [form,
    setForm] = useState({
      email: "",
      password: "",
    });

  const handleChange = (
    e
  ) => {

    setForm({
      ...form,
      [e.target.name]:
        e.target.value,
    });

  };

  const handleSubmit =
    async (e) => {

    e.preventDefault();

    try {

      const res =
        await api.post(
          "/auth/login",
          form
        );

      login(
        res.data.token,
        res.data.user
      );

      switch (
        res.data.user.role
      ) {

        case "ADMIN":
          navigate(
            "/admin"
          );
          break;

        case "OWNER":
          navigate(
            "/owner"
          );
          break;

        default:
          navigate(
            "/stores"
          );
      }

    } catch (error) {

      alert(
        error.response?.data
          ?.message ||
        "Login failed"
      );

    }

  };

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
    >
      <Card sx={{
        width: 400
      }}>
        <CardContent>

          <Typography
            variant="h5"
            gutterBottom
          >
            Login
          </Typography>

          <form
            onSubmit={
              handleSubmit
            }
          >

            <TextField
              fullWidth
              margin="normal"
              label="Email"
              name="email"
              onChange={
                handleChange
              }
            />

            <TextField
              fullWidth
              margin="normal"
              label="Password"
              type="password"
              name="password"
              onChange={
                handleChange
              }
            />

            <Button
              fullWidth
              variant="contained"
              type="submit"
              sx={{ mt: 2 }}
            >
              Login
            </Button>

          </form>

          <Typography
            mt={2}
          >
            New user?{" "}
            <Link
              to="/register"
            >
              Register
            </Link>
          </Typography>

        </CardContent>
      </Card>
    </Box>
  );
};

export default Login;