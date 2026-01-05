import AddIcon from "@mui/icons-material/Add";
import { Box, Typography } from "@mui/material";

export default function AddCameraButton({ onClick }) {
  return (
    <Box
      onClick={onClick}
      sx={{
        border: "2px dashed #1976d2",
        borderRadius: 2,
        height: 160,
        width: 280,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        cursor: "pointer",
        transition: "0.5s",
        "&:hover": {
          backgroundColor: "#e3f2fd"
        }
      }}
    >
      <AddIcon sx={{ fontSize: 50, color: "#1976d2" }} />
      <Typography color="primary" fontWeight={600}>
        Añadir cámara
      </Typography>
    </Box>
  );
}
