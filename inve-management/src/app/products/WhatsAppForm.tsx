"use client";
import { useState } from "react";

const WhatsAppForm = () => {
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);

  const sendMessage = async () => {
    setSending(true);
    try {
      const res = await fetch("/api/whatsapp/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ to: phone, message }),
      });
      const data = await res.json();
      if (data.success) {
        setSuccess(true);
        setPhone("");
        setMessage("");
      } else {
        alert("Failed to send message");
      }
    } catch (err) {
      alert("Error sending message");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="p-4 bg-white rounded shadow w-full max-w-sm">
      <h2 className="font-bold mb-2">Send WhatsApp Message</h2>
      <input
        type="text"
        placeholder="Recipient Phone (with country code)"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        className="border px-2 py-1 mb-2 w-full rounded"
      />
      <textarea
        placeholder="Message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="border px-2 py-1 mb-2 w-full rounded"
      />
      <button
        onClick={sendMessage}
        disabled={sending}
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        {sending ? "Sending..." : "Send via WhatsApp"}
      </button>
      {success && <p className="text-green-500 mt-2">Message sent!</p>}
    </div>
  );
};

export default WhatsAppForm;
