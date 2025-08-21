import  { Component } from 'react';
type StateType = {
    message: string
}
export default class Exersice04 extends Component<object, StateType> {
  constructor(props: StateType) {
    super(props);
    this.state = {
      message: 'Học code để đi làm'
    };
  }

  shouldComponentUpdate() {
    return false;
  }

  handleChangeMessage = () => {
    this.setState({ message: 'Học code sẽ thành công. Cố lên!!!' }, () => {
      console.log('State mới:', this.state.message);
    });
  };

  render() {
    return (
      <div>
        <h1>Slogan: {this.state.message}</h1>
        <button onClick={this.handleChangeMessage}>Change state</button>
      </div>
    );
  }
}