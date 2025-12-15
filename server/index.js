const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const multer = require('multer');
require('dotenv/config');
const Razorpay = require("razorpay");

const Audience = require('./models/Audience');
const Creator = require('./models/Creator');
const Exclusive = require('./models/Exclusive');
const Project = require('./models/Project');
const { replaceOne } = require('./models/Audience');
const fs = require('fs');

const app = express();

app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });

app.use(express.static('public'));
app.use('/uploads', express.static('uploads'));

app.post('/users/new', (req, res) => {
  if (req.body.userType === 'creator') {
    const creator = new Creator({
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      pageName: req.body.pageName,
      category: req.body.category,
      email: req.body.email,
      password: req.body.password,
      profileURL: "",
      description: req.body.description,
    });
    currentEmail = req.body.email;
    Creator.create(creator, (err, creator) => {
      res.send(creator);
    });
  } else {
    const audience = new Audience({
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      email: req.body.email,
      password: req.body.password,
    });
    Audience.create(audience, (err, audience) => {
      res.send(audience);
    });
  }
});

app.post('/upload/creator/profile/image/:pageName', upload.single('profileImage'), async (req, res) => {
  const pageName = req.params.pageName;
  const file = req.file;
  const currentEmail = req.body.email;
  console.log(currentEmail)

  if (!file) {
    return res.status(400).send("Δεν βρέθηκε αρχείο στο αίτημα");
  }

  try {
    const publicUrl = `http://localhost:8000/uploads/${file.filename}`;

    if (currentEmail) {
      await Creator.updateOne(
        { email: currentEmail },
        { $set: { profileURL: publicUrl } }
      );
    }

    return res.status(200).send({ message: "Αποθηκεύτηκε Τοπικά", url: publicUrl });
  } catch (error) {
    return res.status(500).send("Σφάλμα στην τοπική αποθήκευση");
  }
});

const SuperUser = require("./models/SuperUser");

app.post('/admin/login', async (req, res) => {
  const { email, password } = req.body;

  const admin = await SuperUser.findOne({ email });
  if (!admin) return res.status(401).send("Δεν υπάρχει τέτοιος χρήστης");

  if (admin.password !== password) {
    return res.status(403).send("Λάθος κωδικός");
  }

  res.status(200).send({ message: "Επιτυχής σύνδεση", email });
});

app.post('/users/login', async(req, res) => {
  if (req.body.userType == 'creator'){
    const creatorUser = await  Creator.findOne({ email: req.body.email });
    if (creatorUser) {
      if(!creatorUser.approved) return res.status(403).send("Ο χρήστης δεν έχει εγκριθεί ακόμα.");
      if (req.body.password == creatorUser.password) {
        return res.status(200).send(creatorUser);
      }
    }
  }else{
    const audienceUser = await Audience.findOne({ email: req.body.email });
    if(audienceUser && req.body.password==audienceUser.password){
      return res.status(200).send(audienceUser);
    }
  }
  return res.status(201).send("ΧΡΗΣΤΗΣ ΔΕΝ ΒΡΕΘΗΚΕ")
});

app.get('/admin/pending-users', async (req, res) => {
  try {
    const pendingCreators = await Creator.find({ approved: false });
    res.json({ creators: pendingCreators });
  } catch (error) {
    res.status(500).json({ message: 'Σφάλμα στην ανάκτηση χρηστών' });
  }
});

