import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
} from "@mui/material";

const UserStoreTable = ({
  stores,
  openModal,
}) => {

  return (
    <TableContainer component={Paper}>
      <Table>

        <TableHead>

          <TableRow>

            <TableCell>
              Store Name
            </TableCell>

            <TableCell>
              Address
            </TableCell>

            <TableCell>
              Rating
            </TableCell>

            <TableCell>
              My Rating
            </TableCell>

            <TableCell>
              Action
            </TableCell>

          </TableRow>

        </TableHead>

        <TableBody>

          {stores.map(
            (store) => (

              <TableRow
                key={
                  store.id
                }
              >

                <TableCell>
                  {store.name}
                </TableCell>

                <TableCell>
                  {
                    store.address
                  }
                </TableCell>

                <TableCell>
                  {Number(
                    store.overallRating
                  ).toFixed(1)}
                </TableCell>

                <TableCell>
                  {
                    store.userRating ||
                    "-"
                  }
                </TableCell>

                <TableCell>

                  <Button
                    size="small"
                    variant="outlined"
                    onClick={() =>
                      openModal(
                        store
                      )
                    }
                  >
                    {store.userRating
                      ? "Edit"
                      : "Rate"}
                  </Button>

                </TableCell>

              </TableRow>

            )
          )}

        </TableBody>

      </Table>
    </TableContainer>
  );
};

export default UserStoreTable;