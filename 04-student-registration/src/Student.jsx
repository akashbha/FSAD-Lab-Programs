import React from 'react';

const studlist = [
  { slno: 1, name: 'stud1', usn: 'rvce1', tmarks: 150 },
  { slno: 2, name: 'stud2', usn: 'rvce2', tmarks: 145 }
];

class StudentRow extends React.Component {
  render() {
    const studli = this.props.studli;
    return <tr>
      <td>{studli.slno}</td><td>{studli.name}</td>
      <td>{studli.usn}</td><td>{studli.tmarks}</td>
    </tr>;
  }
}

class StudentsTable extends React.Component {
  render() {
    const studrows = this.props.studlist.map(studli =>
      <StudentRow key={studli.slno} studli={studli} />
    );
    return <table>
      <thead><tr><th>Sl No</th><th>Student Name</th><th>USN</th><th>Total Marks</th></tr></thead>
      <tbody>{studrows}</tbody>
    </table>;
  }
}

class StudentAddSubmit extends React.Component {
  constructor(props) {
    super(props);
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const studli = {
      name: form.elements.name.value.trim(),
      usn: form.elements.usn.value.trim(),
      tmarks: Number(form.elements.tmarks.value)
    };
    if (!studli.name || !studli.usn) return;
    this.props.CreateStudentAdd(studli);
    form.reset();
  }

  render() {
    return <form onSubmit={this.handleSubmit}>
      <label>Name<input name="name" placeholder="Name" required /></label>
      <label>USN<input name="usn" placeholder="USN" required /></label>
      <label>Total Marks<input type="number" name="tmarks" placeholder="Total Marks" min="0" required /></label>
      <button disabled={this.props.loading}>Add</button>
    </form>;
  }
}

export default class StudentListTable extends React.Component {
  constructor(props) {
    super(props);
    this.state = { newStudList: [], loading: true };
    this.CreateStudentAdd = this.CreateStudentAdd.bind(this);
  }

  componentDidMount() {
    this.loadData();
  }

  loadData() {
    // Simulate loading initial data from a server.
    this.timer = setTimeout(() => {
      this.setState({ newStudList: studlist, loading: false });
    }, 5000);
  }

  componentWillUnmount() {
    clearTimeout(this.timer);
  }

  CreateStudentAdd(studli) {
    this.setState(prev => ({
      newStudList: [...prev.newStudList, { ...studli, slno: prev.newStudList.length + 1 }]
    }));
  }

  render() {
    return <main>
      <h1>Student Registration Portal</h1>
      {this.state.loading && <p role="status">Loading students...</p>}
      <StudentsTable studlist={this.state.newStudList} />
      <hr />
      <StudentAddSubmit CreateStudentAdd={this.CreateStudentAdd} loading={this.state.loading} />
    </main>;
  }
}
