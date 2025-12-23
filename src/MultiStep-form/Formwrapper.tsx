import React, { type ReactNode } from "react";

type formwrappers = {
  title: string;
  children: ReactNode;
};

const Formwrapper = ({ title, children }: formwrappers) => {
  return (
    <>
      <h2 style={{ textAlign: "center", margin: 0, marginBottom: "2rem" }}>
        {title}
      </h2>
      <div
        style={{
          display: "grid",
          gap: "1rem .5rem",
          justifyContent: "flex-start",
          gridTemplateColumns: "auto minmax(auto, 400px)",
        }}
      >
        {children}
      </div>
    </>
  );
};

export default Formwrapper;