app.post('/admin/approve-user', async (req, res) => {
  const { email, userType } = req.body;

  try {
    if (userType === 'creator') {
      const updated = await Creator.findOneAndUpdate(
        { email },
        { approved: true },
        { new: true }
      );
      if (!updated) return res.status(404).json({ message: 'Creator δεν βρέθηκε' });
      res.json({ message: 'Creator εγκρίθηκε', user: updated });
    } else {
      res.status(400).json({ message: 'Μη έγκυρος τύπος χρήστη' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Σφάλμα κατά την έγκριση' });
  }
});

app.post('/admin/reject-user', async (req, res) => {
  const { email, userType } = req.body;

  try {
    if (userType === 'creator') {
      const deleted = await Creator.findOneAndDelete({ email });
      if (!deleted) return res.status(404).json({ message: 'Creator δεν βρέθηκε' });
      res.json({ message: 'Creator απορρίφθηκε και διαγράφηκε' });
    } else {
      res.status(400).json({ message: 'Μη έγκυρος τύπος χρήστη' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Σφάλμα κατά την απόρριψη' });
  }
});

app.delete('/projects/delete/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const deletedProject = await Project.findByIdAndDelete(id);
    if (!deletedProject) {
      return res.status(404).json({ message: 'Το project δεν βρέθηκε' });
    }
    res.json({ message: 'Το project διαγράφηκε επιτυχώς' });
  } catch (error) {
    console.error('Σφάλμα κατά τη διαγραφή:', error);
    res.status(500).json({ message: 'Σφάλμα διαγραφής' });
  }
});

app.put('/projects/update/:id', async (req, res) => {
  const { id } = req.params;
  const { title, description, altitude, difficultyLevel } = req.body;

  try {
    const updatedProject = await Project.findByIdAndUpdate(
      id,
      { title, description, altitude, difficultyLevel },
      { new: true, runValidators: true }
    );

    if (!updatedProject) {
      return res.status(404).json({ message: 'Το project δεν βρέθηκε' });
    }

    res.json({ message: 'Το project ενημερώθηκε επιτυχώς', project: updatedProject });
  } catch (error) {
    console.error('Σφάλμα κατά την ενημέρωση:', error);
    res.status(500).json({ message: 'Σφάλμα ενημέρωσης' });
  }
});

app.post('/projects/new', (req, res) => {
  const project = new Project({
    email: req.body.email,
    pageName: req.body.pageName,
    title: req.body.title,
    description: req.body.description,
    altitude: req.body.altitude,
    difficultyLevel: req.body.difficultyLevel,
    projectURL: req.body.projectURL || "",
    audience: req.body.audience || [],
    routePoints: req.body.routePoints || [],
  });

  project.save((err, savedProject) => {
    if (err) {
      console.error("Σφάλμα στην αποθήκευση νέας πεζοπορίας:", err);
      return res.status(500).send(err.message || "Σφάλμα στην αποθήκευση...");
    }
    res.send(savedProject);
  });
});

app.post('/projects/upload/:pageName', upload.single('projectImage'), async (req, res) => {
  const pageName = req.params.pageName;
  const file = req.file;

  if (!file) {
    console.error('Δεν βρέθηκε αρχείο στο αίτημα.');
    return res.status(400).send("Δεν βρέθηκε αρχείο στο αίτημα");
  }

  try {
    const publicUrl = `http://localhost:8000/uploads/${file.filename}`;

    if (currentEmail) {
      await Project.updateOne(
        {
          email: currentEmail,
          pageName: pageName
        },
        {
          $set: {
            projectURL: publicUrl
          }
        }
      );
    }

    return res.status(200).send({ message: "Ανέβηκε τοπικά", url: publicUrl });
  } catch (error) {
    return res.status(500).send("Σφάλμα κατά την αποθήκευση του αρχείου");
  }
});

app.delete('/exclusive/delete/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const exclusive = await Exclusive.findByIdAndDelete(id);

    if (!exclusive) {
      return res.status(404).json({ message: 'Το περιεχόμενο δεν βρέθηκε' });
    }

    const fileName = exclusive.filename || `${exclusive.title}.jpg`;

    const filePath = path.join(
      __dirname,
      'uploads/creators',
      exclusive.pageName,
      'exclusive',
      exclusive.title,
      fileName
    );

    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    const folderPath = path.dirname(filePath);
    if (fs.existsSync(folderPath)) {
      fs.rmSync(folderPath, { recursive: true, force: true });
    }

    res.json({ message: 'Το περιεχόμενο διαγράφηκε επιτυχώς' });
  } catch (error) {
    console.error('Σφάλμα κατά τη διαγραφή:', error);
    res.status(500).json({ message: 'Σφάλμα διαγραφής' });
  }
});

app.put('/exclusive/update/:id', async (req, res) => {
  const { id } = req.params;
  const { description } = req.body;

  try {
    const updated = await Exclusive.findByIdAndUpdate(
      id,
      { description },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    console.error("Σφάλμα ενημέρωσης:", err);
    res.status(500).json({ message: "Σφάλμα κατά την ενημέρωση" });
  }
});

app.delete('/projects/delete/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const deletedProject = await Project.findByIdAndDelete(id);
    if (!deletedProject) {
      return res.status(404).json({ message: 'Το project δεν βρέθηκε' });
    }
    res.json({ message: 'Το project διαγράφηκε επιτυχώς' });
  } catch (error) {
    console.error('Σφάλμα κατά τη διαγραφή:', error);
    res.status(500).json({ message: 'Σφάλμα διαγραφής' });
  }
});

app.get('/projects', (req, res) => {
  if (req.query.email) {
    Project.find({ email: req.query.email }).then((data) => res.send(data));
  } else if (req.query.pageName) {
    Project.find({ pageName: req.query.pageName }).then((data) => res.send(data));
  } else {
    Project.find({}).then((data) => res.send(data));
  }
});

app.get('/creators', (req, res) => {
  if (req.query.email && req.query.pageName) {
    Creator.find({ email: req.query.email }).then((data) => res.send(data));
  } else {
    Creator.find().then((data) => res.send(data));
  }
});

app.post('/creator/subscribe', (req, res) => {
  Creator.findOneAndUpdate(
    { pageName: req.body.pageName },
    {
      $push: {
        audience: {
          audienceEmail: req.body.audienceEmail,
          firstName: req.body.firstName,
          lastName: req.body.lastName,
        },
      },
    }
  ).then(() =>
    Audience.findOneAndUpdate(
      { email: req.body.audienceEmail },
      {
        $push: {
          creators: {
            pageName: req.body.pageName,
          },
        },
      }
    ).then(() => res.send('subscribed'))
  );
});

app.post('/projects/new', (req, res) => {
  const project = new Project({
    email: req.body.email,
    pageName: req.body.pageName,
    title: req.body.title,
    description: req.body.description,
    altitude: req.body.altitude,
    difficultyLevel: req.body.difficultyLevel,
    projectURL: req.body.projectURL || "",
    audience: req.body.audience || [],
    routePoints: req.body.routePoints || [],
  });

  project.save((err, savedProject) => {
    if (err) {
      console.error("Σφάλμα στην αποθήκευση νέας πεζοπορίας:", err);
      return res.status(500).send(err.message || "Σφάλμα στην αποθήκευση...");
    }
    res.send(savedProject);
  });
});

app.post('/creator/exclusive/view', (req, res) => {
  Exclusive.find({ pageName: req.body.pageName }).then((data) =>{
  const dataArray = data;
  let exclusiveURL;
  if(!Array.isArray(dataArray)){
    dataArray=[dataArray];
  }
  res.send(dataArray)
}
  );
});

app.post('/creator/funds/audience', (req, res) => {
  Creator.findOne({ pageName: req.body.pageName }).then((data) =>
    res.send(data)
  );
});

app.post('/creator/exclusive/new', upload.single('contentFile'), async (req, res) => {
  try {
    const file = req.file;
    if (!file) {
      return res.status(400).send("Δεν βρέθηκε αρχείο στο αίτημα");
    }

    const { email, pageName, title, description } = req.body;

    const exclusiveURL = `http://localhost:8000/uploads/${file.filename}`;

    const exclusive = new Exclusive({
      email,
      pageName,
      title,
      description,
      exclusiveURL,
    });

    const savedExclusive = await exclusive.save();
    res.send(savedExclusive);
  } catch (error) {
    console.error(error);
    res.status(500).send("Σφάλμα κατά τη δημιουργία exclusive");
  }
});

app.post('/exclusive/upload/:pageName', upload.single('contentFile'), async (req, res) => {
  const pageName = req.params.pageName;
  const file = req.file;

  if (!file) {
    return res.status(400).send("Δεν βρέθηκε αρχείο στο αίτημα");
  }

  try {
    const publicUrl = `http://localhost:8000/uploads/${file.filename}`;

    if (currentEmail) {
      await Exclusive.updateOne(
        { email: currentEmail },
        { $set: { exclusiveURL: publicUrl } }
      );
    }

    return res.status(200).send({ message: "Ανέβηκε τοπικά", url: publicUrl });
  } catch (error) {
    return res.status(500).send("Σφάλμα κατά την αποθήκευση του αρχείου");
  }
});

app.post('/audience/info', (req, res) => {
  Audience.findOne({ pageName: req.body.email }).then((data) => res.send(data));
});

app.post('/creators/exclusive', async (req, res) => {
  let pageNames = req.body.pageNames;
  const userEmail = req.body.userEmail;
  let creators = [];

  const audData = await Audience.find({email: userEmail})
  const pageNamesArray = audData[0].creators.map(item => item.pageName);

  const exclusiveData = await Exclusive.find({ pageName: { $in: pageNamesArray } });

  res.send(exclusiveData)
});

mongoose.connect(process.env.DB_CONNECTION, { useNewUrlParser: true }, () => {
  console.log('Συνδέθηκε η Βάση Δεδομένων!');
});

const PORT = process.env.PORT || 8000;

app.listen(PORT);