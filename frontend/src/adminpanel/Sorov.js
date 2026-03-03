import { toast } from "react-toastify";

/**
 * Tasdiqlash toast (chiroyli dizayn)
 * @param {string} message - ko‘rsatiladigan xabar
 * @param {function} onConfirm - "Ha" bosilganda bajariladigan callback
 */
const confirmToast = (message, onConfirm) => {
  toast.info(
    ({ closeToast }) => (
      <div
        style={{
          minWidth: "280px",
          textAlign: "center",
          fontSize: "16px",
        }}
      >
        <p className="mb-3 fw-semibold">{message}</p>
        <div className="d-flex justify-content-center gap-3">
          <button
            className="btn btn-danger px-4 py-2 fw-bold"
            style={{ minWidth: "80px" }}
            onClick={() => {
              onConfirm();
              closeToast();
            }}
          >
            Ha
          </button>
          <button
            className="btn btn-secondary px-4 py-2 fw-bold"
            style={{ minWidth: "80px" }}
            onClick={closeToast}
          >
            Yo‘q
          </button>
        </div>
      </div>
    ),
    {
      autoClose: false, // Avtomatik yopilmaydi
      closeOnClick: false,
      draggable: false,
      position: "top-center", // o‘rtada chiqadi
      hideProgressBar: true,
    }
  );
};

export default confirmToast;
