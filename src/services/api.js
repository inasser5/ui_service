import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000",
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error(
      "[API Error]",
      error.response?.status,
      error.config?.url,
      error.message,
    );
    return Promise.reject(error);
  },
);

/**
 * دالة فحص الدواء البشري - الربط النهائي المطابق للسواقر
 */
export async function scanBarcode(gtinValue) {
  // هنا نضع الرقم مباشرة داخل الرابط باستخدام الـ Backticks ``
  // ليتوافق مع تعريف الباك أند: @app.get("/human/{gtin}")
  return api.get(`/human/${gtinValue}`);
}

/**
 * دالة رفع الصور (OCR) للبيطري والعشبي
 */
export async function uploadMedicineOcr(file, type) {
  const route = type === "vet" ? "/vet/ocr" : "/herbal/ocr";
  const formData = new FormData();
  formData.append("file", file);

  return api.post(route, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
}

export default api;
