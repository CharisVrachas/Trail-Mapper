import React from "react";
import { styled, alpha } from "@mui/material/styles";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Button from "@mui/material/Button";
import TerrainIcon from "@mui/icons-material/Terrain";
import Grid from "@mui/material/Grid";
import { useHistory } from "react-router-dom";
import { Switch, Route } from "react-router-dom";

import Creators from "./Creators";
import Projects from "./Projects";

const NavbarContainer = styled(AppBar)(({ theme }) => ({
  background: "linear-gradient(90deg, #5C7F67 0%, #A0B49C 50%, #DAD5C3 100%)",
  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)",
}));

const NavbarButton = styled(Button)(({ theme }) => ({
  color: "#F0ECE2",
  textTransform: "none",
  fontWeight: 600,
  fontSize: "1rem",
  paddingLeft: theme.spacing(3),
  paddingRight: theme.spacing(3),
  "&:hover": {
    backgroundColor: alpha("#FFFFFF", 0.15),
  },
}));

const ActionButton = styled(Button)(({ theme }) => ({
  backgroundColor: "#6B8E23",
  color: "white",
  fontWeight: 600,
  borderRadius: 12,
  textTransform: "none",
  padding: theme.spacing(1, 4),
  boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
  transition: "background-color 0.3s ease",
  "&:hover": {
    backgroundColor: "#556B2F",
  },
}));

export default function Home() {
  const history = useHistory();

  return (
    <React.Fragment>
      <Box sx={{ backgroundColor: "#FAF9F6" }}>
        <NavbarContainer position="fixed">
          <Toolbar>
            <Grid container alignItems="center" justifyContent="space-between">
              <Grid item>
                <Grid container alignItems="center" spacing={2} sx={{ ml: 3 }}>
                  <Grid item>
                    <NavbarButton
                      startIcon={<TerrainIcon />}
                      onClick={() => history.push("/home/creators")}
                      disableRipple
                    >
                      TrailMapper
                    </NavbarButton>
                  </Grid>
                  <Grid item>
                    <NavbarButton
                      sx={{ borderBottom: "3px solid #C2B280" }}
                      onClick={() => history.push("/home/creators")}
                    >
                      Όμιλοι Πεζοπορίας
                    </NavbarButton>
                  </Grid>
                  <Grid item>
                    <NavbarButton
                      sx={{ borderBottom: "3px solid #C2B280" }}
                      onClick={() => history.push("/home/projects")}
                    >
                      Πεζοπορίες
                    </NavbarButton>
                  </Grid>
                </Grid>
              </Grid>
              <Grid item sx={{ mr: 3 }}>
                <ActionButton onClick={() => history.push("/signupcreator")}>
                  Εγγραφή
                </ActionButton>
                <ActionButton sx={{ ml: 2 }} onClick={() => history.push("/login")}>
                  Σύνδεση
                </ActionButton>
              </Grid>
            </Grid>
          </Toolbar>
        </NavbarContainer>
      </Box>

      <Box
        sx={{
          marginTop: "80px",
          minHeight: "100vh",
          background: "linear-gradient(to bottom right, #F0F8EA, #DAD5C3)",
        }}
      >
        <Switch>
          <Route path="/home/creators">
            <Creators />
          </Route>
          <Route path="/home/projects">
            <Projects />
          </Route>
        </Switch>
      </Box>
    </React.Fragment>
  );
}