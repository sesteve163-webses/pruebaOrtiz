const { useState, useEffect, useRef } = React;

export const OTPGenerator = () => {
  const [codeVisible, setCodeVisible] = useState(false);
  const [disabl, setDisabl] = useState(false);
  const [count, setCount] = useState(5);
  const [code, setCode] = useState("");

  const startRef = useRef(false);

  const toggleButton = () => {
    setCode(Math.floor(Math.random()*1000000));
    setCodeVisible(true);
    setDisabl(true);
    startRef.current = true;
    setCount(5);
  }

  const timer = () => setTimeout(() => {
    setCount((count) => count - 1);
  },1000);

  useEffect(() => {

  console.log(startRef.current);
  
  if(startRef.current) {
    if (count != 0){
      timer();
      console.log(count);
    } else {
      setDisabl(false);
      startRef.current = false;
  }
  }
  
    return () => clearTimeout(startRef.current);
  },[count, startRef.current]);
  
  const message = () => {

    let messageText;

    if(codeVisible){
       messageText = "Expira en: " + count + " segundos."
    } if (count == 0){
       messageText = "OTP expirado. Haz clic en el boton para generar un nuevo OTP."
    }

    return messageText;
  }

  return (
    <div className="container">
      <h1 id="otp-title">OTP Generator</h1>
      <h2 id="otp-display">{codeVisible ? (code) : "Haz clic en 'Generar OTP' para obtener un código"}</h2>
      <p id="otp-timer" aria-live="assertive">{message()}</p>
      <button id="generate-otp-button" disabled={disabl} onClick={toggleButton}>Generar OTP</button>
    </div>
  );
};