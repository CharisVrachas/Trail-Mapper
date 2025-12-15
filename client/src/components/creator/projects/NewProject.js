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
import RouteMap from "./RouteMap";

export default function NewProject({ handleViewProjects }) {
  const [errorMessage, setErrorMessage] = React.useState("");
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [routePoints, setRoutePoints] = React.useState([]);
  const [routeCalculated, setRouteCalculated] = React.useState(false);
  const [resetMapSignal, setResetMapSignal] = React.useState(false);

  const [formData, setFormData] = React.useState({
    title: "",
    description: "",
    altitude: "",
    difficultyLevel: "",
  });

  const handleCloseSnackbar = () => setOpenSnackbar(false);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const isFormValid = () => {
    const { title, description, altitude, difficultyLevel } = formData;
    const altitudeNum = parseFloat(altitude);
    const difficultyNum = parseInt(difficultyLevel);

    return (
      title.trim() !== "" &&
      description.trim() !== "" &&
      !isNaN(altitudeNum) &&
      altitudeNum >= 0 &&
      !isNaN(difficultyNum) &&
      difficultyNum >= 1 &&
      difficultyNum <= 5 &&
      routePoints.length >= 2 &&
      routeCalculated
    );
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!isFormValid()) {
      setErrorMessage(
        "Συμπλήρωσε σωστά όλα τα πεδία, επίλεξε τουλάχιστον 2 σημεία και πάτησε Υπολογισμός Διαδρομής."
      );
      setOpenSnackbar(true);
      return;
    }

    const pageName = localStorage.getItem("pageName");
    const email = localStorage.getItem("email");
    const { title, description, altitude, difficultyLevel } = formData;

    axios
      .post(SERVER_URL + "/projects/new", {
        email,
        pageName,
        title,
        description,
        altitude: parseFloat(altitude),
        difficultyLevel: parseInt(difficultyLevel),
        routePoints,
      })
      .then(() => {
        setFormData({
          title: "",
          description: "",
          altitude: "",
          difficultyLevel: "",
        });
        setRoutePoints([]);
        setRouteCalculated(false);
        setResetMapSignal((prev) => !prev);
        handleViewProjects(title, email);
      })
      .catch(() => {
        setErrorMessage("Αποτυχία κατά την αποθήκευση των στοιχείων.");
        setOpenSnackbar(true);
      });
  };

  return (
    <Container component="main">
      <CssBaseline />
      <Box
        sx={{
          marginTop: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Typography variant="h5">Δημιουργία Νέας Πεζοπορίας</Typography>
        <Box component="form" noValidate onSubmit={handleSubmit} sx={{ mt: 3 }}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                required
                fullWidth
                id="title"
                label="Τίτλος"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                required
                fullWidth
                name="description"
                label="Περιγραφή"
                type="text"
                id="description"
                value={formData.description}
                onChange={handleInputChange}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                required
                fullWidth
                name="altitude"
                label="Υψόμετρο (m)"
                type="number"
                inputProps={{ min: 0 }}
                value={formData.altitude}
                onChange={handleInputChange}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                required
                fullWidth
                name="difficultyLevel"
                label="Δυσκολία (1-5)"
                type="number"
                inputProps={{ min: 1, max: 5 }}
                value={formData.difficultyLevel}
                onChange={handleInputChange}
              />
            </Grid>
            <Grid item xs={12}>
              <Typography variant="subtitle1" gutterBottom>
                Δημιουργήστε τη διαδρομή (δεξί κλικ στον χάρτη για σημεία):
              </Typography>
              <RouteMap
                routePoints={routePoints}
                setRoutePoints={setRoutePoints}
                editable={true}
                setRouteCalculated={setRouteCalculated}
                resetSignal={resetMapSignal}
              />
            </Grid>
          </Grid>
          <Button
            type="submit"
            fullWidth
            variant="contained"
            disabled={!isFormValid()}
            sx={{
              mt: 3,
              mb: 2,
              backgroundColor: !isFormValid() ? "#9e9e9e" : "#2e7d32",
              "&:hover": {
                backgroundColor: !isFormValid() ? "#9e9e9e" : "#388e3c",
              },
            }}
          >
            Δημιουργια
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