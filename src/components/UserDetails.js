import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";

const UserDetails = ({ user, onBack, onDelete }) => {
  if (!user) return null;

  const fullName = `${user.name.title} ${user.name.first} ${user.name.last}`;
  const userId = user.login.uuid;
  const username = user.login.username;
  const gender = user.gender.toUpperCase();
  const timezoneDescription = user.location.timezone.description;
  const address = `${user.location.street.number} ${user.location.street.name}, ${user.location.city}, ${user.location.state}, ${user.location.country} - ${user.location.postcode}`;
  const email = user.email;
  const dob = user.dob.date.substring(0, 10);
  const age = user.dob.age;
  const registered = user.registered.date.substring(0, 10);
  const phone = user.phone;
  const cell = user.cell;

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
          User Details
        </div>

        <Card
          style={{ backgroundColor: "#0097a7", color: "white", borderRadius: 0 }}
        >
          <Card.Body>
            <Row>
              <Col
                md={3}
                className="d-flex flex-column align-items-center justify-content-center"
              >
                <img
                  src={user.picture.large}
                  alt={fullName}
                  className="rounded-circle"
                  style={{
                    width: "150px",
                    height: "150px",
                    objectFit: "cover",
                    border: "3px solid #fff",
                  }}
                />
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

            <div className="mt-3 d-flex gap-2">
              <Button variant="light" onClick={onBack}>
                Back to List
              </Button>
              <Button
                variant="danger"
                onClick={() => onDelete(user.login.uuid)}
              >
                Delete User
              </Button>
            </div>
          </Card.Body>
        </Card>
      </Container>
    </div>
  );
};

export default UserDetails;
