const Form = require('../models/formModels');

exports.postForm = async (req, res) => {
    try {
        const {name, number, discription, date} = req.body;
        const form = new Form({name, number, discription, date});
        await form.save();
        res.status(201).json({
            success: true,
            message: "Form submitted successfully",
            data: form,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Form submission failed",
        });
    }
}

exports.getForm = async (req, res) => {
    try {
        const forms = await Form.find();
        res.json(forms);
    } catch (err) {
        console.log("error in getting form data", err);
    }
}

exports.postDelete = async (req, res) => {
    try {
        const id = req.params.id;

        await Form.findByIdAndDelete(id);

        res.json({
            success: true,
            message: "Deleted Successfully",
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Delete Failed",
        });
    }
};