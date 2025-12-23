import React from "react";
import Formwrapper from "./Formwrapper";

const UserForm = () => {
  return (
    <Formwrapper title="user Detail">
      <form action="" className="flex flex-col w-80 gap-2 ">
        <label htmlFor="UserName">User Name</label>
        <input
          type="text"
          id="UserName"
          name="UserName"
          required
          className="border "
        />

        <label htmlFor="Email">Email</label>
        <input
          type="email"
          id="Email"
          name="Email"
          required
          className="border "
        />
      </form>
    </Formwrapper>
  );
};

export default UserForm;
