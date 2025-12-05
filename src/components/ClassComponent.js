import React, { Component } from "react";
import ClassA from "./ClassA";

export default class ClassComponent extends Component {
  state = {
    status: true,
  };

  change = () => {
    this.setState({ status: false });
  };
  render() {
    let comp;
    if (this.state.status) {
      comp = <ClassA />;
    }
    return (
      <div>
        <div>Class Component</div>
        {comp}
        <button onClick={this.change}>Remove</button>
      </div>
    );
  }
}
