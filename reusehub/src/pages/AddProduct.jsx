import { useState } from "react";
import { addTask } from "../service/taskService";
import { UploadCloud, ArrowLeft, Plus } from "lucide-react";
import { Link } from "react-router-dom";

function AddProduct() {
    const [form, setForm] = useState({
        title: "",
        description: "",
        category: "",
        price: "",
        condition: "Good",
        user: ""
    });

    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState("");

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleImageChange = (e) => {
        const selectedImage = e.target.files[0];

        if (!selectedImage) return;

        // Validate image size (5 MB)
        if (selectedImage.size > 5 * 1024 * 1024) {
            alert("Image size must be less than 5 MB");
            e.target.value = "";
            return;
        }

        // Validate image type
        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!allowedTypes.includes(selectedImage.type)) {
            alert("Only JPG, PNG and WEBP images are allowed");
            e.target.value = "";
            return;
        }

        setImage(selectedImage);
        setPreview(URL.createObjectURL(selectedImage));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const formData = new FormData();

            Object.entries(form).forEach(([key, value]) => {
                formData.append(key, value);
            });

            if (image) {
                formData.append("image", image);
            }

            await addTask(formData);

            alert("Product added successfully!");

            setForm({
                title: "",
                description: "",
                category: "",
                price: "",
                condition: "Good",
                user: ""
            });

            setImage(null);
            setPreview("");

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Product upload failed"
            );
        }
    };

    return (
        <div className="add-product-page">
            <header className="page-heading">
                <div><span className="eyebrow">New listing</span><h1>Add a product</h1><p>Share a useful item with the community.</p></div>
                <Link to="/products" className="filter-button"><ArrowLeft size={16} /> Back to marketplace</Link>
            </header>

            <form onSubmit={handleSubmit} className="listing-layout surface-card">
                <div className="listing-fields">
                <div>
                    <label>Product title</label>
                <input
                    name="title"
                    placeholder="Product Title"
                    value={form.title}
                    onChange={handleChange}
                    required
                />
                </div>
                <div>
                    <label>Description</label>
                <textarea
                    name="description"
                    placeholder="Product Description"
                    value={form.description}
                    onChange={handleChange}
                    required
                />

                </div>
                <div className="listing-field-row">
                <div><label>Category</label><input
                    name="category"
                    placeholder="Category"
                    value={form.category}
                    onChange={handleChange}
                    required
                />

                </div>
                <div><label>Price</label><input
                    type="number"
                    name="price"
                    placeholder="Price"
                    value={form.price}
                    onChange={handleChange}
                    min="1"
                    required
                />

                </div>
                </div>
                <div className="listing-field-row">
                <div><label>Condition</label><select
                    name="condition"
                    value={form.condition}
                    onChange={handleChange}
                >
                    <option value="Excellent">Excellent</option>
                    <option value="Good">Good</option>
                    <option value="Fair">Fair</option>
                </select>

                </div>
                <div><label>Seller MongoDB ID</label><input
                    name="user"
                    placeholder="Seller MongoDB ID"
                    value={form.user}
                    onChange={handleChange}
                    required
                />

                </div>
                </div>
                </div>
                <aside className="listing-upload">
                <label className="upload-box">
                    <UploadCloud size={28} />
                    <strong>{preview ? "Change product image" : "Upload product image"}</strong>
                    <span>JPG, PNG or WEBP · 5 MB max</span>
                <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleImageChange}
                />

                </label>
                {preview && <img className="listing-preview" src={preview} alt="Product preview" />}

                <button type="submit" className="primary-button listing-submit">
                    <Plus size={17} /> Publish listing
                </button>
                </aside>
            </form>
        </div>
    );
}

export default AddProduct;