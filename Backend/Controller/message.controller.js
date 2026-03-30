import Message from "../Models/message.model.js"

export const SendMessage = async (req, res) => {
    try {
        const { name, email, message } = req.body

        if (!name || !email || !message) {
            return res.status(400).json({ msg: "All fields required" });
        }

        const newmessage = await Message.create({ name, email, message })

        return res.status(200).json({ message: "Message Send !" })
    } catch (error) {
        return res.status(500).json({ message: "Message Failed to Send !" })
    }
}