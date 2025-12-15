import { Card, Typography, Button, Box, Grid } from "@mui/material";
import React, { useState } from "react";
import axios from "axios";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import DescriptionIcon from "@mui/icons-material/Description";
import TitleIcon from "@mui/icons-material/Title";
import { SERVER_URL } from "../../../constant/serverUrl";

function ViewProjects({ data, onDelete, onUpdate }) {
  const [editId, setEditId] = useState(null);
  const [editedDescription, setEditedDescription] = useState("");

  const handleDelete = async (id) => {
    if (!window.confirm("Θες σίγουρα να διαγράψεις αυτό το περιεχόμενο;")) return;

    try {
      await axios.delete(`${SERVER_URL}/exclusive/delete/${id}`);
      if (onDelete) onDelete();
    } catch (error) {
      alert("❌ Σφάλμα κατά τη διαγραφή.");
    }
  };

  const handleEditClick = (element) => {
    setEditId(element._id);
    setEditedDescription(element.description || "");
  };

  const handleSave = async (id) => {
    try {
      await axios.put(`${SERVER_URL}/exclusive/update/${id}`, {
        description: editedDescription,
      });
      setEditId(null);
      if (onUpdate) onUpdate();
    } catch (error) {
      alert("❌ Σφάλμα κατά την αποθήκευση.");
    }
  };

  return (
    <div>
      <Typography variant="h5" gutterBottom>
        Περιεχόμενο
      </Typography>
      <Grid container spacing={3}>
        {data &&
          data.map((element) => (
            <Grid item key={element._id}>
              <Card
                style={{
                  padding: "1rem",
                  backgroundColor: "lightgrey",
                  width: 300,
                  height: 500,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <Box display="flex" alignItems="center" justifyContent="space-between">
                  <Box display="flex" alignItems="center">
                    <TitleIcon color="primary" sx={{ mr: 1 }} />
                    <Typography variant="h6">{element.title}</Typography>
                  </Box>
                  <Box display="flex" alignItems="right" flexDirection="column" gap={2}>
                    <Button
                      variant="outlined"
                      color="error"
                      size="small"
                      startIcon={<DeleteIcon />}
                      onClick={() => handleDelete(element._id)}
                      sx={{ mr: 1 }}
                    >
                      Διαγραφη
                    </Button>
                    <Button
                      variant="outlined"
                      size="small"
                      startIcon={<EditIcon />}
                      onClick={() => handleEditClick(element)}
                    >
                      Επεξεργασια
                    </Button>
                  </Box>
                </Box>

                <img
                  src={element.exclusiveURL}
                  alt={element.title}
                  style={{
                    width: "100%",
                    height: 220,
                    objectFit: "cover",
                    marginTop: 8,
                    marginBottom: 8,
                  }}
                />

                <Box
                  sx={{
                    overflowY: "auto",
                    maxHeight: 140,
                    mt: 1,
                  }}
                >
                  <Box display="flex" alignItems="flex-start">
                    <DescriptionIcon color="action" sx={{ mr: 1, mt: 0.5 }} />
                    {editId === element._id ? (
                      <textarea
                        style={{ width: "100%", height: "100%", resize: "none" }}
                        value={editedDescription}
                        onChange={(e) => setEditedDescription(e.target.value)}
                      />
                    ) : (
                      <Typography variant="body2">{element.description}</Typography>
                    )}
                  </Box>
                </Box>

                {editId === element._id && (
                  <Button
                    variant="contained"
                    size="small"
                    sx={{ mt: 2 }}
                    onClick={() => handleSave(element._id)}
                  >
                    Αποθήκευση
                  </Button>
                )}
              </Card>
            </Grid>
          ))}
      </Grid>
    </div>
  );
}

export default ViewProjects;
