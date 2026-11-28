
function Footer() {
    return (
        <footer
            className="text-center py-4 mt-5"
            style={{
                backgroundColor: '#FFFAF8',
                borderTop: '2px solid #FCE0E9',
                color: '#49383E'
            }}
        >
            <p className="fw-bold mb-1 fs-5"
                style={{ color: '#A72E59' }}>
                NoorMart
            </p>

            <small className="text-secondary">
                Product data provided by DummyJSON
            </small>

            <p className="mb-0 mt-2 small text-secondary">
                © 2026 NoorBazar. All rights reserved.
            </p>
        </footer>
    )
}

export default Footer
