import {
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  Button,
  MenuItem,
} from "@mui/material";

import {
  useState,
  useEffect,
} from "react";

import api from "../../api/axios";

const StoreModal = ({
  open,
  handleClose,
  refresh,
}) => {

  const [owners,
    setOwners] =
    useState([]);

  const [form,
    setForm] =
    useState({
      name: "",
      email: "",
      address: "",
      ownerId: "",
    });

  useEffect(() => {

    if (open) {
      fetchOwners();
    }

  }, [open]);

  const fetchOwners =
    async () => {

    const res =
      await api.get(
        "/admin/owners"
      );

    setOwners(
      res.data.data
    );

  };

  const handleSubmit =
    async () => {

    try {

      await api.post(
        "/admin/stores",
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
        Create Store
      </DialogTitle>

      <DialogContent>

        <TextField
          fullWidth
          margin="normal"
          label="Store Name"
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
          label="Store Email"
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
          select
          fullWidth
          margin="normal"
          value={
            form.ownerId
          }
          onChange={(e) =>
            setForm({
              ...form,
              ownerId:
                e.target.value,
            })
          }
        >

          {owners.map(
            (owner) => (
              <MenuItem
                key={
                  owner.id
                }
                value={
                  owner.id
                }
              >
                {owner.name}
              </MenuItem>
            )
          )}

        </TextField>

        <Button
          sx={{ mt: 2 }}
          variant="contained"
          onClick={
            handleSubmit
          }
        >
          Create Store
        </Button>

      </DialogContent>

    </Dialog>
  );
};

export default StoreModal;