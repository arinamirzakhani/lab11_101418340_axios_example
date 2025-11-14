import React, { Component } from "react";
import axios from "axios";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import UserDetails from "./UserDetails";

class PersonList extends Component {
  state = {
    persons: [],
    selectedUser: null,
  };

  componentDidMount() {
    axios
      .get("https://randomuser.me/api/?results=10")
      .then((res) => {
        const persons = res.data.results;
        this.setState({ persons });
      })
      .catch((err) => {
        console.error("Error fetching users:", err);
      });
  }

  showDetails = (user) => {
    this.setState({ selectedUser: user });
  };

  backToList = () => {
    this.setState({ selectedUser: null });
  };

  deleteUser = (uuid) => {
    this.setState((prev) => ({
      persons: prev.persons.filter((p) => p.login.uuid !== uuid),
      selectedUser: null,
    }));
  };

  render() {
    if (this.state.selectedUser) {
      return (
        <UserDetails
          user={this.state.selectedUser}
          onBack={this.backToList}
          onDelete={this.deleteUser}
        />
      );
    }

    return (
      <div
        style={{
          backgroundColor: "#e0e0e0",
          minHeight: "100vh",
          padding: "20px",
        }}
      >
        <Container>
          <div
            style={{
              backgroundColor: "#009c3b",
              color: "white",
              textAlign: "center",
              padding: "10px 0",
              fontWeight: "bold",
              fontSize: "20px",
              marginBottom: "10px",
            }}
          >
            User List
          </div>

          {this.state.persons.map((person) => {
            const fullName = `${person.name.title} ${person.name.first} ${person.name.last}`;
            const userId = person.login.uuid;
            const username = person.login.username;
            const gender = person.gender.toUpperCase();
            const timezoneDescription = person.location.timezone.description;
            const address = `${person.location.street.number} ${person.location.street.name}, ${person.location.city}, ${person.location.state}, ${person.location.country} - ${person.location.postcode}`;
            const email = person.email;
            const dob = person.dob.date.substring(0, 10);
            const age = person.dob.age;
            const registered = person.registered.date.substring(0, 10);
            const phone = person.phone;
            const cell = person.cell;

            return (
              <Card
                key={userId}
                className="mb-3"
                style={{
                  backgroundColor: "#0097a7",
                  color: "white",
                  borderRadius: 0,
                }}
              >
                <Card.Body>
                  <Row>
                    <Col
                      md={3}
                      className="d-flex flex-column align-items-center justify-content-center"
                    >
                      <img
                        src={person.picture.large}
                        alt={fullName}
                        className="rounded-circle"
                        style={{
                          width: "130px",
                          height: "130px",
                          objectFit: "cover",
                          border: "3px solid #fff",
                        }}
                      />
                      <Button
                        variant="primary"
                        size="sm"
                        className="mt-3"
                        style={{ borderRadius: "20px" }}
                        onClick={() => this.showDetails(person)}
                      >
                        Details
                      </Button>
                    </Col>

                    <Col md={9}>
                      <div
                        style={{
                          borderBottom: "1px solid rgba(255,255,255,0.4)",
                          paddingBottom: "5px",
                          marginBottom: "10px",
                          fontWeight: "bold",
                          fontSize: "13px",
                        }}
                      >
                        {fullName} - {userId}
                      </div>

                      <Row>
                        <Col md={6}>
                          <p><strong>User Name:</strong> {username}</p>
                          <p><strong>Gender:</strong> {gender}</p>
                          <p>
                            <strong>Time Zone Description:</strong>{" "}
                            {timezoneDescription}
                          </p>
                          <p><strong>Address:</strong> {address}</p>
                        </Col>
                        <Col md={6}>
                          <p><strong>Email:</strong> {email}</p>
                          <p>
                            <strong>Birth Date and Age:</strong> {dob} ({age})
                          </p>
                          <p><strong>Register Date:</strong> {registered}</p>
                          <p><strong>Phone:</strong> {phone}</p>
                          <p><strong>Cell:</strong> {cell}</p>
                        </Col>
                      </Row>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>
            );
          })}
        </Container>
      </div>
    );
  }
}

export default PersonList;

