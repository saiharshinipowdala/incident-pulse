const mongoose = require('mongoose');
const Incident = require('../models/Incident');

exports.getIncidents = async (req, res) => {
  try {
    const { status, severity, search } = req.query;
    const filter = {};
    if (status && status !== 'All') filter.status = status;
    if (severity && severity !== 'All') filter.severity = severity;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { service: { $regex: search, $options: 'i' } },
      ];
    }
    const incidents = await Incident.find(filter).sort({ createdAt: -1 });
    res.status(200).json(incidents);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch incidents', error: error.message });
  }
};

exports.createIncident = async (req, res) => {
  try {
    const { title, service, severity, description } = req.body;
    if (!title || !service) {
      return res.status(400).json({ message: 'Title and service are required.' });
    }
    const incident = await Incident.create({ title, service, severity, description });
    res.status(201).json(incident);
  } catch (error) {
    res.status(400).json({ message: 'Invalid incident data', error: error.message });
  }
};

exports.updateIncident = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid incident ID format.' });
    }
    const updated = await Incident.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ message: 'Incident not found.' });
    res.status(200).json(updated);
  } catch (error) {
    res.status(400).json({ message: 'Failed to update incident', error: error.message });
  }
};

exports.deleteIncident = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid incident ID format.' });
    }
    const deleted = await Incident.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: 'Incident not found.' });
    res.status(200).json({ message: 'Incident deleted successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete incident', error: error.message });
  }
};