import * as React from "react";
import { styled, alpha } from "@mui/material/styles";
import {
  AppBar,
  Box,
  Toolbar,
  Button,
  Grid,
} from "@mui/material";
import { Switch, Route, useHistory } from "react-router-dom";
import Creators from "./audience/creators/Creators";
import Projects from "./audience/creators/Projects";
import Exclusive from "./audience/creators/Exclusive";
import CreatorProjects from "./audience/creators/CreatorProjects";

export default function Home() {
  const history = useHistory();

  React.useEffect(() => {
    if (!localStorage.getItem("email")) {
      history.replace("/login");
    }
  }, []);

  return (
    <React.Fragment>
      <Box sx={{ flexGrow: 1, backgroundColor: "#e8f5e9", minHeight: "100vh" }}>
        <AppBar position="static" sx={{ backgroundColor: "#2e7d32" }}>
          <Toolbar>
            <Grid container justifyContent="space-between" alignItems="center">
              <Grid item>
                <Button
                  sx={{
                    color: "white",
                    fontWeight: "bold",
                    "&:hover": { backgroundColor: "#388e3c" },
                  }}
                  onClick={() => history.push("/audiencedashboard/creators")}
                >
                  Ομιλοι Πεζοποριας
                </Button>
                <Button
                  sx={{
                    color: "white",
                    fontWeight: "bold",
                    "&:hover": { backgroundColor: "#388e3c" },
                  }}
                  onClick={() => history.push("/audiencedashboard/projects")}
                >
                  Πεζοποριες
                </Button>
                <Button
                  sx={{
                    color: "white",
                    fontWeight: "bold",
                    "&:hover": { backgroundColor: "#388e3c" },
                  }}
                  onClick={() => history.push("/audiencedashboard/exclusive")}
                >
                  Περιεχομενο
                </Button>
              </Grid>
              <Grid item>
                <Button sx={{ color: "white", fontWeight: "bold" }} disableRipple>
                  {localStorage.getItem("firstName")}
                </Button>
                <Button
                  sx={{
                    color: "white",
                    fontWeight: "bold",
                    "&:hover": { backgroundColor: "#388e3c" },
                  }}
                  onClick={() => {
                    localStorage.removeItem("email");
                    history.replace("/login");
                  }}
                >
                  Αποσυνδεση
                </Button>
              </Grid>
            </Grid>
          </Toolbar>
        </AppBar>

        <Switch>
          <Route path="/audiencedashboard/creators">
            <Creators />
          </Route>
          <Route path="/audiencedashboard/projects">
            <Projects />
          </Route>
          <Route path="/audiencedashboard/exclusive">
            <Exclusive />
          </Route>
          <Route path="/audiencedashboard/audience/:pageName/" component={CreatorProjects} />
        </Switch>
      </Box>
    </React.Fragment>
  );
}