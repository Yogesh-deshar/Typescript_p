import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchData } from "./fetchSlice"; // Import the thunk

const FetchDemo = () => {
  const dispatch = useDispatch();
  const fetchDemoData = useSelector((state: any) => state.fetchdata);
  //   const [isLoading, setIsLoading] = React.useState(false);

  useEffect(() => {
    dispatch(fetchData());
  }, [dispatch]);

  return (
    <div>
      {fetchDemoData.isLoading ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {fetchDemoData.data.map((item: any) => (
            <li key={item.id}>{item.title}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default FetchDemo;
