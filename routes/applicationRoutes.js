import express from 'express';
import Application from '../models/applicationModel.js';

const router = express.Router();

// Route to handle POST /api/applications/
// This is for CREATING a new application from the form data.
router.post('/', async (req, res) => {
  try {
    const uniqueId = `APP-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const applicationData = { ...req.body, applicationReferenceId: uniqueId };

    const newApplication = await Application.create(applicationData);
    res.status(201).json({
      message: 'Application created successfully!',
      applicationId: newApplication.id,
      applicationReferenceId: newApplication.applicationReferenceId
    });
  } catch (error) {
    console.error('Error creating application:', error);
    res.status(400).json({ message: 'Error creating application', error: error.message });
  }
});

// Route to handle GET /api/applications/:id
// This is the "Data Pulling" endpoint. It READS data for one application.
router.get('/:id', async (req, res) => {
    try {
        const application = await Application.findByPk(req.params.id);
        if (!application) {
            return res.status(404).json({ message: 'Application not found' });
        }
        res.status(200).json(application);
    } catch (error) {
        console.error('Error fetching application:', error);
        res.status(500).json({ message: 'Error fetching application' });
    }
});

// Route to handle PUT /api/applications/:id
// This is for UPDATING an existing application's data.
router.put('/:id', async (req, res) => {
    try {
        const application = await Application.findByPk(req.params.id);
        if (!application) {
            return res.status(404).json({ message: 'Application not found' });
        }
        await application.update(req.body);
        res.status(200).json({ message: 'Application updated successfully!' });
    } catch (error) {
        console.error('Error updating application:', error);
        res.status(400).json({ message: 'Error updating application', error: error.message });
    }
});

export default router;

