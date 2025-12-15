import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Card,
  Grid,
  Typography,
  CardContent,
  CardMedia,
  CardActions,
  Button,
} from "@mui/material";
import { SERVER_URL } from "../../../constant/serverUrl";
import OndemandVideoIcon from "@mui/icons-material/OndemandVideo";

function Exclusive() {
  const [audienceInfo, setAudienceInfo] = useState();
  const [exclusiveData, setExclusiveData] = useState([]);
  const [userEmail, setUserEmail] = useState("");

  useEffect(() => {
    const email = localStorage.getItem("email");
    setUserEmail(email);
  }, []);

  useEffect(() => {
    axios
      .post(SERVER_URL + "/audience/info", {
        email: localStorage.getItem("email"),
      })
      .then((response) => {
        setAudienceInfo(response.data);

        const creators = response.data.creators.map((el) => el.pageName);

        axios
          .post(SERVER_URL + "/creators/exclusive", {
            pageNames: creators,
            userEmail: localStorage.getItem("email"),
          })
          .then((response) => {
            setExclusiveData(response.data);
          })
          .catch((err) => console.error(err));
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div style={{ paddingTop: "1.5rem", paddingInline: "2rem" }}>
      <Typography variant="h5" sx={{ mb: 2, fontWeight: "bold", color: "#5A3600" }}>
        Δες το περιεχόμενο από τις συνδρομές σου!
      </Typography>
      <Grid container spacing={3}>
        {exclusiveData.map((element) => (
          <Grid item xs={12} sm={6} md={4} key={element._id}>
            <Card
              sx={{
                bgcolor: "#2c2c2c",
                color: "white",
                borderRadius: 3,
                boxShadow: 3,
              }}
            >
              <CardMedia
                component="video"
                src={element.exclusiveURL}
                controls
                sx={{ height: 250 }}
              />
              <CardContent sx={{ height: 300, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div>
                  <Typography variant="h6">{element.title}</Typography>
                  <Typography variant="body2" sx={{ color: "#aaa", fontStyle: "italic" }}>
                    Από: {element.pageName}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      mt: 1,
                      color: "#ccc",
                      maxHeight: 60,
                      overflowY: "auto",
                      whiteSpace: "pre-line",
                    }}
                  >
                    {element.description}
                  </Typography>
                  <Typography variant="caption" sx={{ mt: 1, display: "block", color: "#888" }}>
                    {new Date(element.date).toLocaleDateString()}
                  </Typography>
                </div>

                <Grid container alignItems="center" spacing={1} sx={{ mt: 2 }}>
                  <Grid item>
                    <OndemandVideoIcon sx={{ color: "#00bcd4" }} />
                  </Grid>
                  <Grid item>
                    <Typography variant="body2" sx={{ color: "#00bcd4" }}>
                      Video Περιεχόμενο
                    </Typography>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
}

export default Exclusive;