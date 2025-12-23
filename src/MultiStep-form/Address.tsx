import React from "react";
import Formwrapper from "./Formwrapper";

const Address = () => {
  return (
    <Formwrapper title="Address Detail">
      <form action="" className="flex flex-col w-80 gap-2 ">
        <label htmlFor="Address">Address</label>
        <input
          type="text"
          id="UserName"
          name="UserName"
          required
          className="border "
        />

        <label htmlFor="Address2">Address2</label>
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

export default Address;
