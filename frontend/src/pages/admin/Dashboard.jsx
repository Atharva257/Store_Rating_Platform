import {
  Grid,
  Box,
  Typography,
  Button,
  Card,
  CardContent,
} from "@mui/material";

import PeopleIcon from "@mui/icons-material/People";
import StoreIcon from "@mui/icons-material/Store";
import StarIcon from "@mui/icons-material/Star";

import {
  useEffect,
  useState,
} from "react";

import { useNavigate } from "react-router-dom";

import api from "../../api/axios";

import AdminLayout from "../../layouts/AdminLayout";

import StatCard from "../../components/cards/StatCard";

const Dashboard = () => {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    totalUsers: 0,
    totalStores: 0,
    totalRatings: 0,
  });

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await api.get(
        "/admin/dashboard"
      );

      setStats(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <AdminLayout>

      <Typography
        variant="h4"
        fontWeight={600}
        mb={1}
      >
        Dashboard
      </Typography>

      <Typography
        color="text.secondary"
        mb={4}
      >
        Welcome back. Here's an overview of your platform.
      </Typography>

      <Grid
        container
        spacing={3}
      >
        <Grid
          item
          xs={12}
          md={4}
        >
          <StatCard
            title="Total Users"
            value={stats.totalUsers}
            icon={
              <PeopleIcon
                sx={{
                  fontSize: 40,
                  color: "#2563EB",
                }}
              />
            }
          />
        </Grid>

        <Grid
          item
          xs={12}
          md={4}
        >
          <StatCard
            title="Total Stores"
            value={stats.totalStores}
            icon={
              <StoreIcon
                sx={{
                  fontSize: 40,
                  color: "#2563EB",
                }}
              />
            }
          />
        </Grid>

        <Grid
          item
          xs={12}
          md={4}
        >
          <StatCard
            title="Total Ratings"
            value={stats.totalRatings}
            icon={
              <StarIcon
                sx={{
                  fontSize: 40,
                  color: "#2563EB",
                }}
              />
            }
          />
        </Grid>
      </Grid>

      <Box mt={5}>
        <Typography
          variant="h6"
          mb={2}
        >
          Quick Actions
        </Typography>

        <Box
          display="flex"
          gap={2}
        >
          <Button
            variant="contained"
            onClick={() =>
              navigate("/admin/users")
            }
          >
            Manage Users
          </Button>

          <Button
            variant="outlined"
            onClick={() =>
              navigate("/admin/stores")
            }
          >
            Manage Stores
          </Button>
        </Box>
      </Box>

      <Box mt={5}>
        <Card
          elevation={0}
          sx={{
            border:
              "1px solid #E2E8F0",
            borderRadius: 3,
          }}
        >
          <CardContent>
            <Typography
              variant="h6"
              gutterBottom
            >
              Platform Summary
            </Typography>

            <Typography
              color="text.secondary"
            >
              The platform currently has{" "}
              <strong>
                {stats.totalUsers}
              </strong>{" "}
              users,{" "}
              <strong>
                {stats.totalStores}
              </strong>{" "}
              stores and{" "}
              <strong>
                {stats.totalRatings}
              </strong>{" "}
              submitted ratings.
            </Typography>
          </CardContent>
        </Card>
      </Box>

    </AdminLayout>
  );
};

export default Dashboard;