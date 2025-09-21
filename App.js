import "react-native-gesture-handler";
import Navigator from "./src/Navigator/Navigator";
import { UserProvider } from "./src/context/UserContext";
import { UserDataProvider } from "./src/context/UserDataContext";
import { ModalPortal } from "react-native-modals";
export default function App() {
  return (
    <>
      <UserProvider>
        <UserDataProvider>
          <Navigator />
          <ModalPortal />
        </UserDataProvider>
      </UserProvider>
    </>
  );
}