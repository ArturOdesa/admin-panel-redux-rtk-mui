import Input from "@mui/joy/Input";
import Button from "@mui/joy/Button";
import { useDispatch, useSelector } from "react-redux";
import { logIn } from "../store/slices/authSlice";
import { useState } from "react";
import { selectAllUsers } from "../store/slices/UsersSlice";
import { useNavigate } from "react-router-dom";

const Form = () => {
  const dispatch = useDispatch();
  const [user, setUser] = useState({
    name: "",
    password: "",
    email: "",
  });
  const users = useSelector(selectAllUsers);
  const navigate = useNavigate();
  const onChangeHandler = (value, prop) => {
    setUser({ ...user, [prop]: value });
  };
  const onSubmit = () => {
    const currentUser = users.find(
      (u) =>
        u.name === user.name &&
        u.password === user.password &&
        u.email === user.email,
    );
    if (currentUser) {
      dispatch(logIn(currentUser));
      navigate("/users");
    }
  };
  return (
    <div className="form">
      <Input
        color="primary"
        placeholder="username"
        variant="outlined"
        value={user.name}
        onChange={(e) => onChangeHandler(e.target.value, "name")}
      />
      <Input
        color="primary"
        placeholder="password"
        variant="outlined"
        value={user.password}
        onChange={(e) => onChangeHandler(e.target.value, "password")}
      />
      <Input
        color="primary"
        placeholder="email"
        variant="outlined"
        value={user.email}
        onChange={(e) => onChangeHandler(e.target.value, "email")}
      />
      <div className="btn-submit">
        <Button variant="solid" onClick={onSubmit}>
          Submit
        </Button>
      </div>
    </div>
  );
};

export default Form;
