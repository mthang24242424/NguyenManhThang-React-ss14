import React, { Component } from 'react';
import './Exersice07.css';

type Student = {
  fullName: string;
  email: string;
  password: string;
  address: string;
};

type StateTypes = {
  student: Student;
  errors: {
    fullName: string;
    email: string;
    password: string;
  };
  successMessage: string;
};

export default class Exersice07 extends Component<object, StateTypes> {
  private fullNameInput = React.createRef<HTMLInputElement>();

  constructor(props: object) {
    super(props);
    this.state = {
      student: {
        fullName: '',
        email: '',
        password: '',
        address: ''
      },
      errors: {
        fullName: '',
        email: '',
        password: ''
      },
      successMessage: ''
    };
  }

  handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    this.setState({
      student: {
        ...this.state.student,
        [name]: value
      },
      errors: {
        ...this.state.errors,
        [name]: '' 
      },
      successMessage: '' 
    });
  };

  validateForm = (): boolean => {
    const { fullName, email, password } = this.state.student;
    const errors = {
      fullName: '',
      email: '',
      password: ''
    };
    let isValid = true;

    if (!fullName.trim()) {
      errors.fullName = 'Tên sinh viên không được để trống';
      isValid = false;
    }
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

    if (email.trim() && isValid) {
      const storedStudents = JSON.parse(localStorage.getItem('students') || '[]');
      if (storedStudents.some((student: Student) => student.email === email)) {
        errors.email = 'Email đã tồn tại';
        isValid = false;
      }
    }

    this.setState({ errors });
    return isValid;
  };

  handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    if (this.validateForm()) {
      const storedStudents = JSON.parse(localStorage.getItem('students') || '[]');
      storedStudents.push(this.state.student);
      localStorage.setItem('students', JSON.stringify(storedStudents));

      this.setState({
        student: {
          fullName: '',
          email: '',
          password: '',
          address: ''
        },
        errors: {
          fullName: '',
          email: '',
          password: ''
        },
        successMessage: 'Đăng ký tài khoản thành công'
      });

      if (this.fullNameInput.current) {
        this.fullNameInput.current.focus();
      }
    }
  };

  render() {
    const { student, errors, successMessage } = this.state;

    return (
      <div className="form-container">
        <h3>Đăng Ký Tài Khoản</h3>
        <form onSubmit={this.handleSubmit}>
          <div className="form-group">
            <label htmlFor="fullName">Tên sinh viên</label>
            <input
              type="text"
              name="fullName"
              value={student.fullName}
              onChange={this.handleChange}
              ref={this.fullNameInput}
              className="form-input"
            />
            {errors.fullName && <p className="error-message">{errors.fullName}</p>}
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              name="email"
              value={student.email}
              onChange={this.handleChange}
              className="form-input"
            />
            {errors.email && <p className="error-message">{errors.email}</p>}
          </div>
          <div className="form-group">
            <label htmlFor="password">Mật khẩu</label>
            <input
              type="password"
              name="password"
              value={student.password}
              onChange={this.handleChange}
              className="form-input"
            />
            {errors.password && <p className="error-message">{errors.password}</p>}
          </div>
          <div className="form-group">
            <label htmlFor="address">Địa chỉ</label>
            <input
              type="text"
              name="address"
              value={student.address}
              onChange={this.handleChange}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <button type="submit" className="submit-button">
              Submit
            </button>
          </div>
          {successMessage && <p className="success-message">{successMessage}</p>}
        </form>
      </div>
    );
  }
}