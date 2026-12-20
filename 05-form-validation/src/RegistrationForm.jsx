import React, { Component } from 'react';

export default class RegistrationForm extends Component {
  state = { name: '', email: '', password: '', errors: {}, success: false };

  // Controlled input: update the state property matching the input name.
  handleChange = (event) => {
    const { name, value } = event.target;
    this.setState({ [name]: value, success: false });
  };

  validate = () => {
    const { name, email, password } = this.state;
    const errors = {};
    const nameRegex = /^[A-Za-z]+(?:[ .'-][A-Za-z]+)*$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)\S{8,}$/;

    if (name.trim().length < 3 || !nameRegex.test(name.trim()))
      errors.name = 'Enter a valid name of at least 3 characters.';
    if (!emailRegex.test(email))
      errors.email = 'Enter a valid email.';
    if (!passwordRegex.test(password))
      errors.password = 'Use 8+ characters, uppercase, lowercase and a digit.';

    return errors;
  };

  handleSubmit = (event) => {
    event.preventDefault();
    const errors = this.validate();
    const success = Object.keys(errors).length === 0;
    this.setState({ errors, success, ...(success ? { password: '' } : {}) });
  };

  render() {
    const { name, email, password, errors, success } = this.state;
    return <main>
      <h1>Registration form for USER Input:</h1>
      <form noValidate onSubmit={this.handleSubmit}>
        <label>Name<input name="name" placeholder="Name" value={name} onChange={this.handleChange} />
          <span className="error">{errors.name}</span></label>
        <label>Email<input name="email" placeholder="Email" type="email" value={email} onChange={this.handleChange} />
          <span className="error">{errors.email}</span></label>
        <label>Password<input name="password" placeholder="Password" type="password" value={password} onChange={this.handleChange} />
          <span className="error">{errors.password}</span></label>
        <button>Register</button>
      </form>
      {success && <p className="success" role="status">Form submitted successfully!</p>}
    </main>;
  }
}
