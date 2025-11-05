const Contact = require("../model/contact");



const addContact = async (req, res) => {
    try {
        const { name, email, phone } = req.body;
        if (!(name && email && phone)) {
            return res.status(400).json({ status: false, message: 'required' });
        }
        const contact = await Contact({ name, email, phone });
        await contact.save();
        return res.status(201).json({ status: true, data: contact, message: 'added' });
    } catch (error) {
        return res.status(500).json({ status: false, message: error.message });
    }
}

const getContact = async (req, res) => {
    try {
        const contact = await Contact.find();

        if (!contact) {
            return res.status(400).json({ status: false, message: 'not found' });
        }

        return res.status(201).json({ status: true, data: contact, message: 'get it' });
    } catch (error) {
        return res.status(500).json({ status: false, message: error.message });
    }
}

const deleteContact = async (req, res) => {
    try {
        await Contact.findOneAndDelete({ _id: req.params.id });

        return res.status(201).json({ status: true, message: 'delete it' });
    } catch (error) {
        return res.status(500).json({ status: false, message: error.message });
    }
}

const updateContact = async (req, res) => {
    try {
        const { name, email, phone } = req.body;


        if (!(name && email && phone)) {
            return res.status(400).json({ status: false, message: 'All fields are required' });
        }


        const updatedContact = await Contact.findOneAndUpdate({ _id: req.params.id }, req.body, { new: true }
        );

        if (!updatedContact) {
            return res.status(404).json({ status: false, message: 'Contact not found' });
        }


        return res.status(200).json({ status: true, message: 'Contact updated successfully', data: updatedContact });
    } catch (error) {
        return res.status(500).json({ status: false, message: error.message });
    }
};




module.exports = {
    addContact,
    getContact,
    deleteContact,
    updateContact
}

