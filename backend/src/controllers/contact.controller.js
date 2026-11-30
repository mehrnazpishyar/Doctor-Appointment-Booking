import { contactSchema } from "../schemas/contact.schema.js";
import { sendContactMessage } from "../services/contact.service.js";

export async function submitContactMessage(req, res) {
  const result = contactSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      message: "Please check your contact form inputs.",
      errors: result.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });
  }

  try {
    await sendContactMessage(result.data);

    return res.status(200).json({
      message: "Your message has been sent successfully.",
    });
  } catch (error) {
    console.error("Contact request failed:", error.name, error.message);

    return res.status(502).json({
      message: "Could not send your message. Please try again later.",
    });
  }
}