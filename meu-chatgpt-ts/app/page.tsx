"use client";
import { useState } from "react";

export default function Home() {
  const [message, setMessage] = useState("");
  const [prompt, setPrompt] = useState("");
  const [reply, setReply] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const [loadingChat, setLoadingChat] = useState(false);
  const [loadingImage, setLoadingImage] = useState(false);

  async function sendMessage() {
    if (!message.trim()) return;

    setLoadingChat(true);
    setReply("");

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message }),
    });

    const data = await res.json();

    if (data.error) {
      setReply("Erro: " + data.error);
    } else {
      setReply(data.reply);
    }

    setLoadingChat(false);
  }

  async function generateImage() {
    if (!prompt.trim()) return;

    setLoadingImage(true);
    setImageUrl("");

    const res = await fetch("/api/image", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt }),
    });

    const data = await res.json();

    if (data.error) {
      alert("Erro: " + data.error);
    } else {
      setImageUrl(data.image);
    }

    setLoadingImage(false);
  }

  return (
    <div style={{ padding: 30, fontFamily: "Arial", maxWidth: 900, margin: "auto" }}>
      <h1 style={{ textAlign: "center" }}>ChatGPT + Gerador de Imagens</h1>

      <hr style={{ margin: "30px 0" }} />

      <h2>💬 Chat</h2>
      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Digite sua pergunta..."
        style={{
          width: "100%",
          padding: 12,
          borderRadius: 8,
          border: "1px solid gray",
          marginBottom: 10,
        }}
      />

      <button
        onClick={sendMessage}
        style={{
          width: "100%",
          padding: 12,
          borderRadius: 8,
          border: "none",
          background: "black",
          color: "white",
          cursor: "pointer",
        }}
      >
        {loadingChat ? "Respondendo..." : "Enviar Pergunta"}
      </button>

      <div style={{ marginTop: 20 }}>
        <h3>Resposta:</h3>
        <div
          style={{
            background: "#eee",
            padding: 15,
            borderRadius: 10,
            minHeight: 60,
          }}
        >
          {reply}
        </div>
      </div>

      <hr style={{ margin: "30px 0" }} />

      <h2>🎨 Gerador de Imagens IA</h2>
      <input
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Descreva a imagem..."
        style={{
          width: "100%",
          padding: 12,
          borderRadius: 8,
          border: "1px solid gray",
          marginBottom: 10,
        }}
      />

      <button
        onClick={generateImage}
        style={{
          width: "100%",
          padding: 12,
          borderRadius: 8,
          border: "none",
          background: "blue",
          color: "white",
          cursor: "pointer",
        }}
      >
        {loadingImage ? "Gerando..." : "Gerar Imagem"}
      </button>

      {imageUrl && (
        <div style={{ marginTop: 20, textAlign: "center" }}>
          <h3>Imagem gerada:</h3>
          <img
            src={imageUrl}
            alt="Imagem gerada"
            width="400"
            style={{ borderRadius: 12 }}
          />
        </div>
      )}
    </div>
  );
}