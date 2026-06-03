import {
  Dialog,
  DialogTitle,
  DialogContent,
  Button,
  Box,
  Rating,
} from "@mui/material";

import { useState } from "react";

import { useEffect } from "react";

import api from "../../api/axios";

const RatingModal = ({
  open,
  handleClose,
  store,
  refresh,
}) => {

  const [rating,
    setRating] =
    useState(
      store?.userRating || 0
    );

    useEffect(() => {
    setRating(
      store?.userRating || 0
    );
  }, [store]);

  const handleSubmit =
    async () => {

    try {

      if (
        store.userRating
      ) {

        await api.put(
          `/user/rating/${store.id}`,
          {
            rating
          }
        );

      } else {

        await api.post(
          "/user/rating",
          {
            storeId:
              store.id,
            rating
          }
        );

      }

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
    >

      <DialogTitle>
        Rate Store
      </DialogTitle>

      <DialogContent>

        <Box
          display="flex"
          justifyContent="center"
          py={3}
        >

          <Rating
            value={rating}
            onChange={(
              event,
              newValue
            ) =>
              setRating(
                newValue
              )
            }
          />

        </Box>

        <Button
          fullWidth
          variant="contained"
          onClick={
            handleSubmit
          }
        >
          Submit
        </Button>

      </DialogContent>

    </Dialog>
  );
};

export default RatingModal;