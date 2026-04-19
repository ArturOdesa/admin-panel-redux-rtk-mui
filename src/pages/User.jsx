import { Button, Input } from "@mui/joy";
import Table from "@mui/joy/Table";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { editUser, selectAllUsers } from "../store/slices/UsersSlice";
import { useState } from "react";
import CreateUserModal from "../components/modalUsers/CreateUserModal/CreateUserModal";
import { logOut } from "../store/slices/authSlice";

const User = () => {
  const [isShowCreateUserModal, setIsShowCreateUseModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editableUser, setEditableUser] = useState(false);
  const { id } = useParams();
  const users = useSelector(selectAllUsers);
  const user = users.find((u) => u.id === id);
  const dispatch = useDispatch();

  const onEditMode = () => {
    setIsEditing(true);
    setEditableUser(user);
  };

  const onChangeHandler = (value, prop) => {
    setEditableUser({ ...editableUser, [prop]: value });
  };

  const onSave = () => {
    dispatch(editUser(editableUser));
    setIsEditing(false);
  };

  const onLogout = () => {
    dispatch(logOut());
  };

  return (
    <>
      <Table>
        <thead>
          <tr>
            <th>id</th>
            <th>username</th>
            <th>password</th>
            <th>email</th>
            <th>Edit</th>
          </tr>
        </thead>
        <tbody>
          {!isEditing ? (
            <tr>
              <td>{user?.id}</td>
              <td>{user?.name}</td>
              <td>{user?.password}</td>
              <td>{user?.email}</td>
              <td>
                <Button variant="plain" onClick={onEditMode}>
                  Edit user
                </Button>
              </td>
            </tr>
          ) : (
            <tr>
              <td>{editableUser.id}</td>
              <td>
                <Input
                  value={editableUser.name}
                  onChange={(e) => onChangeHandler(e.target.value, "name")}
                />
              </td>
              <td>
                <Input
                  value={editableUser.password}
                  onChange={(e) => onChangeHandler(e.target.value, "password")}
                />
              </td>
              <td>
                <Input
                  value={editableUser.email}
                  onChange={(e) => onChangeHandler(e.target.value, "email")}
                />
              </td>
              <td className="editing__btns">
                <Button color="success" onClick={onSave}>
                  Ok
                </Button>
                <Button color="danger" onClick={() => setIsEditing(false)}>
                  X
                </Button>
              </td>
            </tr>
          )}
        </tbody>
      </Table>
      <div className="links">
        <Button variant="plain">
          <Link to="/users">View all users</Link>
        </Button>
        <Button onClick={() => setIsShowCreateUseModal(true)} variant="plain">
          Create a new user
        </Button>
        <Button variant="plain" color="danger" onClick={onLogout}>
          Logout
        </Button>
      </div>
      {isShowCreateUserModal && (
        <CreateUserModal onDestroy={() => setIsShowCreateUseModal(false)} />
      )}
    </>
  );
};

export default User;
