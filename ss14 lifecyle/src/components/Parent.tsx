import  {  Component } from 'react'
import Children from './Children'
type StateType = {
    isShow: boolean;
}
export default class Parent extends Component<object, StateType> {
    constructor(props: object){
        super(props);
        this.state = {
            isShow: false,
        }
    }
  render() {
    const handleToggle = () =>{
      this.setState ({
        isShow: !this.state.isShow,
      })
    }
    return (
     <>
      <div>
        ParentComponent:
      </div>
      <button onClick={handleToggle}>Show</button>
      {
        this.state.isShow ? (<Children/>) : (<></>)
      }
     </>
    )
  }
}
