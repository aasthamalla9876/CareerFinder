const JobModel = require('../models/jobModel')

exports.addJob = async (req, res) => {
    const { title, company, location, description, salary } = req.body

    if (!title || !company || !location || !description || !salary) {
        return res.status(400).json({ error: 'All fields are required.' })
    }

    let job = await JobModel.create({ title, company, location, description, salary })
    if (!job) {
        return res.status(400).json({ error: 'Something went wrong.' })
    }

    res.send({ message: 'Job added successfully.', job })
}

exports.getJobs = async (req, res) => {
    const search = req.query.search || ''
    let jobs = await JobModel.find({
        $or: [
            { title: { $regex: search, $options: 'i' } },
            { company: { $regex: search, $options: 'i' } },
            { location: { $regex: search, $options: 'i' } }
        ]
    }).sort({ createdAt: -1 })

    res.send(jobs)
}

exports.getJobDetails = async (req, res) => {
    let job = await JobModel.findById(req.params.id)
    if (!job) {
        return res.status(404).json({ error: 'Job not found.' })
    }

    res.send(job)
}

exports.updateJob = async (req, res) => {
    let job = await JobModel.findByIdAndUpdate(req.params.id, req.body, { new: true })
    if (!job) {
        return res.status(404).json({ error: 'Job not found.' })
    }

    res.send({ message: 'Job updated successfully.', job })
}

exports.deleteJob = async (req, res) => {
    let job = await JobModel.findByIdAndDelete(req.params.id)
    if (!job) {
        return res.status(404).json({ error: 'Job not found.' })
    }

    res.send({ message: 'Job deleted successfully.' })
}
