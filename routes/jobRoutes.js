const express = require('express')
const router = express.Router()
const { addJob, getJobs, getJobDetails, updateJob, deleteJob } = require('../controller/jobController')
const { isLoggedIn, isAdmin } = require('../middleware/auth')

router.get('/', getJobs)
router.get('/:id', getJobDetails)
router.post('/', isLoggedIn, isAdmin, addJob)
router.put('/:id', isLoggedIn, isAdmin, updateJob)
router.delete('/:id', isLoggedIn, isAdmin, deleteJob)

module.exports = router
