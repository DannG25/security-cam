import {
  Modal,
  Box,
  Typography,
  IconButton,
  TextField,
  Button,
  MenuItem,
  Stack,
  Alert,
  CircularProgress
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import WifiTetheringIcon from "@mui/icons-material/WifiTethering";
import LinkIcon from "@mui/icons-material/Link";
import CancelIcon from "@mui/icons-material/Cancel";

import { useState } from "react";

export default function CameraFormModal({ open, onClose }) {
  const [form, setForm] = useState({
    ip: "",
    port: "",
    resolution: "1280x720",
    protocol: "rtsp",
    user: "",
    password: ""
  });

  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState(null); // success | error | null

  const handleChange = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
  };

  // 🔍 SIMULACIÓN prueba conexión
  const handleTestConnection = async () => {
    setTesting(true);
    setTestResult(null);

    // 🔧 aquí luego irá el backend real
    setTimeout(() => {
      if (form.ip && form.port) {
        setTestResult("success");
      } else {
        setTestResult("error");
      }
      setTesting(false);
    }, 1500);
  };

  const handleConnect = () => {
    console.log("Conectar cámara con config:", form);
    onClose();
  };

  const handleClose = () => {
    setForm({
      ip: "",
      port: "",
      resolution: "1280x720",
      protocol: "rtsp",
      user: "",
      password: ""
    });
    setTestResult(null);
    onClose();
  };

  return (
    <Modal open={open} onClose={handleClose}>
      <Box sx={styles.modal}>
        {/* HEADER */}
        <Box sx={styles.header}>
          <Typography variant="h6">Conexión manual de cámara</Typography>
          <IconButton onClick={handleClose}>
            <CloseIcon />
          </IconButton>
        </Box>

        {/* FORM */}
        <Stack spacing={1.5}>
          <TextField
            label="IP de la cámara"
            placeholder="192.168.1.10"
            value={form.ip}
            onChange={handleChange("ip")}
            fullWidth
          />

          <TextField
            label="Puerto"
            placeholder="554"
            value={form.port}
            onChange={handleChange("port")}
            fullWidth
          />

          <TextField
            select
            label="Protocolo"
            value={form.protocol}
            onChange={handleChange("protocol")}
            fullWidth
          >
            <MenuItem value="rtsp">RTSP</MenuItem>
            <MenuItem value="http">HTTP</MenuItem>
          </TextField>

          <TextField
            select
            label="Resolución"
            value={form.resolution}
            onChange={handleChange("resolution")}
            fullWidth
          >
            <MenuItem value="640x480">640x480</MenuItem>
            <MenuItem value="1280x720">1280x720 (HD)</MenuItem>
            <MenuItem value="1920x1080">1920x1080 (Full HD)</MenuItem>
          </TextField>

          <TextField
            label="Usuario (opcional)"
            value={form.user}
            onChange={handleChange("user")}
            fullWidth
          />

          <TextField
            label="Contraseña (opcional)"
            type="password"
            value={form.password}
            onChange={handleChange("password")}
            fullWidth
          />

          {/* BOTÓN PROBAR */}
          <Button
            variant="outlined"
            startIcon={
              testing ? <CircularProgress size={18} /> : <WifiTetheringIcon />
            }
            onClick={handleTestConnection}
            disabled={testing}
          >
            Probar conexión
          </Button>

          {/* RESULTADO */}
          {testResult === "success" && (
            <Alert severity="success">Conexión exitosa</Alert>
          )}
          {testResult === "error" && (
            <Alert severity="error">No se pudo conectar a la cámara</Alert>
          )}
        </Stack>

        {/* FOOTER BOTONES */}
        <Box sx={styles.footer}>
          <Button
            variant="contained"
            startIcon={<LinkIcon />}
            disabled={testResult !== "success"}
            onClick={handleConnect}
          >
            Conectar
          </Button>

          <Button
            variant="outlined"
            color="error"
            startIcon={<CancelIcon />}
            onClick={handleClose}
          >
            Cerrar
          </Button>
        </Box>
      </Box>
    </Modal>
  );
}

const styles = {
  modal: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    backgroundColor: "#fff",
    padding: 3,
    borderRadius: 2,
    width: 420
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 2
  },
  footer: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: 3
  }
};
