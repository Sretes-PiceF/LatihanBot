"use client";
import React, { useState } from "react";

export default function RegisterOrganization() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    description: "",
    address: "",
    website: "",
    tax_id: "", // NPWP
    legal_doc: null,
    owner_id_card: null,
    agreement: false,
  });

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    if (type === "file") {
      setFormData({ ...formData, [name]: files[0] });
    } else if (type === "checkbox") {
      setFormData({ ...formData, [name]: checked });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulasi pengiriman data ke API
    // Di sini Anda akan menggunakan FormData() karena ada upload file
    const data = new FormData();
    Object.keys(formData).forEach((key) => data.append(key, formData[key]));

    setTimeout(() => {
      setLoading(false);
      alert(
        "Pendaftaran berhasil dikirim! Status Anda sekarang: PENDING VERIFICATION. Admin akan meninjau dalam 1-2 hari kerja."
      );
      // Redirect ke dashboard atau halaman status
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-md overflow-hidden p-8">
        {/* Header & Progress */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800">
            Daftarkan Organisasi
          </h1>
          <p className="text-gray-500">
            Mohon lengkapi data dengan jujur untuk proses verifikasi.
          </p>

          <div className="flex mt-6 gap-2">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`h-2 flex-1 rounded-full ${
                  step >= s ? "bg-blue-600" : "bg-gray-200"
                }`}
              />
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          {/* STEP 1: PROFIL DASAR */}
          {step === 1 && (
            <div className="space-y-4 animate-in fade-in duration-500">
              <h2 className="text-lg font-semibold border-b pb-2">
                Informasi Umum
              </h2>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Nama Resmi Organisasi *
                </label>
                <input
                  required
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Contoh: Yayasan Maju Bersama"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Kategori
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                >
                  <option value="">Pilih Kategori</option>
                  <option value="ngo">LSM / NGO</option>
                  <option value="startup">Startup / Bisnis</option>
                  <option value="community">Komunitas</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Alamat Kantor Pusat *
                </label>
                <textarea
                  required
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                  rows="3"
                ></textarea>
              </div>
              <button
                type="button"
                onClick={nextStep}
                className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
              >
                Lanjut ke Dokumen
              </button>
            </div>
          )}

          {/* STEP 2: DOKUMEN LEGALITAS (VERIFIKASI KETAT) */}
          {step === 2 && (
            <div className="space-y-4 animate-in fade-in duration-500">
              <h2 className="text-lg font-semibold border-b pb-2 text-red-600">
                Verifikasi Identitas & Legalitas
              </h2>
              <div className="bg-yellow-50 p-3 rounded-md text-sm text-yellow-700 mb-4">
                Dokumen ini diperlukan untuk mencegah penyalahgunaan akun dan
                memastikan organisasi Anda sah secara hukum.
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Nomor NPWP / No. Izin Resmi *
                </label>
                <input
                  required
                  type="text"
                  name="tax_id"
                  value={formData.tax_id}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                  placeholder="00.000.000.0-000.000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Upload Dokumen Legal (PDF/JPG) *
                </label>
                <input
                  required
                  type="file"
                  name="legal_doc"
                  onChange={handleChange}
                  className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                />
                <p className="text-xs text-gray-400 mt-1">
                  Sertifikat Akta, SK Kemenkumham, atau NIB.
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Foto KTP Penanggung Jawab *
                </label>
                <input
                  required
                  type="file"
                  name="owner_id_card"
                  onChange={handleChange}
                  className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-blue-50 file:text-blue-700"
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={prevStep}
                  className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-md hover:bg-gray-200"
                >
                  Kembali
                </button>
                <button
                  type="button"
                  onClick={nextStep}
                  className="flex-1 bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
                >
                  Lanjut
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: KONFIRMASI & SYARAT */}
          {step === 3 && (
            <div className="space-y-4 animate-in fade-in duration-500">
              <h2 className="text-lg font-semibold border-b pb-2">
                Finalisasi
              </h2>
              <div className="bg-gray-50 p-4 rounded-md italic text-sm text-gray-600">
                "Saya menyatakan bahwa data yang saya masukkan adalah benar.
                Saya memahami bahwa perubahan pada data sensitif setelah
                verifikasi akan memerlukan peninjauan ulang oleh admin dan dapat
                menyebabkan akun dinonaktifkan sementara."
              </div>
              <div className="flex items-start gap-2 py-4">
                <input
                  required
                  type="checkbox"
                  name="agreement"
                  checked={formData.agreement}
                  onChange={handleChange}
                  className="mt-1 h-4 w-4 text-blue-600 border-gray-300 rounded"
                />
                <label className="text-sm text-gray-700">
                  Saya setuju dengan syarat & ketentuan pendaftaran organisasi.
                </label>
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={prevStep}
                  className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-md hover:bg-gray-200"
                  disabled={loading}
                >
                  Kembali
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className={`flex-1 py-2 rounded-md text-white ${
                    loading ? "bg-blue-400" : "bg-green-600 hover:bg-green-700"
                  }`}
                >
                  {loading ? "Mengirim..." : "Daftarkan Sekarang"}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
