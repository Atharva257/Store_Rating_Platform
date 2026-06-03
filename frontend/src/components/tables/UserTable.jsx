import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";

const UserTable = ({ users }) => {
  return (
    <TableContainer component={Paper}>
      <Table>

        <TableHead>

          <TableRow>

            <TableCell>Name</TableCell>

            <TableCell>Email</TableCell>

            <TableCell>Address</TableCell>

            <TableCell>Role</TableCell>

          </TableRow>

        </TableHead>

        <TableBody>

          {users.map((user) => (
            <TableRow key={user.id}>

              <TableCell>
                {user.name}
              </TableCell>

              <TableCell>
                {user.email}
              </TableCell>

              <TableCell>
                {user.address}
              </TableCell>

              <TableCell>
                {user.role}
              </TableCell>

            </TableRow>
          ))}

        </TableBody>

      </Table>
    </TableContainer>
  );
};

export default UserTable;