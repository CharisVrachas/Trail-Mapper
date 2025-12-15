import * as React from "react";
import axios from "axios";
import Button from "@mui/material/Button";
import CssBaseline from "@mui/material/CssBaseline";
import TextField from "@mui/material/TextField";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import { SERVER_URL } from "../../../constant/serverUrl";

export default function New({ handleViewExclusive }) {
  const [errorMessage, setErrorMessage] = React.useState("");
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [title, setTitle] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [fileSelected, setFileSelected] = React.useState(false);

  const handleCloseSnackbar = () => {
    setOpenSnackbar(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const pageName = localStorage.getItem("pageName");
    const email = localStorage.getItem("email");
    const contentFile = document.querySelector("#contentFile");

    if (!title || !description || !contentFile?.files[0]) {
      setErrorMessage("Συμπλήρωσε όλα τα πεδία (Τίτλος, Περιγραφή, Φωτογραφία).");
      setOpenSnackbar(true);
      return;
    }

    const formData = new FormData();
    formData.append("email", email);
    formData.append("pageName", pageName);
    formData.append("title", title);
    formData.append("description", description);
    formData.append("contentFile", contentFile.files[0]);

    axios
      .post(SERVER_URL + "/creator/exclusive/new", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then(() => {
        setTitle("");
        setDescription("");
        setFileSelected(false);
        document.querySelector("#contentFile").value = "";
        handleViewExclusive(pageName);
      })
      .catch(() => {
        setErrorMessage("Αποτυχία κατά το upload του αρχείου.");
        setOpenSnackbar(true);
      });

  };

  return (
    <Container component="main">
      <CssBaseline />
      <Box sx={{ marginTop: 0, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <Typography variant="h5">Νέο Περιεχόμενο</Typography>
        <Box component="form" noValidate onSubmit={handleSubmit} sx={{ mt: 3 }}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                required
                fullWidth
                id="title"
                label="Τίτλος"
                name="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                required
                fullWidth
                name="description"
                label="Περιγραφή"
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </Grid>
            <Grid item xs={12} style={{ marginBottom: ".25rem" }}>
              <label htmlFor="contentFile">Φωτογραφία:&ensp;</label>
              <input
                required
                type="file"
                id="contentFile"
                name="contentFile"
                accept="image/*"
                onChange={() => setFileSelected(true)}
              />
            </Grid>
          </Grid>
          <Button
            type="submit"
            fullWidth
            variant="contained"
            disabled={!title || !description || !fileSelected}
            sx={{
              mt: 3,
              mb: 2,
              backgroundColor: "#2e7d32",
              "&:hover": { backgroundColor: "#1b5e20" },
            }}
          >
            ΔΗΜΙΟΥΡΓΙΑ
          </Button>
        </Box>

        <Snackbar open={openSnackbar} autoHideDuration={4000} onClose={handleCloseSnackbar}>
          <Alert severity="error" onClose={handleCloseSnackbar}>
            {errorMessage}
          </Alert>
        </Snackbar>
      </Box>
    </Container>
  );
}