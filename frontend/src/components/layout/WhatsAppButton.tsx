import './css/WhatsAppButton.css';
import { MessageCircle } from 'lucide-react';

const WHATSAPP_NUMBER = '6285798162625';

export default function WhatsAppButton() {
  const message = encodeURIComponent(
    'Halo! Saya tertarik dengan layanan website Anda. Boleh saya bertanya lebih lanjut?'
  );

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      className="whatsapp-button"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
    >
      <MessageCircle size={25} />
    </a>
  );
}
