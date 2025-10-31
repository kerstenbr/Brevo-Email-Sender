import "dotenv/config";
import axios from "axios";
import express from "express";

const app = express();

app.use(express.json());

const PORT = 5555;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});

app.get("/sendEmail", (request, response) => {
  const API_KEY = process.env.API_KEY;
  const URL = "https://api.brevo.com/v3/smtp/email";

  if (!API_KEY) {
    return response.status(500).json({ message: "Chave API não encontrada" });
  }

  const emailData = {
    sender: {
      name: "",
      email: "",
    },
    to: [{ email: "", name: "" }],
    subject: "Teste de envio de email via API Brevo",
    htmlContent: "<html><body><h1>Este é um email de teste enviado via API Brevo</h1></body></html>",
  };

  try {
    axios.post(URL, emailData, {
      headers: {
        "Content-Type": "application/json",
        "api-key": API_KEY,
      },
    });

    return response.status(200).json({ message: "Email enviado com sucesso" });
  } catch (error) {
    return response.status(500).json({ message: "Erro ao enviar email", error: error.message });
  }
});
