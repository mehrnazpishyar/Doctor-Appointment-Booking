import "dotenv/config";

export async function sendContactMessage(data) {
    const serviceId = process.env.EMAILJS_SERVICE_ID;
    const templateId = process.env.EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.EMAILJS_PUBLIC_KEY;
    const privateKey = process.env.EMAILJS_PRIVATE_KEY;

    if (!serviceId || !templateId || !publicKey) {
        throw new Error("Contact email configuration is missing");
    }

    const payload = {
        service_id: serviceId,
        template_id: templateId,
        user_id: publicKey,
        template_params: {
            username: data.username,
            email: data.email,
            phoneNumber: data.phoneNumber,
            subject: data.subject,
            message: data.message,
        },
    };

    if (privateKey) {
        payload.accessToken = privateKey;
    }

    const response = await fetch(
        "https://api.emailjs.com/api/v1.0/email/send",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
            signal: AbortSignal.timeout(15000),
        }
    );

    if (!response.ok) {
        const details = await response.text();
        console.error("EmailJS request failed:", response.status);
        console.error("EmailJS details:", details);
        throw new Error("Email delivery failed");
    }
}