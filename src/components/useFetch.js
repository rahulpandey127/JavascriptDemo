import React, { useEffect, useState } from "react";
import { TailSpin } from "react-loader-spinner";
import { Bounce } from "react-toastify";

const useFetch = ({ url, notify }) => {
  let [data, setData] = useState({ data: [], status: "loading" });
  useEffect(() => {
    let fetchData = async () => {
      let response = await fetch(url);
      let result = await response.json();
      setData({ data: result, status: "success" });
      notify("Data fetched successfully", {
        position: "top-right",
        autoClose: 500,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: false,
        theme: "dark",
        transition: Bounce
      });
    };
    fetchData();
  }, []);
  console.log(data);
  return data;
};

export default useFetch;
