import { useState } from "react";
import {
  Box,
  Button,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Chip,
  CircularProgress
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import VideocamIcon from "@mui/icons-material/Videocam";

export default function AutoSearchCameras() {
  const [loading, setLoading] = useState(false);
  const [cameras, setCameras] = useState([]);

  const handleSearch = async () => {
    setLoading(true);
    setCameras([]);

    // 🔧 Simulación de búsqueda (luego backend real)
    setTimeout(() => {
      setCameras([
        {
          id: 1,
          name: "Cámara Entrada",
          model: "Hikvision DS-2CD",
          available: true
        },
        {
          id: 2,
          name: "Cámara Patio",
          model: "Dahua IPC-HDW",
          available: false
        },
        {
          id: 3,
          name: "Cámara Bodega",
          model: "Genérica ONVIF",
          available: true
        }
      ]);
      setLoading(false);
    }, 2000);
  };

  return (
    <Box
      sx={{
        border: "1px solid #e0e0e0",
        borderRadius: 2,
        padding: 2,
        marginBottom: 3,
        backgroundColor: "#fafafa"
      }}
    >
      {/* HEADER */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2
        }}
      >
        <Typography variant="subtitle1" fontWeight={600}>
          Detección automática de cámaras en la red
        </Typography>

        <Button
          variant="contained"
          startIcon={
            loading ? <CircularProgress size={18} /> : <SearchIcon />
          }
          onClick={handleSearch}
          disabled={loading}
        >
          Buscar cámaras
        </Button>
      </Box>

      {/* RESULTADOS */}
      {cameras.length > 0 && (
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>
                <strong>Cámara</strong>
              </TableCell>
              <TableCell>
                <strong>Modelo</strong>
              </TableCell>
              <TableCell>
                <strong>Estado</strong>
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {cameras.map((cam) => (
              <TableRow key={cam.id}>
                <TableCell>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <VideocamIcon color="primary" fontSize="small" />
                    {cam.name}
                  </Box>
                </TableCell>

                <TableCell>{cam.model}</TableCell>

                <TableCell>
                  {cam.available ? (
                    <Chip
                      label="Disponible"
                      color="success"
                      size="small"
                    />
                  ) : (
                    <Chip
                      label="No disponible"
                      color="error"
                      size="small"
                    />
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      {/* SIN RESULTADOS */}
      {!loading && cameras.length === 0 && (
        <Typography variant="body2" color="text.secondary">
          Presiona “Buscar cámaras” para iniciar la detección.
        </Typography>
      )}
    </Box>
  );
}
