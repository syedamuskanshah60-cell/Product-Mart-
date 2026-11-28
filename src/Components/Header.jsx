
function Header() {
    return (
        <div className="text-center my-4 py-3">

            <h2
                className="fw-bold display-6"
                style={{
                    background: 'linear-gradient(90deg, #A72E59, #D44778, #F07885, #F5A477)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                }}
            >
                Discover Our Collection
            </h2>

            <p className="text-secondary mt-3 mb-0">
                Explore our wide range of products
                and find something you love.
            </p>

        </div>
    )
}

export default Header
