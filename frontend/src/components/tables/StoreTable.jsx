import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";

const StoreTable = ({ stores }) => {
  return (
    <TableContainer component={Paper}>
      <Table>

        <TableHead>

          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Address</TableCell>
            <TableCell>Rating</TableCell>
          </TableRow>

        </TableHead>

        <TableBody>

          {stores.map((store) => (

            <TableRow key={store.id}>

              <TableCell>
                {store.name}
              </TableCell>

              <TableCell>
                {store.email}
              </TableCell>

              <TableCell>
                {store.address}
              </TableCell>

              <TableCell>
                {Number(
                  store.rating || 0
                ).toFixed(1)}
              </TableCell>

            </TableRow>

          ))}

        </TableBody>

      </Table>
    </TableContainer>
  );
};

export default StoreTable;