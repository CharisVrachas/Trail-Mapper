import React, { useState, useEffect } from "react";
import { Link, useHistory } from "react-router-dom";
import TitleIcon from "@mui/icons-material/Title";
import TerrainIcon from "@mui/icons-material/Terrain";
import LandscapeIcon from "@mui/icons-material/Landscape";
import ForestIcon from "@mui/icons-material/Forest";

import axios from "axios";
import {
  Grid,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Typography,
  Button,
  FormControl,
  InputLabel,
  Radio,            
  RadioGroup,       
  FormControlLabel,
  Select,
  Box,
  MenuItem,
} from "@mui/material";
import { SERVER_URL } from "../constant/serverUrl";

function Creators() {
  const history = useHistory();
  const [subscriptions, setSubscriptions] = useState({});
  const [creators, setCreators] = useState([]);
  const [filteredCreators, setFilteredCreators] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState("");

  useEffect(() => {
    axios
      .get(SERVER_URL + "/creators")
      .then((response) => {
        const approvedCreators = response.data.filter(creator => creator.approved);
        setCreators(approvedCreators);
        setFilteredCreators(approvedCreators);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  useEffect(() => {
    if (categoryFilter) {
      setFilteredCreators(creators.filter((c) => c.category === categoryFilter));
    } else {
      setFilteredCreators(creators);
    }
  }, [categoryFilter, creators]);

  const handleSubscribe = (creatorName) => {
    const amount = subscriptions[creatorName] || 10;
    history.push("/login");
  };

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

  return (
    <Grid
      container
      spacing={4}
      sx={{
        padding: "4rem",
      }}
    >
      <Grid item xs={12} sm={3} sx={{ mb: { xs: 2, sm: 0 } }}>
        <Typography
          variant="h6"
          sx={{ mb: 2, fontWeight: "bold", color: "#5A3600" }}
        >
          Φίλτρο Κατηγορίας
        </Typography>
        <FormControl fullWidth>
          <InputLabel id="category-filter-label">Κατηγορία</InputLabel>
          <Select
            labelId="category-filter-label"
            value={categoryFilter}
            label="Κατηγορία"
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <MenuItem value="">
              <em>Όλες</em>
            </MenuItem>
            <MenuItem value="Βουνό">Βουνό</MenuItem>
            <MenuItem value="Πεδιάδα">Πεδιάδα</MenuItem>
            <MenuItem value="Εξοχή">Εξοχή</MenuItem>
          </Select>
        </FormControl>
        <Button
          variant="outlined"
          fullWidth
          sx={{ mt: 2 }}
          onClick={() => setCategoryFilter("")}
        >
          Καθαρισμος Φιλτρου
        </Button>
      </Grid>

      <Grid item xs={12} sm={9} container spacing={4}>
        {filteredCreators.length === 0 && (
          <Typography variant="body1" sx={{ color: "#5A3600", m: 2 }}>
            Δεν βρέθηκαν όμιλοι πεζοπορίας με αυτή την κατηγορία.
          </Typography>
        )}
        {filteredCreators.map((creator, index) => (
          <Grid item key={index} xs={12} sm={6} md={4} lg={5}>
            <Link
              to={`/creator/${creator.pageName}`}
              style={{ textDecoration: "none" }}
            >
              <Card
                sx={{
                  maxWidth: 400,
                  mx: "auto",
                  borderRadius: 3,
                  backgroundColor: "#fffaf3",
                  color: "#333",
                  boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-5px)",
                    boxShadow: "0 8px 24px rgba(0, 0, 0, 0.15)",
                  },
                }}
              >
                <CardMedia
                  component="img"
                  height="200"
                  image={creator.profileURL}
                  alt={creator.pageName}
                  sx={{
                    objectFit: "cover",
                    padding: 1,
                    borderRadius: 2,
                  }}
                />
                <CardContent>
                  <Typography
                    gutterBottom
                    variant="h6"
                    component="div"
                    sx={{
                      fontWeight: "bold",
                      color: "#5A3600",
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    {creator.pageName}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: "#444",
                      mb: 1,
                      display: "flex",
                      alignItems: "flex-start",
                      maxHeight: "60px", 
                      overflow: "auto", 
                      pr: 1, 
                    }}
                  >
                    <TitleIcon sx={{ mr: 1, mt: "2px", color: "#777" }} />
                    <Box component="span" sx={{ overflowWrap: "break-word" }}>
                      {creator.description}
                    </Box>
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: "#444",
                      mb: 1,
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    {getCategoryIcon(creator.category)}
                    {creator.category}
                  </Typography>
                </CardContent>
              </Card>
            </Link>

            <CardActions
              sx={{
                px: 2,
                pb: 2,
                display: "flex",
                flexDirection: "column",
                gap: 1,
              }}
            >
              <Button
                fullWidth
                variant="contained"
                onClick={() => handleSubscribe(creator.pageName)}
                sx={{
                  backgroundColor: "#FFD700",
                  color: "#000",
                  fontWeight: "bold",
                  borderRadius: 2,
                  "&:hover": {
                    backgroundColor: "#FFC107",
                  },
                }}
              >
                Εγγραφη
              </Button>
            </CardActions>
          </Grid>
        ))}
      </Grid>
    </Grid>
  );
}

export default Creators;