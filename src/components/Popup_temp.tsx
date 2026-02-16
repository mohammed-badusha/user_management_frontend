type PopupProps = {
  open: boolean;
  title?: string;
  message: string;
  onClose: () => void;
};

export default function Popup({ open, title = "Message", message, onClose }: PopupProps) {
  if (!open) return null;

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup-card" onClick={(e) => e.stopPropagation()}>
        <div className="popup-title">{title}</div>
        <div className="popup-message">{message}</div>

        <div className="popup-actions">
          <button className="btn primary" onClick={onClose}>
            OK
          </button>
        </div>
      </div>
    </div>
  );
}
