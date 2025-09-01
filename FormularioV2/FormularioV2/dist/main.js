import { validatedString, validatedTelefono, validatedEmail } from "./validated.js";
import { modalAlerta, agregarEstudiante } from "./pintar.js";

const btnEnviar = document.querySelector("#btnEnviar");

btnEnviar.addEventListener("click", (e) => {
  e.preventDefault();

  const nombre = document.querySelector("#name").value.trim();
  const apellido = document.querySelector("#lastName").value.trim();
  const correo = document.querySelector("#mail").value.trim();
  const telefono = document.querySelector("#telephone").value.trim();
  const mensaje = document.querySelector("#fm_contact").value.trim();

  if (!validatedString(nombre)) {
    modalAlerta("Error en el formato del nombre", "");
    return;
  }
  if (!validatedString(apellido)) {
    modalAlerta("Error en el formato del apellido", "");
    return;
  }
  if (!validatedEmail(correo)) {
    modalAlerta("Error en el formato del correo", "");
    return;
  }
  if (!validatedTelefono(telefono)) {
    modalAlerta("Error en el formato del teléfono", "");
    return;
  }
  if (!validatedString(mensaje)) {
    modalAlerta("Error: asegúrese de escribir un mensaje válido", "");
    return;
  }

  agregarEstudiante(nombre, apellido, correo, telefono, mensaje);


});
