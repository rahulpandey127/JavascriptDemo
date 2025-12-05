import { useEffect, useState } from "react";
import Count1 from "./Count1";
import Count2 from "./Count2";
import useFetch from "./useFetch";
import { TailSpin } from "react-loader-spinner";
import { Bounce, ToastContainer, toast } from "react-toastify";

const Home = () => {
  const notify = (msg) => toast(msg);
  let data = useFetch({
    url: "https://jsonplaceholder.typicode.com/photos",
    notify: notify,
  });
  console.log(data);

  return (
    <div>
      <div>Home</div>
      <div style={{ display: "flex" }}>
        <div style={{ width: "45%" }}>
          <div style={{ margin: "auto", width: "50%" }}>
            <Count1 />
            <Count2 />
          </div>
        </div>
        <div
          style={{
            width: "45%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "70vh",
          }}
        >
          {data.status === "loading" ? (
            <div
              style={{
                margin: "auto",
              }}
            >
              {" "}
              <div style={{ width: "50%", margin: "auto" }}>
                {" "}
                <TailSpin color="#00BFFF" height={80} width={80} />{" "}
              </div>
            </div>
          ) : (
            <div style={{ overflow: "scroll", height: "70vh" }}>
              {data.data.map((item) => {
                return (
                  <div
                    style={{
                      margin: "auto",
                      padding: "10px 5px",
                      marginTop: "20px",
                      background: "blue",
                      color: "white",
                    }}
                  >
                    <div>{item.title}</div>
                  </div>
                );
              })}
            </div>
          )}
          <ToastContainer />
        </div>
      </div>
    </div>
  );
};

export default Home;
