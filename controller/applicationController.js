import ApplicationModel from '../models/applicationModel.js'

export const applyJob = async (req, res) => {
    try {
        let application = await ApplicationModel.create({
            userId: req.user._id,
            jobId: req.params.jobId
        })

        res.send({
            message: 'Applied successfully.',
            application
        })
    }
    catch (err) {
        if (err.code === 11000) {
            return res.status(400).json({
                error: 'You already applied to this job.'
            })
        }

        res.status(400).json({
            error: 'Something went wrong.'
        })
    }
}

export const myApplications = async (req, res) => {
    let applications = await ApplicationModel.find({
        userId: req.user._id
    })
        .populate('jobId')
        .sort({ appliedAt: -1 })

    res.send(applications)
}

export const allApplications = async (req, res) => {
    let applications = await ApplicationModel.find()
        .populate('userId', 'username email')
        .populate('jobId', 'title company location')
        .sort({ appliedAt: -1 })

    res.send(applications)
}

export const deleteApplication = async (req, res) => {
    try {
        await ApplicationModel.findByIdAndDelete(req.params.id)

        res.json({
            message: 'Application deleted successfully'
        })
    } catch (error) {
        res.status(500).json({
            error: 'Failed to delete application'
        })
    }
}