import React from 'react';

// Class component: receives personal details through props.
export default class Header extends React.Component {
  render() {
    const { name, address, phone, email } = this.props;
    return <header className="details">
      <p><b>Name:</b> {name}</p>
      <p><b>Address:</b> {address}</p>
      <p><b>Phone No:</b> {phone}</p>
      <p><b>Email ID:</b> {email}</p>
    </header>;
  }
}
