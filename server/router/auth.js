const express = require('express');
const { addContact, getContact, deleteContact, updateContact } = require('../controllers/auth');
const router = express.Router();

router.post('/add-contact', addContact);

router.get('/get-contact', getContact);

router.delete('/delete-contact/:id', deleteContact);

router.patch('/update-contact/:id', updateContact);

module.exports = router;
