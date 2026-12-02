import { useState } from "react";
import { addTask } from "../service/taskService";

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
        <div>
            <h2>Add New Product</h2>

            <form onSubmit={handleSubmit}>
                <input
                    name="title"
                    placeholder="Product Title"
                    value={form.title}
                    onChange={handleChange}
                    required
                />

                <textarea
                    name="description"
                    placeholder="Product Description"
                    value={form.description}
                    onChange={handleChange}
                    required
                />

                <input
                    name="category"
                    placeholder="Category"
                    value={form.category}
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    name="price"
                    placeholder="Price"
                    value={form.price}
                    onChange={handleChange}
                    min="1"
                    required
                />

                <select
                    name="condition"
                    value={form.condition}
                    onChange={handleChange}
                >
                    <option value="Excellent">Excellent</option>
                    <option value="Good">Good</option>
                    <option value="Fair">Fair</option>
                </select>

                <input
                    name="user"
                    placeholder="Seller MongoDB ID"
                    value={form.user}
                    onChange={handleChange}
                    required
                />

                <label>Upload Product Image (Maximum 5 MB)</label>

                <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleImageChange}
                />

                {preview && (
                    <div>
                        <h4>Image Preview</h4>
                        <img
                            src={preview}
                            alt="Product Preview"
                            width="200"
                        />
                    </div>
                )}

                <button type="submit">
                    Add Product
                </button>
            </form>
        </div>
    );
}

export default AddProduct;