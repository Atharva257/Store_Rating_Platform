import {
  useState,
  useEffect,
} from "react";

import {
  Box,
  Typography,
  Card,
  CardContent,
} from "@mui/material";

import Navbar from "../../components/Navbar";

import api from "../../api/axios";

import OwnerRatingTable from "../../components/tables/OwnerRatingTable";

const Dashboard = () => {

  const [average,
    setAverage] =
    useState(0);

  const [storeName,
    setStoreName] =
    useState("");

  const [ratings,
    setRatings] =
    useState([]);

  useEffect(() => {

    fetchDashboard();

    fetchRatings();

  }, []);

  const fetchDashboard =
    async () => {

    try {

      const res =
        await api.get(
          "/owner/dashboard"
        );

      setAverage(
        res.data.data
          .averageRating
      );

      setStoreName(
        res.data.data
          .storeName
      );

    } catch (
      error
    ) {
      console.log(
        error
      );
    }

  };

  const fetchRatings =
    async () => {

    try {

      const res =
        await api.get(
          "/owner/ratings"
        );

      setRatings(
        res.data.data
      );

    } catch (
      error
    ) {
      console.log(
        error
      );
    }

  };

  return (
    <>
      <Navbar />

      <Box p={4}>

        <Typography
          variant="h4"
          mb={3}
        >
          Owner Dashboard
        </Typography>

        <Card
          elevation={0}
          sx={{
            border:
              "1px solid #E2E8F0",
            borderRadius: 3,
            mb: 4,
          }}
        >

          <CardContent>

            <Typography
              color="text.secondary"
            >
              Average Rating
            </Typography>

            <Typography
              variant="h4"
              mt={1}
            >
              {Number(
                average
              ).toFixed(1)}
              ⭐
            </Typography>

            <Typography
              mt={1}
              color="text.secondary"
            >
              {storeName}
            </Typography>

          </CardContent>

        </Card>

        <Typography
          variant="h6"
          mb={2}
        >
          Users Who Rated
        </Typography>

        <OwnerRatingTable
          ratings={
            ratings
          }
        />

      </Box>

    </>
  );
};

export default Dashboard;