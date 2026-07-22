const express = require('express')
const router = express.Router()
const { applyJob, myApplications, allApplications, deleteApplication} = require('../controller/applicationController')
const { isLoggedIn, isAdmin} = require('../middleware/auth')

router.post('/apply/:jobId', isLoggedIn, applyJob)
router.get('/my', isLoggedIn, myApplications)
router.get('/all', isLoggedIn, isAdmin, allApplications)
router.delete('/delete/:id', isLoggedIn, deleteApplication)

module.exports = router
