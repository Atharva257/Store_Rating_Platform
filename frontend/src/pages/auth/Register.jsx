import {
  useState
} from "react";

import {
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Box
} from "@mui/material";

import {
  Link,
  useNavigate
} from "react-router-dom";

import api from "../../api/axios";

const Register = () => {

  const navigate =
    useNavigate();

  const [form,
    setForm] = useState({
      name: "",
      email: "",
      address: "",
      password: ""
    });

  const handleChange = (
    e
  ) => {

    setForm({
      ...form,
      [e.target.name]:
        e.target.value
    });

  };

  const handleSubmit =
    async (e) => {

    e.preventDefault();

    try {

      await api.post(
        "/auth/register",
        form
      );

      alert(
        "Registration Successful"
      );

      navigate(
        "/login"
      );

    } catch (error) {

      alert(
        error.response?.data
          ?.message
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
        width: 500
      }}>
        <CardContent>

          <Typography
            variant="h5"
          >
            Register
          </Typography>

          <form
            onSubmit={
              handleSubmit
            }
          >

            <TextField
              fullWidth
              margin="normal"
              label="Name"
              name="name"
              onChange={
                handleChange
              }
            />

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
              label="Address"
              name="address"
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
              Register
            </Button>

          </form>

          <Typography
            mt={2}
          >
            Already have an account?{" "}
            <Link
              to="/login"
            >
              Login
            </Link>
          </Typography>

        </CardContent>
      </Card>

    </Box>
  );
};

export default Register;