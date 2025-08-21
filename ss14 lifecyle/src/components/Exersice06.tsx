import React, { Component } from 'react';

type StateTypes = {
  gender: string;
};

export default class Exersice06 extends Component<object, StateTypes> {
  constructor(props: object) {
    super(props);
    this.state = {
      gender: ''
    };
  }

  handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ gender: event.target.value });
  };

  handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    console.log('Giới tính được chọn:', this.state.gender);
  };

  render() {
    return (
      <div>
        <h3>Giới tính: {this.state.gender}</h3>
        <form onSubmit={this.handleSubmit}>
          <div>
            <label>
              <input
                type="radio"
                name="gender"
                value="Nam"
                checked={this.state.gender === 'Nam'}
                onChange={this.handleChange}
              />
              Nam
            </label>
          </div>
          <div>
            <label>
              <input
                type="radio"
                name="gender"
                value="Nữ"
                checked={this.state.gender === 'Nữ'}
                onChange={this.handleChange}
              />
              Nữ
            </label>
          </div>
          <div>
            <label>
              <input
                type="radio"
                name="gender"
                value="Khác"
                checked={this.state.gender === 'Khác'}
                onChange={this.handleChange}
              />
              Khác
            </label>
          </div>
          <br />
          <div>
            <button type="submit">Submit</button>
          </div>
        </form>
      </div>
    );
  }
}