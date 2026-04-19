import { useDispatch } from "react-redux";
import "./CreateUserModal.css";
import { Button, Input } from "@mui/joy";
import { useState } from "react";
import { addUser } from "../../../store/slices/UsersSlice";

const CreateUserModal = ({ onDestroy }) => {
  const dispatch = useDispatch();
  const [user, setUser] = useState({
    name: "",
    password: "",
    email: "",
  });
    
    const validateUserData = (user) => {
        const name = user.name.trim();
        const password = user.password.trim();
        const email = user.email.trim();
        const namePattern = name.length > 2;
        const passwordPatten = RegExp(
          "^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.{8,})",
        ).test(password);
        const emailPatten = email.includes("@");
        
        if(namePattern && passwordPatten && emailPatten){
            return true;
        } else {
            return false;
        }
    
    }
    const onSubmit = () => {
    if (!validateUserData(user)) return false;
    dispatch(addUser(user));
    onDestroy();
  };

  const onChangeHandler = (value, prop) => {
    setUser({ ...user, [prop]: value });
  };
  return (
    <div className={`modal`}>
      <div className="modal-content">
        <i className="close" onClick={onDestroy}>
          X
        </i>
        <h1>Create a new user</h1>
        <div className="inputs">
          <Input
            value={user.name}
            onChange={(e) => onChangeHandler(e.target.value, "name")}
            placeholder="Type your name"
            sx={{
              "&::before": {
                border: "1.5px solid var(--Input-focusedHighlight)",
                transform: "scaleX(0)",
                left: "2.5px",
                right: "2.5px",
                bottom: 0,
                top: "unset",
                transition: "transform .15s cubic-bezier(0.1,0.9,0.2,1)",
                borderRadius: 0,
                borderBottomLeftRadius: "64px 20px",
                borderBottomRightRadius: "64px 20px",
              },
              "&:focus-within::before": {
                transform: "scaleX(1)",
              },
            }}
          />
          <Input
            onChange={(e) => onChangeHandler(e.target.value, "password")}
            value={user.password}
            placeholder="Type your password"
            sx={{
              "&::before": {
                border: "1.5px solid var(--Input-focusedHighlight)",
                transform: "scaleX(0)",
                left: "2.5px",
                right: "2.5px",
                bottom: 0,
                top: "unset",
                transition: "transform .15s cubic-bezier(0.1,0.9,0.2,1)",
                borderRadius: 0,
                borderBottomLeftRadius: "64px 20px",
                borderBottomRightRadius: "64px 20px",
              },
              "&:focus-within::before": {
                transform: "scaleX(1)",
              },
            }}
          />
          <Input
            onChange={(e) => onChangeHandler(e.target.value, "email")}
            value={user.email}
            placeholder="Type your email"
            sx={{
              "&::before": {
                border: "1.5px solid var(--Input-focusedHighlight)",
                transform: "scaleX(0)",
                left: "2.5px",
                right: "2.5px",
                bottom: 0,
                top: "unset",
                transition: "transform .15s cubic-bezier(0.1,0.9,0.2,1)",
                borderRadius: 0,
                borderBottomLeftRadius: "64px 20px",
                borderBottomRightRadius: "64px 20px",
              },
              "&:focus-within::before": {
                transform: "scaleX(1)",
              },
            }}
          />
                  <Button
                      onClick={onSubmit}
            variant="solid"
            disabled={!validateUserData(user)}
          >
            Submit
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CreateUserModal;
