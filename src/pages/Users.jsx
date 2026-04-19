import Table from "@mui/joy/Table";
import { Button } from "@mui/joy";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchUsers,
  removeUser,
  selectAllUsers,
} from "../store/slices/UsersSlice";
import { useEffect, useState } from "react";
import RemoveUserModal from "../components/modalUsers/RemoveUserModal/RemoveUserModal";
import CreateUserModal from "../components/modalUsers/CreateUserModal/CreateUserModal";
import { logOut } from "../store/slices/authSlice";

const Users = () => {
  const dispatch = useDispatch();
  const users = useSelector(selectAllUsers);
  const [isShowRemoveUserModal, setIsShowRemoveUserModal] = useState(false);
  const [isShowCreateUserModal, setIsShowCreateUseModal] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(null);
  

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);
  const onRemoveUser = () => {
    dispatch(removeUser(currentIdx));
    setIsShowRemoveUserModal(false);
  };

  const openRemoveUserModal = (index) => {
    setIsShowRemoveUserModal(true);
    setCurrentIdx(index);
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
            <th>Profile</th>
            <th>Destroy</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u, idx) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.name}</td>
              <td>{u.password}</td>
              <td>{u.email}</td>
              <td>
                <Link to={`/users/${u.id}`}>View profile</Link>
              </td>
              <td>
                <Button
                  onClick={() => openRemoveUserModal(idx)}
                  size="sm"
                  color="danger"
                >
                  X
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      <div className="links">
        <Button variant="plain" onClick={() => setIsShowCreateUseModal(true)}>
          Create a new user
        </Button>
        <Button variant="plain" color="danger" onClick={onLogout}>
          Logout
        </Button>
      </div>
      {isShowRemoveUserModal && (
        <RemoveUserModal
          onDestroy={() => setIsShowRemoveUserModal(false)}
          onConfirm={onRemoveUser}
        />
      )}
      {isShowCreateUserModal && (
        <CreateUserModal onDestroy={() => setIsShowCreateUseModal(false)} />
      )}
    </>
  );
};

export default Users;
