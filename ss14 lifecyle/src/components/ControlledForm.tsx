import  { Component } from 'react'
type StateType = {
    email: string,
    password: string
}
export default class ControlledForm extends Component<object,StateType> {
    constructor(props:object){
        super(props);
        this.state = {
            email: "",
            password: ""
        }
    }
  render() {
    const handleChangeEmail = (event: React.ChangeEvent<HTMLInputElement>) =>{
        this.setState({
            email: event.target.value
        })
    }
    const handleChangePassword = (event: React.ChangeEvent<HTMLInputElement>) =>{
        this.setState({
        password: event.target.value,
      });
    }
    const hangleSubmit = (event:React.FormEvent) =>{
        event.preventDefault();
        
        const userInfo = {
            email: this.state.email,
            password: this.state.password
        }
        console.log("userInfo",userInfo);
        
    }
    return (
      <div>
        <h3>ControlledForm</h3>
        <form action="" onSubmit={hangleSubmit}>
            <div>
                <label htmlFor="">Email</label>
                <input type="text" onChange={handleChangeEmail} value={this.state.email}/>
            </div>
            <br />
            <div>
                <label htmlFor="">Pass</label>
                <input type="password" onChange={handleChangePassword} value={this.state.password}/>
            </div>
            <br />
            <div>
                <button type="submit">Submit</button>
            </div>
        </form>
      </div>
    )
  }
}
