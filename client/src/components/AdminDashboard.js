import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Container,
  Typography,
  Card,
  CardContent,
  CardActions,
  Button,
  Box,
  Grid,
  Divider,
} from "@mui/material";

function AdminDashboard() {
  const [pendingCreators, setPendingCreators] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:8000/admin/pending-users")
      .then((res) => setPendingCreators(res.data.creators))
      .catch((err) => console.error(err));
  }, []);

  const handleApprove = (email) => {
    axios
      .post("http://localhost:8000/admin/approve-user", {
        email,
        userType: "creator",
      })
      .then(() => {
        setPendingCreators((prev) => prev.filter((c) => c.email !== email));
      })
      .catch((err) => console.error(err));
  };

  const handleReject = (email) => {
    axios
      .post("http://localhost:8000/admin/reject-user", {
        email,
        userType: "creator",
      })
      .then(() => {
        setPendingCreators((prev) => prev.filter((c) => c.email !== email));
      })
      .catch((err) => console.error(err));
  };

  const handleLogout = () => {
    localStorage.removeItem("isAdmin");
    window.location.href = "/adminlogin";
  };

  return (
    <Container sx={{ mt: 5, mb: 5 }}>
      <Typography variant="h4" gutterBottom align="center">
        Πίνακας Ελέγχου Διαχειριστή
      </Typography>

      <Typography variant="h6" gutterBottom>
        Δημιουργοί σε Αναμονή:
      </Typography>

      {pendingCreators.length === 0 ? (
        <Typography>Δεν υπάρχουν δημιουργοί σε αναμονή.</Typography>
      ) : (
        <Grid container spacing={3}>
          {pendingCreators.map((creator) => (
            <Grid item xs={12} md={6} lg={4} key={creator._id}>
              <Card sx={{ borderRadius: 3 }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    {creator.firstName} {creator.lastName}
                  </Typography>
                  <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                    <strong>Email:</strong> {creator.email}
                  </Typography>
                  <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                    <strong>Page Name:</strong> {creator.pageName}
                  </Typography>
                  {creator.category && (
                    <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                      <strong>Κατηγορία:</strong> {creator.category}
                    </Typography>
                  )}
                  {creator.description && (
                    <Typography variant="body2" gutterBottom>
                      <strong>Περιγραφή:</strong> {creator.description}
                    </Typography>
                  )}
                  {creator.profileURL && (
                    <Typography variant="body2" gutterBottom>
                      <strong>Profile URL:</strong> <a href={creator.profileURL} target="_blank" rel="noopener noreferrer">{creator.profileURL}</a>
                    </Typography>
                  )}
                  <Divider sx={{ my: 1 }} />
                  <Typography variant="body2" color="text.secondary">
                    <strong>Έγκριση:</strong> {creator.approved ? "Ναι" : "Όχι"}
                  </Typography>
                </CardContent>
                <CardActions>
                  <Button
                    variant="contained"
                    color="success"
                    onClick={() => handleApprove(creator.email)}
                  >
                    Εγκριση
                  </Button>
                  <Button
                    variant="contained"
                    color="error"
                    onClick={() => handleReject(creator.email)}
                  >
                    Απορριψη
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      <Box mt={5} textAlign="center">
        <Button variant="outlined" color="secondary" onClick={handleLogout}>
          Αποσυνδεση
        </Button>
      </Box>
    </Container>
  );
}

export default AdminDashboard;