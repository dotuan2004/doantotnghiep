import {AppRouter} from "./config/AppRouter";
import {ToastContainer} from "react-toastify";
import AiChatWidget from "./components/AiChatWidget";


function App() {

  return (
      <>
        <AppRouter/>
          <ToastContainer />
        <AiChatWidget/>
      </>
  );
}

export default App;
