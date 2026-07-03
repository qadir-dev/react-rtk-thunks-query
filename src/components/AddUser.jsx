import { useDispatch } from "react-redux";
import { addUser } from "../store";

const AddUser = () => {
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get("name");
    dispatch(addUser(name));
  };

  return (
    <div className="bg-black text-white p-5">
      <form
        onSubmit={handleSubmit}
        className="flex justify-center items-center gap-7 px-3 py-1"
      >
        <input
          name="name"
          placeholder="Name"
          className="outline-none border border-[wheat] rounded-md p-2"
        />
        <button className="border border-[wheat] rounded-md p-1.5">Add</button>
      </form>
    </div>
  );
};

export default AddUser;
