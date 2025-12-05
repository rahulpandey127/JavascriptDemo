import React from "react";
import { TailSpin } from "react-loader-spinner";

const Contact = () => {
  return (
    <div>
      <div className="contact">Contact</div>
      <div className="contact-form">
        <form method="POST" action="">
          <div className="field">
            <label htmlFor="uname">Name</label>
            <input type="text" id="uname" name="uname" />
          </div>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input type="text" id="email" name="phone" />
          </div>
          <div className="field">
            <label htmlFor="phone">Phone</label>
            <input type="text" id="phone" name="phone" />
          </div>
          <div className="field">
            <label htmlFor="msg">Name</label>
            <textarea name="textarea" id="msg" cols="30" rows="10"></textarea>
          </div>
          <div className="btn">
            <button type="submit">Submit</button>
            <button type="reset">Reset</button>
          </div>
        </form>{" "}
        */ ;
      </div>
      <div>
            <div style={{display:"flex",justifyContent:"center",alignItems:"center",margin:"auto",border:"1px solid black"}}>
          <TailSpin
            visible={true}
            height="80"
            width="50px"
            color="#4fa94d"
            ariaLabel="tail-spin-loading"
            radius="1"
            wrapperStyle={{}}
            wrapperClass=""
          />
        </div>
      </div>
    </div>
  );
};

export default Contact;
