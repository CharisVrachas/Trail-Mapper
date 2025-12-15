import * as React from "react";
import axios from "axios";
import {
  Avatar,
  Button,
  CssBaseline,
  TextField,
  Link,
  Grid,
  Box,
  Typography,
  Container,
  IconButton,
  InputLabel,
  MenuItem,
  FormControl,
  Select,
} from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import CloseIcon from "@mui/icons-material/Close";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { useHistory } from "react-router-dom";
import { SERVER_URL } from "../constant/serverUrl";

const theme = createTheme();

export default function SignUpCreator() {
  const history = useHistory();
  const [category, setCategory] = React.useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const creatorPageName = data.get("pageName");
    const currentEmail = data.get("email");

    axios
      .post(SERVER_URL + "/users/new", {
        userType: "creator",
        firstName: data.get("firstName"),
        lastName: data.get("lastName"),
        email: currentEmail,
        password: data.get("password"),
        pageName: creatorPageName,
        category: category,
        description: data.get("description"),
      })
      .then((response) => {
        localStorage.setItem("email", response.data.email);
        localStorage.setItem("userType", response.data.userType);
        localStorage.setItem("pageName", response.data.pageName);
      })
      .then(() => {
        const formData = new FormData();
        const imageFile = document.querySelector("#profileImage");
        formData.append("profileImage", imageFile.files[0]);
        formData.append("email", currentEmail);

        axios
          .post(
            SERVER_URL + "/upload/creator/profile/image/" + creatorPageName,
            formData
          )
          .then(() => {
            alert("Η εγγραφή σας υποβλήθηκε και περιμένει έγκριση από τον διαχειριστή.");
            history.replace("/login");
          })
          .catch((error) => console.log(error));
      });
  };

  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          minHeight: "100vh",
          background: "linear-gradient(to bottom right, #F0F8EA, #DAD5C3)",
          p: 4,
        }}
      >
        <Grid container justifyContent="flex-end">
          <IconButton onClick={() => history.push("/home/creators")}>
            <CloseIcon sx={{ color: "#6B8E23" }} />
          </IconButton>
        </Grid>

        <Container component="main" maxWidth="sm">
          <CssBaseline />
          <Box
            sx={{
              mt: 1,
              backgroundColor: "#ffffffcc",
              p: 4,
              borderRadius: 4,
              boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <Avatar sx={{ m: 1, bgcolor: "#6B8E23" }}>
              <LockOutlinedIcon />
            </Avatar>
            <Typography component="h1" variant="h5" fontWeight="bold" color="#2F4F2F">
              Εγγραφή Ομίλου
            </Typography>

            <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 3 }}>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    name="firstName"
                    required
                    fullWidth
                    label="Όνομα"
                    autoComplete="given-name"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    name="lastName"
                    required
                    fullWidth
                    label="Επίθετο"
                    autoComplete="family-name"
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    name="pageName"
                    required
                    fullWidth
                    label="Όνομα Σελίδας"
                  />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="body2" fontWeight="bold" color="#2F4F2F" sx={{ mb: 1 }}>
                    Εικόνα Προφίλ
                  </Typography>
                  <input
                    type="file"
                    id="profileImage"
                    name="profileImage"
                    accept=".jpg"
                    required
                  />
                </Grid>
                <Grid item xs={12}>
                  <FormControl fullWidth required>
                    <InputLabel id="category-label">Κατηγορία</InputLabel>
                    <Select
                      labelId="category-label"
                      id="category"
                      value={category}
                      label="Κατηγορία"
                      onChange={(e) => setCategory(e.target.value)}
                    >
                      <MenuItem value="">
                        <em>Καμία επιλογή</em>
                      </MenuItem>
                      <MenuItem value="Βουνό">Βουνό</MenuItem>
                      <MenuItem value="Πεδιάδα">Πεδιάδα</MenuItem>
                      <MenuItem value="Εξοχή">Εξοχή</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    required
                    fullWidth
                    label="Περιγραφή"
                    name="description"
                    multiline
                    rows={2}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    required
                    fullWidth
                    label="Email"
                    name="email"
                    autoComplete="email"
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    required
                    fullWidth
                    name="password"
                    label="Κωδικός"
                    type="password"
                    autoComplete="new-password"
                  />
                </Grid>
              </Grid>

              <Button
                type="submit"
                fullWidth
                variant="contained"
                sx={{
                  mt: 3,
                  backgroundColor: "#6B8E23",
                  color: "#fff",
                  fontWeight: "bold",
                  borderRadius: 2,
                  "&:hover": {
                    backgroundColor: "#556B2F",
                  },
                }}
              >
                Εγγραφη
              </Button>

              <Grid container justifyContent="flex-end" sx={{ mt: 2 }}>
                <Grid item>
                  <Typography variant="body2">
                    Έχεις ήδη λογαριασμό;{" "}
                    <Link
                      onClick={() => history.push("/login")}
                      underline="hover"
                      sx={{ color: "#6B8E23", fontWeight: "bold", cursor: "pointer" }}
                    >
                      Σύνδεση
                    </Link>
                  </Typography>
                </Grid>
              </Grid>
            </Box>
          </Box>

          <Typography variant="body2" color="text.secondary" align="center" sx={{ mt: 5 }}>
            TrailMapper © {new Date().getFullYear()}
          </Typography>
        </Container>
      </Box>
    </ThemeProvider>
  );
}