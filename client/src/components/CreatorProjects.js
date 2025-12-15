import React, { useState, useEffect } from "react";
import {
  AppBar,
  Toolbar,
  Grid,
  Button,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Slider,
  Card,
  Box,
} from "@mui/material";
import TerrainIcon from "@mui/icons-material/Terrain";
import LandscapeIcon from "@mui/icons-material/Landscape";
import ForestIcon from "@mui/icons-material/Forest";
import TitleIcon from "@mui/icons-material/Title";
import DescriptionIcon from "@mui/icons-material/Description";
import HeightIcon from "@mui/icons-material/Height";
import WhatshotIcon from "@mui/icons-material/Whatshot";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import { styled, alpha } from "@mui/material/styles";
import axios from "axios";
import { SERVER_URL } from "../constant/serverUrl";
import { useHistory, useParams } from "react-router-dom";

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

function CreatorProjects() {
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState("");
  const [minAltitude, setMinAltitude] = useState("");
  const [maxAltitude, setMaxAltitude] = useState("");
  const [difficulty, setDifficulty] = useState([1, 5]);
  const history = useHistory();
  const { pageName } = useParams();

  useEffect(() => {
    axios
      .get(`${SERVER_URL}/projects?pageName=${pageName}`)
      .then((response) => {
        setProjects(response.data);
        setFilteredProjects(response.data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, [pageName]);

  useEffect(() => {
    let filtered = projects;

    if (categoryFilter) {
      filtered = filtered.filter((p) => p.category === categoryFilter);
    }

    if (minAltitude) {
      filtered = filtered.filter((p) => p.altitude >= parseInt(minAltitude));
    }

    if (maxAltitude) {
      filtered = filtered.filter((p) => p.altitude <= parseInt(maxAltitude));
    }

    if (difficulty) {
      filtered = filtered.filter(
        (p) =>
          p.difficultyLevel >= difficulty[0] &&
          p.difficultyLevel <= difficulty[1]
      );
    }

    setFilteredProjects(filtered);
  }, [categoryFilter, minAltitude, maxAltitude, difficulty, projects]);

  const getCategoryIcon = (category) => {
    switch (category) {
      case "Βουνό":
        return <TerrainIcon sx={{ color: "#6B8E23", mr: 0.5 }} />;
      case "Πεδιάδα":
        return <LandscapeIcon sx={{ color: "#8FBC8F", mr: 0.5 }} />;
      case "Εξοχή":
        return <ForestIcon sx={{ color: "#2E8B57", mr: 0.5 }} />;
      default:
        return null;
    }
  };

  const openGoogleMaps = (routePoints) => {
    if (!routePoints || routePoints.length === 0) return;

    const origin = routePoints[0];
    const destination = routePoints[routePoints.length - 1];
    const waypoints = routePoints.slice(1, -1).map((p) => `${p.lat},${p.lng}`).join("|");

    let url = `https://www.google.com/maps/dir/?api=1`;
    url += `&origin=${origin.lat},${origin.lng}`;
    url += `&destination=${destination.lat},${destination.lng}`;
    if (waypoints.length > 0) {
      url += `&waypoints=${waypoints}`;
    }
    url += `&travelmode=walking`;

    window.open(url, "_blank");
  };

  return (
    <>
      <Box>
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

      <Grid
        container
        spacing={4}
        sx={{
          padding: "4rem 2rem 2rem 2rem",
          marginTop: "20px",
          background: "linear-gradient(to bottom right, #F0F8EA, #DAD5C3)",
        }}
      >
        <Grid item xs={12}>
          <Typography variant="h5" sx={{ fontWeight: "bold", color: "#5A3600" }}>
            Έργα του δημιουργού: {pageName}
          </Typography>
        </Grid>
        <Grid
          item
          xs={12}
          sm={3}
          sx={{
            mb: { xs: 2, sm: 0 },
            position: { sm: "sticky" },
            top: { sm: "90px" },
            alignSelf: "flex-start",
          }}
        >
          <Typography
            variant="h6"
            sx={{ mb: 2, fontWeight: "bold", color: "#5A3600" }}
          >
            Φίλτρα
          </Typography>

          <TextField
            label="Ελάχιστο Υψόμετρο"
            type="number"
            fullWidth
            value={minAltitude}
            onChange={(e) => setMinAltitude(e.target.value)}
            sx={{ mb: 2 }}
          />
          <TextField
            label="Μέγιστο Υψόμετρο"
            type="number"
            fullWidth
            value={maxAltitude}
            onChange={(e) => setMaxAltitude(e.target.value)}
            sx={{ mb: 2 }}
          />

          <Typography gutterBottom>Επίπεδο Δυσκολίας</Typography>
          <Slider
            value={difficulty}
            onChange={(e, newValue) => setDifficulty(newValue)}
            valueLabelDisplay="auto"
            min={1}
            max={5}
            sx={{ mb: 2 }}
          />

          <Button
            variant="outlined"
            fullWidth
            onClick={() => {
              setCategoryFilter("");
              setMinAltitude("");
              setMaxAltitude("");
              setDifficulty([1, 5]);
            }}
          >
            Καθαρισμος Φιλτρων
          </Button>
        </Grid>

        <Grid item xs={12} sm={9} container spacing={2}>
          {filteredProjects.length === 0 && (
            <Typography variant="body1" sx={{ color: "#5A3600", m: 2 }}>
              Δεν βρέθηκαν διαδρομές με αυτά τα φίλτρα.
            </Typography>
          )}
          {filteredProjects.map((project, index) => (
            <Grid item xs={12} md={9} key={index} sx={{ mt: 2 }}>
              <Card sx={{ p: 2, backgroundColor: "#f5f5f5", borderRadius: 2 }}>
                <Box display="flex" alignItems="center" mb={1}>
                  <TitleIcon color="primary" sx={{ mr: 1 }} />
                  <Typography variant="h6" flexGrow={1}>
                    {project.title}
                  </Typography>
                  <Button
                    variant="outlined"
                    size="small"
                    startIcon={<OpenInNewIcon />}
                    onClick={() => openGoogleMaps(project.routePoints)}
                  >
                    Χαρτης
                  </Button>
                </Box>

                <Box
                  display="flex"
                  alignItems="flex-start"
                  sx={{
                    maxHeight: "80px",
                    overflowY: "auto",
                    pr: 1,
                    mb: 2,
                  }}
                >
                  <DescriptionIcon color="action" sx={{ mr: 1, mt: 0.5 }} />
                  <Typography
                    variant="body2"
                    sx={{
                      fontStyle: "italic",
                    }}
                  >
                    {project.description || "Χωρίς περιγραφή"}
                  </Typography>
                </Box>

                <Box display="flex" alignItems="center" gap={3} mb={2}>
                  <Box display="flex" alignItems="center">
                    <HeightIcon color="action" sx={{ mr: 0.5 }} />
                    <Typography variant="body2">
                      Υψόμετρο: {project.altitude ?? "---"} μ.
                    </Typography>
                  </Box>
                  <Box display="flex" alignItems="center">
                    <WhatshotIcon color="error" sx={{ mr: 0.5 }} />
                    <Typography variant="body2">
                      Δυσκολία: {project.difficultyLevel ?? "---"}/5
                    </Typography>
                  </Box>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Grid>
    </>
  );
}

export default CreatorProjects;