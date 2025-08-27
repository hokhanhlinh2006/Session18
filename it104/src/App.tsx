import Increase from "./components/Increase.tsx";
import UserList from "./components/UserList.tsx";
import LoginForm from "./components/LoginForm.tsx";
import ColorPicker from "./components/ColorPicker.tsx";
import InputText from "./components/InputText.tsx";
function App() {
  return (
    <div>
      <Increase />
      <UserList />
      <h2>Đăng nhập</h2>
      <LoginForm />
       <h2>Color Picker Demo</h2>
      <ColorPicker />
       <InputText />
    </div>
  );
}

export default App;
