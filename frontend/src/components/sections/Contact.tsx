
import { useState, type FormEvent } from "react";

import {
  ArrowUpRight,
  Mail,
  MessageCircle,
  Camera,
  Send,
  CheckCircle2,
} from "lucide-react";

import "./css/Contact.css";

// API Backend
const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000";

// Contact Information
const WHATSAPP_NUMBER = "6285798162625";
const EMAIL_ADDRESS = "kaboomistudios@gmail.com";
const INSTAGRAM_URL = "https://www.instagram.com/kaboomistudios/";

const DIRECT_MESSAGE =
  "Halo! Saya tertarik dengan layanan website Anda. Boleh saya bertanya lebih lanjut?";

const whatsappDirectUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  DIRECT_MESSAGE
)}`;

const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL_ADDRESS}`;

function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConfirming, setIsConfirming] = useState(false);

  const [feedback, setFeedback] = useState("");
  const [feedbackType, setFeedbackType] = useState<
    "success" | "error" | ""
  >("");

  const [pendingLeadId, setPendingLeadId] = useState<string | null>(null);
  const [pendingWhatsappUrl, setPendingWhatsappUrl] = useState("");
  const [isConfirmed, setIsConfirmed] = useState(false);

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (isSubmitting || isConfirming) return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    const leadData = {
      nama: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      layanan: String(formData.get("service") || "").trim(),
      detail_proyek: String(formData.get("message") || "").trim(),
    };

    const whatsappWindow = window.open("about:blank", "_blank");

    setIsSubmitting(true);
    setFeedback("");
    setFeedbackType("");
    setIsConfirmed(false);
    setPendingLeadId(null);
    setPendingWhatsappUrl("");

    try {
      // 1. Simpan lead dengan status pending
      const response = await fetch(`${API_URL}/api/leads`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(leadData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.errors?.[0]?.message ||
            result.message ||
            "Gagal menyimpan data. Silakan coba lagi."
        );
      }

      const leadId = result.data?.id;

      if (!leadId) {
        throw new Error("ID data tidak ditemukan dari server.");
      }

      // 2. Buat pesan WhatsApp
      const whatsappMessage = `
Halo! Saya tertarik untuk menggunakan layanan KABOOM! STUDIOS.

Berikut informasi proyek saya:

Nama: ${leadData.nama}
Email: ${leadData.email}
Layanan: ${leadData.layanan}

Detail Proyek:
${leadData.detail_proyek}

Saya ingin berdiskusi lebih lanjut mengenai proyek ini. Terima kasih!
      `.trim();

      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        whatsappMessage
      )}`;

      // 3. Simpan ID dan URL untuk proses konfirmasi
      setPendingLeadId(leadId);
      setPendingWhatsappUrl(whatsappUrl);

      // 4. Arahkan tab ke WhatsApp
      if (whatsappWindow) {
        whatsappWindow.location.href = whatsappUrl;
        whatsappWindow.opener = null;
      }

      // 5. Informasi kepada pengunjung
      setFeedback(
        whatsappWindow
          ? "Data tersimpan sementara. Silakan kirim pesan melalui WhatsApp, lalu kembali ke halaman ini untuk konfirmasi."
          : "Data tersimpan sementara. Browser memblokir tab WhatsApp. Gunakan tautan di bawah untuk melanjutkan."
      );

      setFeedbackType("success");

      // 6. Kosongkan formulir
      form.reset();

    } catch (error) {
      console.error("Contact Form Error:", error);

      if (whatsappWindow && !whatsappWindow.closed) {
        whatsappWindow.close();
      }

      setFeedback(
        error instanceof Error
          ? error.message
          : "Terjadi kesalahan. Silakan coba lagi."
      );

      setFeedbackType("error");

    } finally {
      setIsSubmitting(false);
    }
  };

  // Konfirmasi pengiriman WhatsApp
  const handleConfirmSubmission = async () => {
    if (!pendingLeadId || isConfirming || isConfirmed) return;

    setIsConfirming(true);
    setFeedback("");
    setFeedbackType("");

    try {
      const response = await fetch(
        `${API_URL}/api/leads/${encodeURIComponent(pendingLeadId)}/confirm`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Gagal mengonfirmasi pesan."
        );
      }

      setIsConfirmed(true);
      setPendingLeadId(null);

      setFeedback(
        "Konfirmasi berhasil! Terima kasih sudah menghubungi kami. Kami akan meninjau proyek Anda."
      );

      setFeedbackType("success");

    } catch (error) {
      console.error("Lead Confirmation Error:", error);

      setFeedback(
        error instanceof Error
          ? error.message
          : "Terjadi kesalahan saat mengonfirmasi pesan."
      );

      setFeedbackType("error");

    } finally {
      setIsConfirming(false);
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <div className="contact-heading">
          <span className="section-label">
            <span className="label-dot"></span>
            CONTACT US
          </span>

          <h2>
            Have a project
            <br />
            in <span>mind?</span>
          </h2>

          <p>
            Tell us about your idea. Let's turn it into
            something meaningful and impactful.
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-info-top">
              <span>LET'S WORK TOGETHER</span>

              <h3>
                Good ideas deserve
                <br />
                great execution.
              </h3>

              <p>
                Whether you need a website, a digital product,
                or a creative partner, we're ready to help.
              </p>
            </div>

            <div className="contact-links">
              {/* EMAIL */}
              <a
                href={gmailUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact-link-icon">
                  <Mail size={19} />
                </span>

                <span>
                  <small>EMAIL US</small>
                  <strong>{EMAIL_ADDRESS}</strong>
                </span>

                <ArrowUpRight size={19} />
              </a>

              {/* WHATSAPP */}
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact-link-icon">
                  <MessageCircle size={19} />
                </span>

                <span>
                  <small>WHATSAPP</small>
                  <strong>Let's chat directly</strong>
                </span>

                <ArrowUpRight size={19} />
              </a>

              {/* INSTAGRAM */}
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact-link-icon">
                  <Camera size={19} />
                </span>

                <span>
                  <small>INSTAGRAM</small>
                  <strong>@kaboomistudios</strong>
                </span>

                <ArrowUpRight size={19} />
              </a>
            </div>
          </div>

          <form
            className="contact-form"
            onSubmit={handleSubmit}
          >
            <div className="form-heading">
              <span>01 / START A PROJECT</span>
              <h3>Tell us what you need.</h3>
            </div>

            <div className="form-group">
              <label htmlFor="contact-name">
                Your Name
              </label>

              <input
                id="contact-name"
                name="name"
                type="text"
                placeholder="Enter your name"
                autoComplete="name"
                minLength={2}
                maxLength={80}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-email">
                Email Address
              </label>

              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="kaboomistudios@gmail.com"
                autoComplete="email"
                maxLength={254}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-service">
                What service do you need?
              </label>

              <select
                id="contact-service"
                name="service"
                required
                defaultValue=""
              >
                <option value="" disabled>
                  Select a service
                </option>

                <option>Website Development</option>
                <option>UI/UX Design</option>
                <option>Landing Page</option>
                <option>E-Commerce</option>
                <option>Backend & Database</option>
                <option>Website Maintenance</option>
                <option>Other</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">
                Project Details
              </label>

              <textarea
                id="contact-message"
                name="message"
                rows={4}
                placeholder="Tell us a little about your project..."
                minLength={10}
                maxLength={2000}
                required
              />
            </div>

            <button
              type="submit"
              className="contact-submit"
              disabled={
                isSubmitting ||
                isConfirming ||
                !!pendingLeadId
              }
            >
              {isSubmitting ? "Sending..." : "Send Message"}
              <Send size={17} />
            </button>

            {feedback && (
              <p
                role="status"
                aria-live="polite"
                className={`form-feedback ${feedbackType}`}
              >
                {feedback}
              </p>
            )}

            {/* WHATSAPP CONFIRMATION */}
            {pendingLeadId && !isConfirmed && (
              <div className="contact-confirmation">
                <div className="confirmation-heading">
                  <MessageCircle size={20} />

                  <strong>
                    Selesaikan proses kontak
                  </strong>
                </div>

                <p>
                  Kirim pesan melalui WhatsApp terlebih dahulu.
                  Setelah selesai, kembali ke halaman ini dan
                  tekan tombol konfirmasi.
                </p>

                <a
                  href={pendingWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-whatsapp-link"
                >
                  Buka WhatsApp Kembali
                  <ArrowUpRight size={16} />
                </a>

                <button
                  type="button"
                  className="contact-confirm-button"
                  onClick={handleConfirmSubmission}
                  disabled={isConfirming}
                >
                  {isConfirming
                    ? "Confirming..."
                    : "Saya sudah mengirim pesan"}

                  <CheckCircle2 size={17} />
                </button>

                <small>
                  Jangan tekan konfirmasi jika kamu belum
                  mengirim pesan WhatsApp.
                </small>
              </div>
            )}

            {isConfirmed && (
              <div className="confirmation-success">
                <CheckCircle2 size={20} />

                <span>
                  Pesan berhasil dikonfirmasi.
                </span>
              </div>
            )}

            <p className="form-note">
              Your project details will be temporarily stored
              until you confirm your WhatsApp submission.
              Unconfirmed submissions are automatically deleted
              after 24 hours.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
