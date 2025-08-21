import { Component } from 'react'
interface StateType {
    userName: string;
}
export default class Exersice01 extends Component<object, StateType> {
    constructor (props: object){
        super(props);
        this.state = {
            userName: "Nguyễn Mạnh Thắng"
        };
    }
  render() {
    return (
      <div>
        UserName: {this.state.userName}
      </div>
    )
  }
}
