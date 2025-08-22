import React from "react";
import { useParams } from "react-router-dom";

function User() {
  const { userid } = useParams(); // grab route param

  return (
    <div className="text-xl font-semibold p-4">
      User: {userid}
    </div>
  );
}

export default User;