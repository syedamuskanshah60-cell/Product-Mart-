import image from '../assets/image.png'
function Navbar() {
  return (
    <nav className="navbar shadow-sm py-3" style={{ backgroundColor: '#fdf1ed', borderBottom: '2px solid #FCE0E9' }}>
      <div className="container d-flex align-items-center justify-content-between">
         <span>
          <img src={image} alt="Product Mart" 
          width="80"
          height="80"
          className='me-3'
          style={{objectFit: 'contain'}}/>
         </span>
        {/* Brand Name */}
        <span className="navbar-brand fw-bold fs-3 mb-0"
          style={{
            background: 'linear-gradient(90deg, #A72E59, #D44778, #f47582, #f8ab82)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            color: 'transparent',
            WebkitTextFillColor: 'transparent',
            display: 'inline-block'
          }}>
          NoorMart
        </span>

        {/* Search Bar */}
        <div className="input-group w-50">
          <input
            type="text"
            className="form-control"
            placeholder="Search products..."
          />
          <button className="btn text-white" style={{ backgroundColor: '#D44778' }}>
            <i className="bi bi-search"></i>
          </button>
        </div>
<div className="d-flex align-items-center gap-3">

            <span className="fw-semibold"
               style={{
            background: 'linear-gradient(90deg, #A72E59, #D44778, #f47582, #f8ab82)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            color: 'transparent',
            WebkitTextFillColor: 'transparent',
            display: 'inline-block'
          }}>
                WebAPI Integration-React
            </span>

            <i className="bi bi-cart3 fs-3"
                style={{ color: '#A72E59' }}>
            </i>

        </div>

      </div>
    </nav>
  )
}

export default Navbar
