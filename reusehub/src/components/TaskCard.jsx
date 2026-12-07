import React, { useEffect, useState } from "react";
import { Heart, ArrowUpRight, X } from "lucide-react";

function TaskCard({ product }) {
    const productId = product._id || product.id;

    const [isFavorite, setIsFavorite] = useState(false);
    const [showDetails, setShowDetails] = useState(false);

    useEffect(() => {
        const favorites = JSON.parse(
            localStorage.getItem("reusehub-favorites") || "[]"
        );

        setIsFavorite(
            favorites.some((item) => String(item) === String(productId))
        );
    }, [productId]);

    const handleFavorite = () => {
        const favorites = JSON.parse(
            localStorage.getItem("reusehub-favorites") || "[]"
        );

        let updatedFavorites;

        if (isFavorite) {
            updatedFavorites = favorites.filter(
                (item) => String(item) !== String(productId)
            );
        } else {
            updatedFavorites = [...favorites, productId];
        }

        localStorage.setItem(
            "reusehub-favorites",
            JSON.stringify(updatedFavorites)
        );

        setIsFavorite(!isFavorite);
    };

    return (
        <>
            <article className="product-card">

                <div className="product-image-wrap">

                    <img
                        src={product.image}
                        alt={product.name}
                        className="product-image"
                    />

                    <span className="condition-badge">
                        {product.condition}
                    </span>

                    <button
                        className="heart-button"
                        aria-label="Toggle favourite"
                        onClick={handleFavorite}
                        type="button"
                    >
                        <Heart
                            size={17}
                            fill={isFavorite ? "currentColor" : "none"}
                            color={isFavorite ? "red" : "currentColor"}
                        />
                    </button>

                </div>

                <div className="product-content">

                    <span className="product-category">
                        {product.category}
                    </span>

                    <h3>{product.name}</h3>

                    <p>{product.description}</p>

                    <div className="product-footer">

                        <div>
                            <span>Price</span>
                            <strong>₹{product.price}</strong>
                        </div>

                        <button
                            className="view-button"
                            aria-label={`View ${product.name}`}
                            onClick={() => setShowDetails(true)}
                            type="button"
                        >
                            <ArrowUpRight size={18} />
                        </button>

                    </div>

                </div>

            </article>

            {/* Product Details Popup */}
            {showDetails && (
                <div className="product-modal-overlay">

                    <div className="product-modal">

                        <button
                            className="modal-close"
                            onClick={() => setShowDetails(false)}
                            type="button"
                        >
                            <X size={20} />
                        </button>

                        <img
                            src={product.image}
                            alt={product.name}
                        />

                        <h2>{product.name}</h2>

                        <p>{product.description}</p>

                        <p>Category: {product.category}</p>

                        <p>Condition: {product.condition}</p>

                        <h3>Price: ₹{product.price}</h3>

                        <button
                            onClick={() => setShowDetails(false)}
                            type="button"
                        >
                            Close
                        </button>

                    </div>

                </div>
            )}
        </>
    );
}

export default TaskCard;