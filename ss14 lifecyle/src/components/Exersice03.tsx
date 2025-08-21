import  { Component } from 'react';
type StateType = {
    data: string
}
export default class Exersice03 extends Component<object,StateType> {
  constructor(props:object) {
    super(props);
    this.state = {
      data: "Rikkei Academy"
    };
  }

  handleIncrement = () => {
    this.setState({ data: "Rikkei Soft" });
  };

  render() {
    return (
      <div>
        <h1>Company: {this.state.data}</h1>
        <button onClick={this.handleIncrement}>Change state</button>
      </div>
    );
  }
}
