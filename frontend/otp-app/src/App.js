import { useState } from "react";
import MobileLogin from "./Components/MobileForm";
import OtpForm from "./Components/OtpForm";  // this will be the OTP verification form

function App() {
  const [mobile, setMobile] = useState("");

  return (
    <div>
      {!mobile ? (
        <MobileLogin onOtpSent={setMobile} />
      ) : (
        <OtpForm mobile={mobile} />
      )}
    </div>
  );
}

export default App;
