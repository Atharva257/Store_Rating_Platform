import {
  Button,
  Typography,
  TextField,
  Stack,
} from "@mui/material";

import {
  useState,
  useEffect,
} from "react";

import api from "../../api/axios";

import AdminLayout from "../../layouts/AdminLayout";

import StoreTable from "../../components/tables/StoreTable";

import StoreModal from "../../components/modals/StoreModal";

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

  useEffect(() => {

    fetchStores();

  }, []);

  const fetchStores =
    async () => {

    const res =
      await api.get(
        "/admin/stores"
      );

    setStores(
      res.data.data
    );

  };

  return (
    <AdminLayout>

      <Stack
        direction="row"
        justifyContent="space-between"
        mb={3}
      >

        <Typography
          variant="h5"
        >
          Stores
        </Typography>

        <Button
          variant="contained"
          onClick={() =>
            setOpen(true)
          }
        >
          Add Store
        </Button>

      </Stack>

      <TextField
        fullWidth
        sx={{ mb: 3 }}
        placeholder="Search Store"
        value={search}
        onChange={(e) =>
          setSearch(
            e.target.value
          )
        }
      />

      <StoreTable
        stores={stores.filter(
          (store) =>
            store.name
              .toLowerCase()
              .includes(
                search.toLowerCase()
              )
        )}
      />

      <StoreModal
        open={open}
        handleClose={() =>
          setOpen(false)
        }
        refresh={
          fetchStores
        }
      />

    </AdminLayout>
  );
};

export default Stores;