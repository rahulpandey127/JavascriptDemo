import React, { Component } from "react";

export default class ClassA extends Component {
  constructor(props) {
    super(props);

    this.state = {
      name: "ClassA",
      count: 10,
    };

    this.inc= this.inc.bind(this);
  }

  inc(){
    this.setState({ count: this.state.count + 1 });
  };

//   componentDidMount() {
//     this.setState({ count: 20 });
//   }

  componentDidUpdate(prePops, preState) {
    this.setState(() => {
      //   console.log(prePops, preState);
    });
  }

  componentWillUnmount() {
    console.log("Component Will Unmount");
  }
  render() {
    return (
      <div>
        <div>{this.state.name}</div>
        <div>{this.state.count}</div>
        <button onClick={this.inc}>count</button>
      </div>
    );
  }
}
