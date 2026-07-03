import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers, removeUser } from "../store";
import UsersItem from "./UsersItem";

const UsersList = () => {
  const dispatch = useDispatch();

  const { data, fetchLoading, addLoading, fetchError, addError } = useSelector(
    (state) => {
      return state.users;
    },
  );

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  if (fetchLoading) return <div>Loading...</div>;
  if (fetchError) return <div>Error Fetching Data...</div>;

  if (addLoading) return <div>Add...</div>;
  if (addError) return <div>Error Adding...</div>;

  const handleClick = (user) => {
    dispatch(removeUser(user));
  };

  return (
    <div className="flex justify-start items-start gap-7">
      {data.map((user) => {
        return (
          <div className="border rounded-md m-3 w-70" key={user.id}>
            <UsersItem  user={user}/>
          </div>
        );
      })}
    </div>
  );
};

export default UsersList;
