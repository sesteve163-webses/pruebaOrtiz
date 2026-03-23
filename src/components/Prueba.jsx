import { useState, useEffect } from 'react';

export const OTPGenerator = () => {
const [expires, setExpires] = useState(5);
const [desactivar, setDesactivar] = useState(false);
const [texto, setTexto] = useState("");
const [isVisible, setVisible] = useState(false);

const handleExpiresVisibility = () => {
    setVisible(!isVisible);
  }

const cambioDesactivar = () => {
  while (expires != 0){
    const timer = () => {
      setTimeout(() => {
        setExpires(expires - 1);
        console.log({expires})
      },1000)
    }
  };
};

  if(expires === 0){
    setTexto("OTP expirado. Haz clic en el botón para generar un nuevo OTP.")
    setDesactivar(true);
  }

  return (
    <div className="container">
        <h1 id="otp-title">OTP Generator</h1>
        <h2 id="otp-display">Click 'Generate OTP' to get a Code</h2>
        <p id="otp-timer" aria-live="assertive">{texto}</p>
        <button id="generate-otp-button" onClick={()=> {
            handleExpiresVisibility;cambioDesactivar}} disabled={desactivar}>Generar OTP</button>
        {<p>{isVisible && (expires)}</p>}
        
    </div>
  );

}

export default OTPGenerator;