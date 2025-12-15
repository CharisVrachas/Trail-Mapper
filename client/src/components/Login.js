import * as React from "react";
import axios from "axios";
import {
  Avatar,
  Button,
  CssBaseline,
  TextField,
  FormControlLabel,
  Link,
  Grid,
  Box,
  Typography,
  Container,
  IconButton,
  Radio,
  RadioGroup,
  FormControl,
  FormLabel,
  Snackbar,
  Alert,
} from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import CloseIcon from "@mui/icons-material/Close";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { useHistory } from "react-router-dom";
import { SERVER_URL } from "../constant/serverUrl";

function Copyright(props) {
  return (
    <Typography variant="body2" color="text.secondary" align="center" {...props}>
      TrailMapper © {new Date().getFullYear()}
    </Typography>
  );
}

const theme = createTheme();

export default function LoginAudience() {
  const history = useHistory();
  const [open, setOpen] = React.useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    axios
      .post(SERVER_URL + "/users/login", {
        email: data.get("email"),
        password: data.get("password"),
        userType: data.get("userType"),
      })
      .then((response) => {
        if (response.status === 200) {
          localStorage.setItem("email", response.data.email);
          localStorage.setItem("userType", response.data.userType);
          localStorage.setItem("pageName", response.data.pageName);
          localStorage.setItem("firstName", response.data.firstName);
          if (response.data.userType === "creator") {
            history.replace("/creatordashboard/projects");
          } else {
            history.replace("/audiencedashboard/creators");
          }
        } else {
          setOpen(true);
        }
      })
      .catch(() => {
        setOpen(true);
      });
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          minHeight: "100vh",
          background: "linear-gradient(to bottom right, #F0F8EA, #DAD5C3)",
          padding: "2rem",
        }}
      >
        <Grid container justifyContent="flex-end">
          <IconButton onClick={() => history.replace("/home/creators")}>
            <CloseIcon sx={{ color: "#6B8E23" }} />
          </IconButton>
        </Grid>

        <Container component="main" maxWidth="xs">
          <CssBaseline />
          <Box
            sx={{
              marginTop: 4,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              backgroundColor: "#ffffffee",
              padding: 4,
              borderRadius: 3,
              boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
            }}
          >
            <Avatar sx={{ m: 1, bgcolor: "#6B8E23" }}>
              <LockOutlinedIcon />
            </Avatar>
            <Typography component="h1" variant="h5" fontWeight="bold" color="#2F4F2F">
              Σύνδεση
            </Typography>
            <Box component="form" noValidate onSubmit={handleSubmit} sx={{ mt: 3 }}>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    required
                    fullWidth
                    id="email"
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
                    id="password"
                    autoComplete="current-password"
                  />
                </Grid>
              </Grid>
              <FormControl component="fieldset" sx={{ mt: 2 }}>
                <FormLabel component="legend" sx={{ color: "#2F4F2F", mb: 1 }}>
                  Ρόλος
                </FormLabel>
                <RadioGroup row name="userType" defaultValue="creator">
                  <FormControlLabel value="creator" control={<Radio />} label="Όμιλος" />
                  <FormControlLabel value="audience" control={<Radio />} label="Επισκέπτης" />
                </RadioGroup>
              </FormControl>
              <Button
                type="submit"
                fullWidth
                variant="contained"
                sx={{
                  mt: 3,
                  mb: 2,
                  backgroundColor: "#6B8E23",
                  color: "#fff",
                  fontWeight: "bold",
                  borderRadius: 2,
                  "&:hover": {
                    backgroundColor: "#556B2F",
                  },
                }}
              >
                Συνδεση
              </Button>
              <Grid container justifyContent="flex-end">
                <Grid item>
                  <Typography variant="body2">
                    Δημιούργησε νέο λογαριασμό ως{" "}
                    <Link
                      href="#"
                      underline="hover"
                      onClick={() => history.push("/signupcreator")}
                      sx={{ color: "#6B8E23", fontWeight: "bold" }}
                    >
                      Όμιλος
                    </Link>{" "}
                    ή{" "}
                    <Link
                      href="#"
                      underline="hover"
                      onClick={() => history.push("/signupaudience")}
                      sx={{ color: "#6B8E23", fontWeight: "bold" }}
                    >
                      Επισκέπτης
                    </Link>
                  </Typography>
                </Grid>
              </Grid>
            </Box>
          </Box>
          <Snackbar open={open} autoHideDuration={3000} onClose={handleClose}>
            <Alert severity="error" sx={{ width: "100%" }}>
              Λανθασμένα στοιχεία
            </Alert>
          </Snackbar>
          <Copyright sx={{ mt: 5 }} />
        </Container>
      </Box>
    </ThemeProvider>
  );
}