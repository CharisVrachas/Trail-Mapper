import "./App.css";
import {
  BrowserRouter as Router,
  Switch,
  Route,
  Redirect,
} from "react-router-dom";
import SignUpCreator from "./components/SignUpCreator";
import SignUpAudience from "./components/SignUpAudience";
import Login from "./components/Login";
import CreatorDashboard from "./components/CreatorDashboard";
import AudienceDashboard from "./components/AudienceDashboard";
import Home from "./components/Home";
import CreatorProjects from "./components/CreatorProjects";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import AdminLogin from "./components/AdminLogin";
import AdminDashboard from "./components/AdminDashboard";
import ProtectedAdminRoute from "./components/ProtectedAdminRoute";

const theme = createTheme({
  palette: {
    type: "dark",
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Switch>
          <Route path="/adminlogin" component={AdminLogin} />
          <Route path="/admindashboard">
            <ProtectedAdminRoute>
              <AdminDashboard />
            </ProtectedAdminRoute>
          </Route>
          <Route path="/creator/:pageName" component={CreatorProjects} />
          <Route path="/audiencedashboard">
            <AudienceDashboard />
          </Route>
          <Route path="/creatordashboard">
            <CreatorDashboard />
          </Route>
          <Route path="/login">
            <Login />
          </Route>
          <Route path="/signupaudience">
            <SignUpAudience />
          </Route>
          <Route path="/signupcreator">
            <SignUpCreator />
          </Route>
          <Route path="/home/projects">
            <Home />
          </Route>
          <Route path="/home/creators">
            <Home />
          </Route>
          <Route path="/" exact>
            <Redirect to="/home/creators" />
          </Route>
        </Switch>
      </Router>
    </ThemeProvider>
  );
}

export default App;
