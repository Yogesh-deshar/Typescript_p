import React from "react";
import Formwrapper from "./Formwrapper";

const Account = () => {
  return (
    <Formwrapper title="Account Detail">
      <form action="" className="flex flex-col w-80 gap-2 ">
        <label htmlFor="Account">Account</label>
        <input
          type="text"
          id="UserName"
          name="UserName"
          required
          className="border "
        />

        <label htmlFor="Account2">Account2</label>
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

export default Account;
