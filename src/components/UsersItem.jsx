import { useState } from "react";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import { removeUser } from "../store";
import { useDispatch } from "react-redux";
import ProductsList from "./ProductsList";

const UsersItem = ({ user }) => {
  const [expand, setExpand] = useState(false);
  const dispatch = useDispatch();
  let content = <ProductsList user={user} />;
  return (
    <div>
      <div className="flex justify-between items-center px-3 py-1">
        <div className="flex w-70 justify-between">
          <div className="wrap-break-word w-50">{user.name} </div>
          <div className="flex gap-1">
            <button onClick={() => dispatch(removeUser(user))}>&times;</button>
            <button onClick={() => setExpand(!expand)}>
              {expand ? <IoIosArrowUp /> : <IoIosArrowDown />}
            </button>
          </div>
        </div>
      </div>
      <div className="m-3">
        {expand && <div className="border-t-2">{content}</div>}
      </div>
    </div>
  );
};

export default UsersItem;
