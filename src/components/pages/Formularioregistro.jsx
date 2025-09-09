import React, { useState } from 'react';
<div>
  <label htmlFor="Nombre"> nombre de usario</label>
  <input type="text" />
  <label htmlFor="Contraseña">Contrasña</label>
  <input type="password" name="Contraseña" id="contraseña" />
  <label htmlFor="Correo">Correo</label>
  <input type="Email" />


  <button id='registro'>Registardo</button>



</div>


function Formulario() {
  return (
    <LoginForm />
  );
}

export default Formularioregistro;