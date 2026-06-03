import {
  Button,
  TextField,
  Stack,
  Typography,
} from "@mui/material";

import {
  useEffect,
  useState,
} from "react";

import api from "../../api/axios";

import AdminLayout from "../../layouts/AdminLayout";

import UserTable from "../../components/tables/UserTable";

import UserModal from "../../components/modals/UserModal";

const Users = () => {

  const [users,
    setUsers] =
    useState([]);

  const [search,
    setSearch] =
    useState("");

  const [open,
    setOpen] =
    useState(false);

  useEffect(() => {

    fetchUsers();

  }, []);

  const fetchUsers =
    async () => {

    const res =
      await api.get(
        "/admin/users"
      );

    setUsers(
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
          Users
        </Typography>

        <Button
          variant="contained"
          onClick={() =>
            setOpen(true)
          }
        >
          Add User
        </Button>

      </Stack>

      <TextField
        fullWidth
        placeholder="Search Users"
        sx={{ mb: 3 }}
        value={search}
        onChange={(e) =>
          setSearch(
            e.target.value
          )
        }
      />

      <UserTable
        users={users.filter(
          (user) =>
            user.name
              .toLowerCase()
              .includes(
                search.toLowerCase()
              )
        )}
      />

      <UserModal
        open={open}
        handleClose={() =>
          setOpen(false)
        }
        refresh={
          fetchUsers
        }
      />

    </AdminLayout>
  );
};

export default Users;