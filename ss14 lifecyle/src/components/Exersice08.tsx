import React, { Component } from 'react';
import './Exersice08.css';

type Credentials = {
  email: string;
  password: string;
};

type StateTypes = {
  credentials: Credentials;
  errors: {
    email: string;
    password: string;
  };
  message: string;
};

export default class Exersice08 extends Component<object, StateTypes> {
  private emailInput = React.createRef<HTMLInputElement>();

  constructor(props: object) {
    super(props);
    this.state = {
      credentials: {
        email: '',
        password: ''
      },
      errors: {
        email: '',
        password: ''
      },
      message: ''
    };
  }

  handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    this.setState({
      credentials: {
        ...this.state.credentials,
        [name]: value
      },
      errors: {
        ...this.state.errors,
        [name]: ''
      },
      message: ''
    });
  };

  validateForm = (): boolean => {
    const { email, password } = this.state.credentials;
    const errors = {
      email: '',
      password: ''
    };
    let isValid = true;

    if (!email.trim()) {
      errors.email = 'Email không được để trống';
      isValid = false;
    }
    if (!password.trim()) {
      errors.password = 'Mật khẩu không được để trống';
      isValid = false;
    }

    if (email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        errors.email = 'Email không hợp lệ';
        isValid = false;
      }
    }

    this.setState({ errors });
    return isValid;
  };

  handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    if (this.validateForm()) {
      const { email, password } = this.state.credentials;
      const storedStudents = JSON.parse(localStorage.getItem('students') || '[]');

      const user = storedStudents.find(
        (student: { email: string; password: string }) =>
          student.email === email && student.password === password
      );

      if (user) {
        this.setState({
          credentials: { email: '', password: '' },
          errors: { email: '', password: '' },
          message: 'Đăng nhập thành công'
        });

        if (this.emailInput.current) {
          this.emailInput.current.focus();
        }
      } else {
        this.setState({ message: 'Đăng nhập thất bại' });
      }
    }
  };

  render() {
    const { credentials, errors, message } = this.state;

    return (
      <div className="form-container">
        <h3>Đăng Nhập Tài Khoản</h3>
        <form onSubmit={this.handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              name="email"
              value={credentials.email}
              onChange={this.handleChange}
              ref={this.emailInput}
              className="form-input"
            />
            {errors.email && <p className="error-message">{errors.email}</p>}
          </div>
          <div className="form-group">
            <label htmlFor="password">Mật khẩu</label>
            <input
              type="password"
              name="password"
              value={credentials.password}
              onChange={this.handleChange}
              className="form-input"
            />
            {errors.password && <p className="error-message">{errors.password}</p>}
          </div>
          <div className="form-group">
            <button type="submit" className="submit-button">
              Submit
            </button>
          </div>
          {message && (
            <p
              className={
                message.includes('thành công')
                  ? 'success-message'
                  : 'error-message'
              }
            >
              {message}
            </p>
          )}
        </form>
      </div>
    );
  }
}