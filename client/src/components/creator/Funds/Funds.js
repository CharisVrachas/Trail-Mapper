import * as React from "react";
import axios from "axios";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Grid, Typography } from "@mui/material";
import { SERVER_URL } from "../../../constant/serverUrl";

function createData(name, calories, fat, carbs, protein) {
  return { name, calories, fat, carbs, protein };
}

export default function Funds() {
  const [supporters, setSupporters] = React.useState([]);
  const [projects, setProjects] = React.useState([]);

  React.useEffect(() => {
    axios
      .post(SERVER_URL + "/creator/funds/audience", {
        pageName: localStorage.getItem("pageName"),
      })
      .then((response) => {
        console.log(response.data.audience);
        setSupporters(response.data.audience);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <React.Fragment>
      <Grid
        container
        style={{ marginTop: ".5rem", paddingInline: "1rem" }}
        spacing={3}
      >
        <Grid item xs={5}>
          <Typography variant="h5" sx={{ mb: 2 }} gutterBottom style={{ color: "black" }}>
            Συνδρομητές
          </Typography>
          <TableContainer component={Paper} sx={{ backgroundColor: "#e8f5e9" }}>
            <Table sx={{ minWidth: 500 }} aria-label="simple table">
              <TableHead sx={{ backgroundColor: "#2e7d32" }}>
                <TableRow>
                  <TableCell sx={{ color: "white" }}>Όνομα</TableCell>
                  <TableCell align="right" sx={{ color: "white" }}>
                    Email
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody sx={{ backgroundColor: "#f1f8e9" }}>
                {supporters.length > 0 &&
                  supporters.map((row) => (
                    <TableRow
                      key={row.audienceEmail}
                      sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                    >
                      <TableCell component="th" scope="row" sx={{ color: "black" }}>
                        {row.firstName + " " + row.lastName}
                      </TableCell>
                      <TableCell align="right" sx={{ color: "black" }}>
                        {row.audienceEmail}
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Grid>
      </Grid>
    </React.Fragment>
  );
}