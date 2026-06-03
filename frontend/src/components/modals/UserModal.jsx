import {
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  MenuItem,
  Button,
} from "@mui/material";

import { useState } from "react";

import api from "../../api/axios";

const UserModal = ({
  open,
  handleClose,
  refresh,
}) => {

  const [form,
    setForm] =
    useState({
      name: "",
      email: "",
      address: "",
      password: "",
      role: "USER",
    });

  const handleSubmit =
    async () => {

    try {

      await api.post(
        "/admin/users",
        form
      );

      refresh();

      handleClose();

    } catch (error) {

      console.log(error);

    }

  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
    >

      <DialogTitle>
        Create User
      </DialogTitle>

      <DialogContent>

        <TextField
          fullWidth
          margin="normal"
          label="Name"
          onChange={(e) =>
            setForm({
              ...form,
              name:
                e.target.value,
            })
          }
        />

        <TextField
          fullWidth
          margin="normal"
          label="Email"
          onChange={(e) =>
            setForm({
              ...form,
              email:
                e.target.value,
            })
          }
        />

        <TextField
          fullWidth
          margin="normal"
          label="Address"
          onChange={(e) =>
            setForm({
              ...form,
              address:
                e.target.value,
            })
          }
        />

        <TextField
          fullWidth
          margin="normal"
          label="Password"
          type="password"
          onChange={(e) =>
            setForm({
              ...form,
              password:
                e.target.value,
            })
          }
        />

        <TextField
          select
          fullWidth
          margin="normal"
          value={form.role}
          onChange={(e) =>
            setForm({
              ...form,
              role:
                e.target.value,
            })
          }
        >
          <MenuItem value="USER">
            USER
          </MenuItem>

          <MenuItem value="OWNER">
            OWNER
          </MenuItem>

          <MenuItem value="ADMIN">
            ADMIN
          </MenuItem>

        </TextField>

        <Button
          sx={{ mt: 2 }}
          variant="contained"
          onClick={
            handleSubmit
          }
        >
          Create User
        </Button>

      </DialogContent>

    </Dialog>
  );
};

export default UserModal;