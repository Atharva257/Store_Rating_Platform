import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";

const OwnerRatingTable = ({
  ratings,
}) => {

  return (
    <TableContainer
      component={Paper}
    >
      <Table>

        <TableHead>

          <TableRow>

            <TableCell>
              User
            </TableCell>

            <TableCell>
              Email
            </TableCell>

            <TableCell>
              Rating
            </TableCell>

          </TableRow>

        </TableHead>

        <TableBody>

          {ratings.map(
            (rating) => (

              <TableRow
                key={rating.id}
              >

                <TableCell>
                  {
                    rating.User
                      ?.name
                  }
                </TableCell>

                <TableCell>
                  {
                    rating.User
                      ?.email
                  }
                </TableCell>

                <TableCell>
                  {
                    rating.rating
                  }
                </TableCell>

              </TableRow>

            )
          )}

        </TableBody>

      </Table>
    </TableContainer>
  );
};

export default OwnerRatingTable;