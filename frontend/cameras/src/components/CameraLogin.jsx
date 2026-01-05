import {
  Box,
  Typography,
  Button
} from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import VideocamOffIcon from "@mui/icons-material/VideocamOff";

export default function CameraLogin({
  lastImage,
  cameraName = "Última cámara"
}) {
  const hasImage = Boolean(lastImage);

  return (
    <Box
      sx={{
        border: "1px solid #e0e0e0",
        borderRadius: 2,
        padding: 2,
        marginBottom: 3,
        display: "flex",
        gap: 2,
        alignItems: "center",
        backgroundColor: "#fafafa"
      }}
    >
      {/* IMAGEN */}
      <Box
        sx={{
          width: 220,
          height: 140,
          borderRadius: 1,
          overflow: "hidden",
          border: "1px solid #ccc",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#000"
        }}
      >
        {hasImage ? (
          <img
            src={lastImage}
            alt="Última captura"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover"
            }}
          />
        ) : (
          <VideocamOffIcon
            sx={{ color: "#fff", fontSize: 48 }}
          />
        )}
      </Box>

      {/* INFO */}
      <Box sx={{ flex: 1 }}>
        <Typography variant="subtitle1" fontWeight={600}>
          {cameraName}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mb: 1 }}
        >
          Última imagen disponible
        </Typography>

        <Button
          variant="contained"
          startIcon={<PlayArrowIcon />}
          disabled
        >
          Ingresar
        </Button>
      </Box>
    </Box>
  );
}
