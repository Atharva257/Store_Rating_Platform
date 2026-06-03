import {
  Card,
  CardContent,
  Typography,
  Box,
} from "@mui/material";

const StatCard = ({
  title,
  value,
  icon,
}) => {
  return (
    <Card
      elevation={0}
      sx={{
        border: "1px solid #E2E8F0",
        borderRadius: 3,
      }}
    >
      <CardContent>

        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
        >

          <Box>

            <Typography
              variant="body2"
              color="text.secondary"
            >
              {title}
            </Typography>

            <Typography
              variant="h4"
              sx={{
                mt: 1,
                fontWeight: 600,
              }}
            >
              {value}
            </Typography>

          </Box>

          <Box>
            {icon}
          </Box>

        </Box>

      </CardContent>
    </Card>
  );
};

export default StatCard;