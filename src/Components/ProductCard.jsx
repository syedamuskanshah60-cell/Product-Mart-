import { useState } from "react"
function ProductCard({ title, description, category, brand, price, rating, image, stock }) {
    const [add, setAdd] = useState(false)

    return (
        <>
            <div className="col-12 col-sm-6 col-lg-4">

                <div className="card product-card shadow-sm h-100 rounded-4 overflow-hidden border-0"
                    style={{ border: '1px solid #FCE0E9' }}>

                    <img
                        src={image}
                        className="card-img-top"
                        alt={title}
                        style={{
                            height: '170px',
                            objectFit: 'contain',
                            backgroundColor: '#FCE0E9'
                        }}
                    />

                    <div className="card-body d-flex flex-column p-3"
                        style={{ backgroundColor: '#fdf1ed' }}>

                        <span className="badge rounded-pill align-self-start px-3 py-2 mb-2"
                            style={{ backgroundColor: '#FCE0E9', color: '#A72E59' }}>
                            <i className="bi bi-tag-fill me-2"></i>
                            {category}
                        </span>

                        <h6 className="card-title fw-bold" style={{ color: '#49383E' }}>
                            {title}
                        </h6>

                        <p className="text-muted small mb-2">
                            {brand}
                        </p>

                        <p className="card-text small text-secondary">
                            {description}
                        </p>

                        <div className="mt-auto">

                            <div className="d-flex justify-content-between align-items-center mb-2">

                                <small>
                                    <i className="bi bi-star-fill text-warning me-1"></i>
                                    {rating} / 5
                                </small>

                                <span className={`badge ${stock > 0 ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger'}`}>
                                    {stock > 0 ? 'In Stock' : 'Out of Stock'}
                                </span>

                            </div>

                            <div className="d-flex justify-content-between align-items-center">

                                <h5 className="fw-bold mb-0" style={{ color: '#A72E59' }}>
                                    ${price}
                                </h5>

                                <button
                                    className="btn btn-sm rounded-pill px-3 text-white"
                                    style={{ backgroundColor: '#ea89ab', borderColor: '#e84a81' }}
                                    onClick={() => setAdd(!add)}
                                >
                                    {add ? (
                                        <>
                                            <i className="bi bi-check-circle me-2"></i>
                                            Added Successfully
                                        </>
                                    ) : (
                                        <>
                                            <i className="bi bi-cart-plus me-2"></i>
                                            Add to Cart
                                        </>
                                    )}
                                </button>


                            </div>

                        </div>

                    </div>
                </div>
            </div>
        </>
    )
}

export default ProductCard
