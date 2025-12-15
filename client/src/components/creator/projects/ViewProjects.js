import React, { useState } from "react";
import {
  Grid,
  Typography,
  TextField,
  Slider,
  Card,
  Box,
  Button,
} from "@mui/material";
import RouteMap from "./RouteMap";
import DescriptionIcon from "@mui/icons-material/Description";
import HeightIcon from "@mui/icons-material/Height";
import WhatshotIcon from "@mui/icons-material/Whatshot";
import TitleIcon from "@mui/icons-material/Title";
import DeleteIcon from "@mui/icons-material/Delete";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";
import CloseIcon from "@mui/icons-material/Close";

import axios from "axios";
import { SERVER_URL } from "../../../constant/serverUrl";

function ViewProjects({ data, onDelete, onUpdate }) {
  const [editIndex, setEditIndex] = useState(null);
  const [editData, setEditData] = useState({});

  const handleEditClick = (index, project) => {
    setEditIndex(index);
    setEditData({
      title: project.title,
      description: project.description,
      altitude: project.altitude,
      difficultyLevel: project.difficultyLevel,
    });
  };

  const handleCancel = () => {
    setEditIndex(null);
    setEditData({});
  };

  const handleSave = async (id) => {
    try {
      await axios.put(`${SERVER_URL}/projects/update/${id}`, editData);
      if (onUpdate) onUpdate();
      setEditIndex(null);
    } catch (error) {
      alert("❌ Σφάλμα κατά την αποθήκευση.");
    }
  };

  const openGoogleMaps = (routePoints) => {
    if (!routePoints || routePoints.length === 0) return;
    const origin = routePoints[0];
    const destination = routePoints[routePoints.length - 1];
    const waypoints = routePoints.slice(1, -1).map(p => `${p.lat},${p.lng}`).join('|');
    let url = `https://www.google.com/maps/dir/?api=1&origin=${origin.lat},${origin.lng}&destination=${destination.lat},${destination.lng}`;
    if (waypoints.length > 0) url += `&waypoints=${waypoints}`;
    url += `&travelmode=walking`;
    window.open(url, "_blank");
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Είσαι σίγουρος/η ότι θέλεις να διαγράψεις αυτό το project;")) return;
    try {
      await axios.delete(`${SERVER_URL}/projects/delete/${id}`);
      if (onDelete) onDelete(id);
    } catch (error) {
      alert("❌ Σφάλμα κατά τη διαγραφή του project.");
    }
  };

  return (
    <div>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Πεζοπορίες
      </Typography>
      <Grid container spacing={2}>
        {data.map((element, idx) => (
          <Grid item xs={12} md={9} key={idx} sx={{ mt: 2 }}>
            <Card sx={{ p: 2, backgroundColor: "#f5f5f5", borderRadius: 2 }}>
              <Box display="flex" alignItems="center" justifyContent="space-between" mb={1}>
                <Box display="flex" alignItems="center">
                  <TitleIcon color="primary" sx={{ mr: 1 }} />
                  {editIndex === idx ? (
                    <TextField
                      fullWidth
                      variant="standard"
                      value={editData.title}
                      onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                    />
                  ) : (
                    <Typography variant="h6">{element.title}</Typography>
                  )}
                </Box>
                <Box display="flex" gap={1}>
                  {editIndex === idx ? (
                    <>
                      <Button
                        size="small"
                        color="success"
                        variant="outlined"
                        startIcon={<SaveIcon />}
                        onClick={() => handleSave(element._id)}
                      >
                        Αποθηκευση
                      </Button>
                      <Button
                        size="small"
                        color="inherit"
                        variant="outlined"
                        startIcon={<CloseIcon />}
                        onClick={handleCancel}
                      >
                        Ακυρο
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button
                        size="small"
                        variant="outlined"
                        startIcon={<EditIcon />}
                        onClick={() => handleEditClick(idx, element)}
                      >
                        Επεξεργασια
                      </Button>
                      <Button
                        variant="outlined"
                        color="error"
                        size="small"
                        startIcon={<DeleteIcon />}
                        onClick={() => handleDelete(element._id)}
                      >
                        Διαγραφη
                      </Button>
                    </>
                  )}
                </Box>
              </Box>

              <Box display="flex" alignItems="center" mb={1}>
                <DescriptionIcon color="action" sx={{ mr: 1 }} />
                {editIndex === idx ? (
                  <TextField
                    fullWidth
                    variant="standard"
                    value={editData.description}
                    onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                  />
                ) : (
                  <Typography variant="body2" sx={{ fontStyle: "italic" }}>
                    {element.description}
                  </Typography>
                )}
              </Box>

              <Box display="flex" alignItems="center" gap={3} mb={2}>
                <Box display="flex" alignItems="center">
                  <HeightIcon color="action" sx={{ mr: 0.5 }} />
                  {editIndex === idx ? (
                    <TextField
                      type="number"
                      size="small"
                      variant="standard"
                      value={editData.altitude}
                      onChange={(e) => setEditData({ ...editData, altitude: e.target.value })}
                    />
                  ) : (
                    <Typography variant="body2">
                      Ύψος: {element.altitude ?? "---"} m
                    </Typography>
                  )}
                </Box>
                <Box display="flex" alignItems="center">
                  <WhatshotIcon color="error" sx={{ mr: 0.5 }} />
                  {editIndex === idx ? (
                    <TextField
                      type="number"
                      size="small"
                      variant="standard"
                      inputProps={{ min: 1, max: 5 }}
                      value={editData.difficultyLevel}
                      onChange={(e) =>
                        setEditData({ ...editData, difficultyLevel: e.target.value })
                      }
                    />
                  ) : (
                    <Typography variant="body2">
                      Δυσκολία: {element.difficultyLevel ?? "---"}
                    </Typography>
                  )}
                </Box>
              </Box>

              <RouteMap routePoints={element.routePoints} editable={false} />

              <Button
                variant="outlined"
                startIcon={<OpenInNewIcon />}
                sx={{ mt: 2 }}
                onClick={() => openGoogleMaps(element.routePoints)}
              >
                Ανοιγμα στο Google Maps
              </Button>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
}

export default ViewProjects;