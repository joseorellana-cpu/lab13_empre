// Traduce un error de Axios a un mensaje especifico para la UI.
export function getErrorMessage(error) {
  if (!error) return "Error desconocido";
  // Sin respuesta del servidor / servidor apagado / CORS bloqueado
  if (!error.response) {
    return "No se pudo conectar con el servidor. Verifica que el backend este corriendo y la configuracion de CORS.";
  }
  const status = error.response.status;
  if (status === 400) {
    const data = error.response.data;
    if (data && typeof data === "object") {
      // Mostrar el mensaje que devuelve la API por campo
      const fieldMessages = Object.entries(data)
        .map(([field, msgs]) => {
          const text = Array.isArray(msgs) ? msgs.join(" ") : String(msgs);
          return `${field}: ${text}`;
        })
        .join(" | ");
      if (fieldMessages) return fieldMessages;
    }
    return "Datos invalidos. Revisa los campos del formulario.";
  }
  if (status === 404) return "Recurso no encontrado";
  if (status === 500) return "Error interno del servidor";
  return `Error del servidor (${status})`;
}

// Extrae los errores por campo devueltos por la API (para mostrar junto al input).
export function getFieldErrors(error) {
  const out = {};
  if (error && error.response && error.response.status === 400) {
    const data = error.response.data;
    if (data && typeof data === "object") {
      for (const [field, msgs] of Object.entries(data)) {
        out[field] = Array.isArray(msgs) ? msgs.join(" ") : String(msgs);
      }
    }
  }
  return out;
}
