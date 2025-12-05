import useCustom from "./useCustom";
const Count2 = () => {
  let [state, dispatch] = useCustom(1000);
  return (
    <div style={{ width: "45%" }}>
      <div
        style={{
          fontSize: "21px",
          margin: "auto",
          textAlign: "center",
          marginTop: "20px",
        }}
      >
        Count
      </div>
      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <div>{state}</div>
        <div
          style={{
            margin: "auto",
            marginTop: "20px",
            width: "50%",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <button
            onClick={() => {
              dispatch("Inc");
            }}
          >
            Increment
          </button>
          <button
            onClick={() => {
              dispatch("Dec");
            }}
          >
            Decrement
          </button>
        </div>
      </div>
    </div>
  );
};

export default Count2;
