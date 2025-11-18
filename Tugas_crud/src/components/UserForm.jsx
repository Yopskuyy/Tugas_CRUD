import { useState, useEffect } from "react";
import { createUser, updateUser } from "../services/api";

const UserForm = ({ user, onSuccess }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: ''
    });

    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name,
                email: user.email
            });
        }
    }, [user]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (user) {
                await updateUser(user.id, formData);
            } else {
                await createUser(formData);
            }
            setFormData({ name: '', email: '' });
            onSuccess();
        } catch (error) {
            alert('Gagal menyimpan data user');
        }
    };

    return (
        <div className="card mb-4">
            <div className="card-body">
                <h5 className="card-title">
                    {user ? 'Edit' : 'Tambah'} User
                </h5>
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Nama</label>
                        <input type="text" name="name" className='form-control' value={formData.name}
                            onChange={handleChange} required />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Email</label>
                        <input type="email" name="email" className='form-control' value={formData.email}
                            onChange={handleChange} required />
                    </div>
                    <button className="btn btn-primary">Simpan</button>
                    {user && (
                        <button type="button" className="btn btn-secondary ms-2"
                            onClick={() => {
                                setFormData({ name: '', email: '' });
                                onSuccess();
                            }}>
                            Batal
                        </button>
                    )}
                </form>
            </div>
        </div>
    );
};

export default UserForm;