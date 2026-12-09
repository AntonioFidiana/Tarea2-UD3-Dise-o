var totalCarrito = 0;

function anadir(nombre) {
  totalCarrito = totalCarrito + 1;
  document.getElementById('carrito').textContent = totalCarrito;
  var aviso = document.getElementById('carrito-aviso');
  if (aviso) {
    aviso.textContent = '. Se ha añadido ' + nombre + '.';
  }
}

function alternarBanner() {
  var texto = document.getElementById('banner-texto');
  var boton = document.getElementById('boton-banner');
  var pausado = texto.classList.toggle('banner__texto--pausado');
  boton.setAttribute('aria-pressed', pausado ? 'true' : 'false');
  boton.textContent = pausado ? 'Reanudar' : 'Pausar';
}

function marcarError(campo, idError, mensaje) {
  var spanError = document.getElementById(idError);
  if (mensaje) {
    campo.setAttribute('aria-invalid', 'true');
    spanError.textContent = mensaje;
  } else {
    campo.removeAttribute('aria-invalid');
    spanError.textContent = '';
  }
}

function enviar(event) {
  if (event) {
    event.preventDefault();
  }

  var nombre = document.getElementById('nombre');
  var correo = document.getElementById('correo');
  var mensaje = document.getElementById('mensaje');
  var estado = document.getElementById('estado-formulario');
  var primerError = null;

  if (nombre.value.trim() === '') {
    marcarError(nombre, 'error-nombre', 'Escribe tu nombre.');
    primerError = primerError || nombre;
  } else {
    marcarError(nombre, 'error-nombre', '');
  }

  var valorCorreo = correo.value.trim();
  if (valorCorreo === '') {
    marcarError(correo, 'error-correo', 'Escribe tu correo electrónico.');
    primerError = primerError || correo;
  } else if (valorCorreo.indexOf('@') === -1 || valorCorreo.indexOf('.') === -1) {
    marcarError(correo, 'error-correo', 'Introduce un correo válido que incluya @ y dominio.');
    primerError = primerError || correo;
  } else {
    marcarError(correo, 'error-correo', '');
  }

  if (mensaje.value.trim() === '') {
    marcarError(mensaje, 'error-mensaje', 'Escribe un mensaje antes de enviar.');
    primerError = primerError || mensaje;
  } else {
    marcarError(mensaje, 'error-mensaje', '');
  }

  if (primerError) {
    estado.textContent = 'Revisa los campos marcados con error antes de enviar.';
    primerError.focus();
    return false;
  }

  estado.textContent = 'Mensaje enviado correctamente. Gracias por contactar con Olivar de la Sierra.';
  document.getElementById('formulario-contacto').reset();
  return false;
}
