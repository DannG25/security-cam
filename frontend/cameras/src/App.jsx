import { useState } from "react";
import AddCameraButton from "./components/AddCamera";
import AddCameraModal from "./components/CameraFormModal";
import AutoSearchCameras from "./components/AutoSearchCameras";
import CameraLogin from "./components/CameraLogin";

// import settings from "./components/settings";

export default function App() {
  const [openModal, setOpenModal] = useState(false);
  const [camera, setCamera] = useState(null);

  const handleAutoSearch = () => {
    alert("Búsqueda automática (pendiente backend)");
  };

  return (
    <div style={{ padding: 20 }}>
      <AutoSearchCameras onSearch={handleAutoSearch} />

      <section>
        <CameraLogin cameraName="Cámara Principal" lastImage={null}/>
      </section>

      <h1>Sistema de Cámaras</h1>
      <AddCameraButton onClick={() => setOpenModal(true)} />

      <AddCameraModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        onAdded={() => alert("Cámara agregada")}
      />

      <hr/>

      <button
        onClick={() =>
          setCamera({
            id: "1",
            name: "Cámara de prueba"
          })
        }
      >
        Seleccionar cámara de prueba
      </button>

    </div>
  );
}
