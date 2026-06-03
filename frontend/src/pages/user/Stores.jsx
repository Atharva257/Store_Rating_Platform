import {
  Typography,
  TextField,
  Box,
} from "@mui/material";

import {
  useState,
  useEffect,
} from "react";

import api from "../../api/axios";

import Navbar from "../../components/Navbar";

import UserStoreTable from "../../components/tables/UserStoreTable";

import RatingModal from "../../components/modals/RatingModal";

const Stores = () => {

  const [stores,
    setStores] =
    useState([]);

  const [search,
    setSearch] =
    useState("");

  const [open,
    setOpen] =
    useState(false);

  const [selectedStore,
    setSelectedStore] =
    useState(null);

  useEffect(() => {

    fetchStores();

  }, []);

  const fetchStores =
    async () => {

    try {

      const res =
        await api.get(
          "/user/stores"
        );

      setStores(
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

  const openModal =
    (store) => {

    setSelectedStore(
      store
    );

    setOpen(true);

  };

  return (
    <>
      <Navbar />

      <Box p={4}>

        <Typography
          variant="h4"
          mb={3}
        >
          Store Directory
        </Typography>

        <TextField
          fullWidth
          placeholder="Search Stores"
          sx={{ mb: 3 }}
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
        />

        <UserStoreTable
          stores={stores.filter(
            (store) =>
              store.name
                .toLowerCase()
                .includes(
                  search.toLowerCase()
                )
          )}
          openModal={
            openModal
          }
        />

        {selectedStore && (
          <RatingModal
            open={open}
            handleClose={() =>
              setOpen(false)
            }
            store={
              selectedStore
            }
            refresh={
              fetchStores
            }
          />
        )}

      </Box>
    </>
  );
};

export default Stores;