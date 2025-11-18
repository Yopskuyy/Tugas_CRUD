import { useState, useEffect } from "react";
import { createPost, updatePost, getUsers } from "../services/api";

const PostForm = ({ post, onSuccess }) => {
    const [users, setUsers] = useState([]); // Untuk dropdown
    const [formData, setFormData] = useState({
        title: '',
        content: '',
        userId: ''
    });

    // Fetch data users saat komponen dimuat untuk dropdown
    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const response = await getUsers();
            setUsers(response.data);
        } catch (error) {
            console.error('error fetching users:', error);
        }
    };

    // Isi form saat mode edit
    useEffect(() => {
        if (post) {
            setFormData({
                title: post.title,
                content: post.content,
                userId: post.userId
            });
        }
    }, [post]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const data = {
                ...formData,
                userId: parseInt(formData.userId) // Pastikan integer
            };
            
            if (post) {
                await updatePost(post.id, data);
            } else {
                await createPost(data);
            }
            setFormData({ title: '', content: '', userId: '' });
            onSuccess();
        } catch (error) {
            alert('Gagal menyimpan post');
        }
    };

    return (
        <div className="card mb-4">
            <div className="card-body">
                <h5 className="card-title">
                    {post ? 'Edit' : 'Tambah'} Postingan
                </h5>
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Judul</label>
                        <input type="text" name="title" className='form-control' value={formData.title}
                            onChange={handleChange} required />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Konten</label>
                        <textarea name="content" className='form-control' value={formData.content}
                            onChange={handleChange} required />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Penulis (User)</label>
                        <select name="userId" className='form-select' value={formData.userId}
                            onChange={handleChange} required>
                            <option value="">Pilih Penulis</option>
                            {users.map((user) => (
                                <option key={user.id} value={user.id}>
                                    {user.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <button className="btn btn-primary">Simpan</button>
                    {post && (
                        <button type="button" className="btn btn-secondary ms-2"
                            onClick={() => {
                                setFormData({ title: '', content: '', userId: '' });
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

export default PostForm;