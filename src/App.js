// Usar useState para controlar inputs + Validaciones dinámicas + Página extra

import React, { useState } from "react"; // Importar useState
import "./App.css";

// Componente del Formulario
function FormularioRegistro({ onRegistro }) {
  // useState para controlar los inputs
  const [formData, setFormData] = useState({
    nombre: "",
    correo: "",
    contraseña: "",
  });

  // useState para manejar errores
  const [errores, setErrores] = useState({});
  const [mostrarErrores, setMostrarErrores] = useState({});

  // Función de validación en tiempo real
  const validarCampo = (campo, valor) => {
    let error = "";

    switch (campo) {
      case "nombre":
        if (valor.trim().length < 2) {
          error = "El nombre debe tener al menos 2 caracteres";
        }
        break;
      case "correo":
        // Validar formato de correo con regex
        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regexEmail.test(valor)) {
          error = "Por favor ingresa un correo válido";
        }
        break;
      case "contraseña":
        // Validar contraseña 8+ caracteres
        if (valor.length < 8) {
          error = "La contraseña debe tener al menos 8 caracteres";
        }
        break;
      default:
        break;
    }

    return error;
  };

  // Manejar cambios en inputs
  const manejarCambio = (e) => {
    const { name, value } = e.target;

    // Actualizar el valor
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Validar en tiempo real
    const error = validarCampo(name, value);
    setErrores((prev) => ({
      ...prev,
      [name]: error,
    }));

    // Mostrar error si ya interactuó
    if (mostrarErrores[name] || value.length > 0) {
      setMostrarErrores((prev) => ({
        ...prev,
        [name]: true,
      }));
    }
  };

  // Manejar envío del formulario
  const manejarSubmit = (e) => {
    e.preventDefault();

    // Validar todos los campos
    const nuevosErrores = {};
    const nuevosMostrarErrores = {};

    Object.keys(formData).forEach((campo) => {
      const error = validarCampo(campo, formData[campo]);
      nuevosErrores[campo] = error;
      nuevosMostrarErrores[campo] = true;
    });

    setErrores(nuevosErrores);
    setMostrarErrores(nuevosMostrarErrores);

    // Si no hay errores, registrar usuario
    const hayErrores = Object.values(nuevosErrores).some(
      (error) => error !== ""
    );

    if (!hayErrores) {
      onRegistro(formData);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-4">
          <div className="card shadow-lg animate-card">
            <div className="card-body p-4">
              <h1 className="card-title text-center mb-4 text-primary">
                <i className="fas fa-user-plus me-2"></i>
                Registro de Usuario
              </h1>

              <form onSubmit={manejarSubmit}>
                {/* Campo Nombre con validación */}
                <div className="mb-3">
                  <label htmlFor="nombre" className="form-label">
                    <i className="fas fa-user me-2"></i>
                    Nombre:
                  </label>
                  <input
                    type="text"
                    className={`form-control animate-input ${
                      errores.nombre && mostrarErrores.nombre
                        ? "is-invalid"
                        : !errores.nombre && formData.nombre
                        ? "is-valid"
                        : ""
                    }`}
                    id="nombre"
                    name="nombre"
                    value={formData.nombre} // ← Valor controlado
                    onChange={manejarCambio} // ← Manejar cambio
                    placeholder="Ingresa tu nombre completo"
                  />
                  {/* Mensaje de error dinámico */}
                  {errores.nombre && mostrarErrores.nombre && (
                    <div className="invalid-feedback error-shake">
                      {errores.nombre}
                    </div>
                  )}
                </div>

                {/* Campo Correo con validación */}
                <div className="mb-3">
                  <label htmlFor="correo" className="form-label">
                    <i className="fas fa-envelope me-2"></i>
                    Correo:
                  </label>
                  <input
                    type="email"
                    className={`form-control animate-input ${
                      errores.correo && mostrarErrores.correo
                        ? "is-invalid"
                        : !errores.correo && formData.correo
                        ? "is-valid"
                        : ""
                    }`}
                    id="correo"
                    name="correo"
                    value={formData.correo} // ← Valor controlado
                    onChange={manejarCambio} // ← Manejar cambio
                    placeholder="ejemplo@correo.com"
                  />
                  {/* Mensaje de error dinámico */}
                  {errores.correo && mostrarErrores.correo && (
                    <div className="invalid-feedback error-shake">
                      {errores.correo}
                    </div>
                  )}
                </div>

                {/* Campo Contraseña con validación */}
                <div className="mb-4">
                  <label htmlFor="contraseña" className="form-label">
                    <i className="fas fa-lock me-2"></i>
                    Contraseña:
                  </label>
                  <input
                    type="password"
                    className={`form-control animate-input ${
                      errores.contraseña && mostrarErrores.contraseña
                        ? "is-invalid"
                        : !errores.contraseña && formData.contraseña
                        ? "is-valid"
                        : ""
                    }`}
                    id="contraseña"
                    name="contraseña"
                    value={formData.contraseña} // ← Valor controlado
                    onChange={manejarCambio} // ← Manejar cambio
                    placeholder="Mínimo 8 caracteres"
                  />
                  {/* Mensaje de error dinámico */}
                  {errores.contraseña && mostrarErrores.contraseña && (
                    <div className="invalid-feedback error-shake">
                      {errores.contraseña}
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-100 animate-btn"
                >
                  <i className="fas fa-check me-2"></i>
                  Registrarse
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Componente de Confirmación (página extra)
function ConfirmacionRegistro({ usuario, onVolver }) {
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-lg animate-success">
            <div className="card-body p-5 text-center">
              {/* Icono animado */}
              <div className="mb-4">
                <i
                  className="fas fa-check-circle text-success animate-check"
                  style={{ fontSize: "5rem" }}
                ></i>
              </div>

              {/* Título */}
              <h2 className="text-success mb-4">¡Registro Exitoso!</h2>

              {/* Información del usuario */}
              <div className="alert alert-success animate-info">
                <h5>Bienvenido, {usuario.nombre}!</h5>
                <p className="mb-2">
                  <i className="fas fa-envelope me-2"></i>
                  Tu correo: {usuario.correo}
                </p>
                <p className="mb-0 text-muted">
                  Tu cuenta ha sido creada exitosamente.
                </p>
              </div>

              {/* Botones */}
              <div className="mt-4">
                <button
                  onClick={onVolver}
                  className="btn btn-outline-primary me-3 animate-btn-alt"
                >
                  <i className="fas fa-arrow-left me-2"></i>
                  Volver al Formulario
                </button>

                <button
                  onClick={() => window.location.reload()}
                  className="btn btn-success animate-btn-alt"
                >
                  <i className="fas fa-home me-2"></i>
                  Continuar
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Componente principal que maneja la navegación
function App() {
  const [paginaActual, setPaginaActual] = useState("formulario");
  const [usuarioRegistrado, setUsuarioRegistrado] = useState(null);

  const manejarRegistro = (datosUsuario) => {
    setUsuarioRegistrado(datosUsuario);
    setPaginaActual("confirmacion");
  };

  const volverAlFormulario = () => {
    setPaginaActual("formulario");
    setUsuarioRegistrado(null);
  };

  return (
    <div className="App">
      {paginaActual === "formulario" ? (
        <FormularioRegistro onRegistro={manejarRegistro} />
      ) : (
        <ConfirmacionRegistro
          usuario={usuarioRegistrado}
          onVolver={volverAlFormulario}
        />
      )}
    </div>
  );
}

export default App;

