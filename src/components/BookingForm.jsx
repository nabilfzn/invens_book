import React, { useState } from 'react';
import { CheckCircle2, Clock, Calendar, MapPin, Info } from 'lucide-react';

const BookingForm = () => {
    const [hasDashcam, setHasDashcam] = useState(null);
    const [formData, setFormData] = useState({
        cabang: '',
        tanggal: '',
        waktu: '',
        merkMobil: '',
        modelMobil: '',
        nopol: '',
        jenisKendaraan: '',
        nama: '',
        wa: '',
        modelKamera: '',
        jenisPemasangan: '',
        snKamera: '',
        snHardwire: ''
    });
    const [showReceipt, setShowReceipt] = useState(false);

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const timeSlots = (() => {
        if (!formData.tanggal) return [];
        const date = new Date(formData.tanggal);
        const day = date.getDay();
        const isWeekend = day === 0 || day === 6;

        if (isWeekend) {
            return ['09:00', '11:00', '13:00', '14:00'];
        } else {
            return [
                '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
                '13:00', '13:30', '14:00', '14:30', '15:00', '15:30',
                '16:00', '16:30', '17:00', '17:30'
            ];
        }
    })();

    const handleSubmit = (e) => {
        e.preventDefault();
        setShowReceipt(true);
    };

    // Progress calculation
    const filledSteps = [
        formData.cabang,
        formData.tanggal,
        formData.waktu,
        formData.nama
    ].filter(Boolean).length;
    const progress = (filledSteps / 4) * 100;

    return (
        <section className="section-padding" style={{ backgroundColor: '#f0f2f5', minHeight: '100vh' }}>
            <div className="container">
                <div style={{ marginBottom: '40px' }}>
                    <h2 style={{ fontSize: '36px', marginBottom: '8px', color: '#111827' }}>Buat janji temu untuk layanan.</h2>
                    <p style={{ color: '#6B7280' }}>Pilih opsi pemasangan yang paling sesuai dengan kebutuhan Anda.</p>
                </div>

                <div className="booking-layout">
                    {/* Left Side: Form */}
                    <div className="card" style={{ padding: '40px', border: 'none', borderRadius: '24px', backgroundColor: 'white', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
                        <form onSubmit={handleSubmit}>
                            {/* Service Selection Removed as per request */}

                            <div style={{ marginBottom: '24px' }}>
                                <label style={{ fontSize: '14px', fontWeight: '600', display: 'block', marginBottom: '8px' }}>Cabang <span style={{ color: 'red' }}>*</span></label>
                                <select
                                    name="cabang"
                                    required
                                    onChange={handleInputChange}
                                    style={{
                                        backgroundColor: '#f9fafb',
                                        border: '1px solid #e5e7eb',
                                        padding: '16px',
                                        fontSize: '15px',
                                        color: '#111827',
                                        borderRadius: '12px',
                                        transition: 'all 0.2s',
                                        outline: 'none'
                                    }}
                                    className="hover:border-purple-500 focus:border-purple-500"
                                >
                                    <option value="">Pilih lokasi cabang terdekat...</option>
                                    <option value="jaksel">Jakarta Selatan - Radio Dalam</option>
                                    <option value="lebakbulus">Jakarta Selatan - Lebak Bulus</option>
                                    <option value="puri">Jakarta Barat - Puri</option>
                                </select>
                            </div>

                            <div className="form-grid" style={{ marginBottom: '32px' }}>
                                <div>
                                    <label style={{ fontSize: '14px', fontWeight: '600', display: 'block', marginBottom: '8px' }}>Tanggal Pengerjaan <span style={{ color: 'red' }}>*</span></label>
                                    <input
                                        type="date"
                                        name="tanggal"
                                        required
                                        onChange={handleInputChange}
                                        style={{
                                            backgroundColor: '#f9fafb',
                                            border: '1px solid #e5e7eb',
                                            padding: '16px',
                                            fontSize: '15px',
                                            color: '#111827',
                                            borderRadius: '12px',
                                            width: '100%'
                                        }}
                                    />
                                </div>
                                <div>
                                    <label style={{ fontSize: '14px', fontWeight: '600', display: 'block', marginBottom: '8px' }}>Waktu Kedatangan <span style={{ color: 'red' }}>*</span></label>
                                    <select
                                        name="waktu"
                                        required
                                        value={formData.waktu}
                                        onChange={handleInputChange}
                                        style={{
                                            backgroundColor: '#f9fafb',
                                            border: '1px solid #e5e7eb',
                                            padding: '16px',
                                            fontSize: '15px',
                                            color: '#111827',
                                            borderRadius: '12px',
                                            width: '100%',
                                            outline: 'none'
                                        }}
                                        className="hover:border-purple-500 focus:border-purple-500"
                                    >
                                        <option value="">{formData.tanggal ? 'Pilih Jam...' : 'Pilih tanggal dulu'}</option>
                                        {timeSlots.map(time => (
                                            <option key={time} value={time}>{time.replace(':', '.')}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div style={{ marginBottom: '32px', backgroundColor: '#f8fafc', padding: '24px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                                <h4 style={{ fontSize: '16px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px', color: '#1e293b' }}>
                                    <Info size={18} color="var(--accent-purple)" />
                                    Informasi Kendaraan
                                </h4>
                                <div className="form-grid" style={{ gap: '20px' }}>
                                    <div style={{ gridColumn: '1 / -1' }}>
                                        <label style={{ fontSize: '13px', fontWeight: '600', display: 'block', marginBottom: '8px' }}>Merk & Model Mobil <span style={{ color: 'red' }}>*</span></label>
                                        <input type="text" name="merkMobil" placeholder="Cth: Toyota Innova Zenix" onChange={handleInputChange} style={{ backgroundColor: 'white' }} />
                                    </div>
                                    <div>
                                        <label style={{ fontSize: '13px', fontWeight: '600', display: 'block', marginBottom: '8px' }}>Nomor Polisi</label>
                                        <input type="text" name="nopol" placeholder="Cth: B 1234 XXX" onChange={handleInputChange} style={{ backgroundColor: 'white' }} />
                                    </div>
                                    <div>
                                        <label style={{ fontSize: '13px', fontWeight: '600', display: 'block', marginBottom: '8px' }}>Jenis Body</label>
                                        <select name="jenisKendaraan" onChange={handleInputChange} style={{ backgroundColor: 'white' }}>
                                            <option>SUV</option>
                                            <option>MPV</option>
                                            <option>Sedan</option>
                                            <option>Hatchback</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div style={{ marginBottom: '32px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                                    <label style={{ fontWeight: 'bold', fontSize: '16px' }}>Apakah Sudah Memiliki Dashcam?</label>
                                    <span style={{ fontSize: '12px', backgroundColor: '#e0e7ff', color: '#4338ca', padding: '4px 12px', borderRadius: '20px', fontWeight: '600' }}>Wajib Diisi</span>
                                </div>
                                <div style={{ backgroundColor: '#f9fafb', padding: '8px', borderRadius: '12px', display: 'flex', gap: '8px' }}>
                                    <button
                                        type="button"
                                        onClick={() => setHasDashcam(true)}
                                        style={{
                                            flex: 1,
                                            padding: '12px',
                                            borderRadius: '8px',
                                            backgroundColor: hasDashcam === true ? 'white' : 'transparent',
                                            color: hasDashcam === true ? 'var(--accent-purple)' : '#6b7280',
                                            fontWeight: '600',
                                            boxShadow: hasDashcam === true ? '0 2px 5px rgba(0,0,0,0.05)' : 'none',
                                            border: hasDashcam === true ? '1px solid #e5e7eb' : 'none'
                                        }}
                                    >
                                        Sudah Punya
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setHasDashcam(false)}
                                        style={{
                                            flex: 1,
                                            padding: '12px',
                                            borderRadius: '8px',
                                            backgroundColor: hasDashcam === false ? 'white' : 'transparent',
                                            color: hasDashcam === false ? 'var(--accent-purple)' : '#6b7280',
                                            fontWeight: '600',
                                            boxShadow: hasDashcam === false ? '0 2px 5px rgba(0,0,0,0.05)' : 'none',
                                            border: hasDashcam === false ? '1px solid #e5e7eb' : 'none'
                                        }}
                                    >
                                        Belum Punya
                                    </button>
                                </div>
                            </div>

                            {hasDashcam && (
                                <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '16px', marginBottom: '32px', border: '1px dashed #cbd5e1' }}>
                                    <label style={{ fontSize: '13px', fontWeight: '600', display: 'block', marginBottom: '12px' }}>Detail Unit (Jika ada)</label>
                                    <div className="form-grid" style={{ gap: '15px' }}>
                                        <input type="text" name="modelKamera" placeholder="Merk/Tipe Dashcam" onChange={handleInputChange} style={{ backgroundColor: '#f8fafc' }} />
                                        <input type="text" name="jenisPemasangan" placeholder="Hardwire / Socket?" onChange={handleInputChange} style={{ backgroundColor: '#f8fafc' }} />
                                    </div>
                                    <div className="form-grid" style={{ gap: '15px', marginTop: '15px' }}>
                                        <input type="text" name="snKamera" placeholder="Serial Number Kamera" onChange={handleInputChange} style={{ backgroundColor: '#f8fafc' }} />
                                        <input type="text" name="snHardwire" placeholder="Serial Number Hardwire Kit" onChange={handleInputChange} style={{ backgroundColor: '#f8fafc' }} />
                                    </div>
                                </div>
                            )}

                            <div style={{ backgroundColor: '#f0f9ff', padding: '32px', borderRadius: '24px', marginTop: '20px', border: '1px solid #bae6fd' }}>
                                <h4 style={{ marginBottom: '20px', fontSize: '18px', color: '#0369a1' }}>Konfirmasi Pesanan</h4>
                                <div className="form-grid" style={{ gap: '20px', marginBottom: '20px' }}>
                                    <div>
                                        <label style={{ fontSize: '12px', color: '#0c4a6e', marginBottom: '4px', display: 'block' }}>Nama Lengkap</label>
                                        <input type="text" name="nama" required onChange={handleInputChange} style={{ backgroundColor: 'white', borderColor: '#bae6fd' }} />
                                    </div>
                                    <div>
                                        <label style={{ fontSize: '12px', color: '#0c4a6e', marginBottom: '4px', display: 'block' }}>WhatsApp</label>
                                        <input type="text" name="wa" required onChange={handleInputChange} style={{ backgroundColor: 'white', borderColor: '#bae6fd' }} />
                                    </div>
                                </div>
                                <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '10px', boxShadow: '0 4px 15px rgba(14, 165, 233, 0.3)' }}>
                                    Kirim Jadwal Pemasangan
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Right Side: Visual Steps */}
                    <div style={{ position: 'sticky', top: '100px', height: 'fit-content' }}>
                        <div className="card glass-effect" style={{ padding: '32px', border: 'none', backgroundColor: 'white', borderRadius: '24px', boxShadow: '0 10px 40px -10px rgba(0,0,0,0.1)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '30px', alignItems: 'center' }}>
                                <span style={{ fontWeight: '800', fontSize: '14px', letterSpacing: '1px', color: '#374151' }}>PROGRESS</span>
                                <span style={{ color: 'var(--accent-purple)', fontWeight: '800', fontSize: '18px' }}>{progress}%</span>
                            </div>

                            {/* Vertical Progress Bar */}
                            <div className="steps-list" style={{ position: 'relative' }}>
                                <div style={{
                                    position: 'absolute',
                                    left: '24px',
                                    top: '20px',
                                    bottom: '20px',
                                    width: '4px',
                                    background: '#e5e7eb',
                                    borderRadius: '4px',
                                    zIndex: 0
                                }}>
                                    <div style={{
                                        height: `${progress}%`,
                                        width: '100%',
                                        background: 'linear-gradient(to bottom, #4ade80, #3b82f6)',
                                        borderRadius: '4px',
                                        transition: 'height 0.5s ease'
                                    }}></div>
                                </div>

                                {[
                                    { label: "Pilih lokasi", val: formData.cabang, sub: "Cabang terpilih" },
                                    { label: "Pilih tanggal", val: formData.tanggal, sub: "Jadwal pengerjaan" },
                                    { label: "Pilih waktu", val: formData.waktu, sub: "Jam kedatangan" },
                                    { label: "Konfirmasi", val: formData.nama, sub: "Data diri" }
                                ].map((step, idx) => {
                                    const isActive = step.val;
                                    return (
                                        <div key={idx} style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '20px',
                                            marginBottom: '20px',
                                            position: 'relative',
                                            zIndex: 1
                                        }}>
                                            <div style={{
                                                width: '50px',
                                                height: '50px',
                                                background: isActive ? 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)' : 'white',
                                                border: isActive ? 'none' : '2px solid #e5e7eb',
                                                color: isActive ? 'white' : '#9ca3af',
                                                borderRadius: '50%',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                fontWeight: 'bold',
                                                boxShadow: isActive ? '0 4px 10px rgba(34, 197, 94, 0.3)' : 'none',
                                                transition: 'all 0.3s ease'
                                            }}>
                                                {isActive ? <CheckCircle2 size={24} /> : idx + 1}
                                            </div>
                                            <div style={{
                                                background: isActive ? 'linear-gradient(to right, #f0fdf4, #ffffff)' : 'transparent',
                                                padding: '10px 16px',
                                                borderRadius: '12px',
                                                flex: 1,
                                                border: isActive ? '1px solid #bbf7d0' : 'none'
                                            }}>
                                                <div style={{ fontWeight: '700', fontSize: '15px', color: isActive ? '#15803d' : '#374151' }}>{step.label}.</div>
                                                <div style={{ fontSize: '13px', color: isActive ? '#166534' : '#9ca3af' }}>{isActive ? step.sub : 'Belum diisi'}</div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            <div style={{
                                marginTop: '30px',
                                backgroundColor: '#fffbeb',
                                padding: '16px',
                                borderRadius: '16px',
                                fontSize: '13px',
                                color: '#92400e',
                                border: '1px solid #fcd34d',
                                display: 'flex',
                                gap: '12px',
                                alignItems: 'start',
                                lineHeight: '1.5'
                            }}>
                                <Info size={20} style={{ flexShrink: 0, marginTop: '2px' }} />
                                <span><b>Tips:</b> Datang 15 menit lebih awal untuk konsultasi gratis mengenai posisi kamera terbaik untuk mobil Anda.</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Receipt Modal */}
            {showReceipt && (
                <div className="receipt-modal" onClick={() => setShowReceipt(false)}>
                    <div className="receipt-card" onClick={e => e.stopPropagation()}>
                        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                            <CheckCircle2 color="#4B0082" size={64} style={{ margin: '0 auto 20px' }} />
                            <h2 style={{ color: 'var(--accent-purple)', marginBottom: '8px' }}>Reservasi Berhasil</h2>
                            <p style={{ color: '#666', fontSize: '14px' }}>Tunjukkan struk ini kepada admin saat tiba di lokasi.</p>
                        </div>
                        <div style={{ borderTop: '2px dashed #eee', paddingTop: '20px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                                <span>Nama:</span>
                                <span style={{ fontWeight: 'bold' }}>{formData.nama || 'Customer'}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                                <span>Tanggal:</span>
                                <span style={{ fontWeight: 'bold' }}>{formData.tanggal}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                                <span>Waktu:</span>
                                <span style={{ fontWeight: 'bold' }}>{formData.waktu}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                                <span>Cabang:</span>
                                <span style={{ fontWeight: 'bold' }}>{formData.cabang || 'Jakarta Selatan'}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                                <span style={{ color: '#666' }}>Status Alat:</span>
                                <span style={{ fontWeight: 'bold' }}>{hasDashcam ? 'Sudah Ada' : 'Beli di Outlet'}</span>
                            </div>
                        </div>
                        <div style={{ backgroundColor: '#f9f9f9', padding: '15px', borderRadius: '8px', marginTop: '20px', fontSize: '13px' }}>
                            <p style={{ fontWeight: 'bold', marginBottom: '5px' }}>Langkah Selanjutnya:</p>
                            <p style={{ color: '#666' }}>Tim admin kami akan menghubungi Anda via WhatsApp dalam waktu 1x24 jam untuk verifikasi akhir.</p>
                        </div>
                        <button
                            className="btn-primary"
                            style={{ width: '100%', marginTop: '30px' }}
                            onClick={() => setShowReceipt(false)}
                        >
                            Tutup & Simpan
                        </button>
                    </div>
                </div>
            )}
        </section>
    );
};

export default BookingForm;
