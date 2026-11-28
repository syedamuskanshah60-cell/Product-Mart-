import { useState, useEffect } from 'react'
import ProductCard from '../Components/ProductCard'
import { getProduct } from '../Services/productServices'

function Product() {
// store Product api response
 const [products, setProduct] =  useState([])
    // Track API loading status
  const [loading, setLoading] = useState(true)

  // Store error message
  const [error, setError] = useState('')

//Run API request when components loads
useEffect(() => {
    async function laodProduct() 
    {
        try {
            
            setLoading(true)
            setError('')

            // call GET API function fROM Product
            const data = await getProduct()
            setProduct(data.products)

        } 
        catch (error)
         {
          setError(error.message)   
         } finally
          {
            setLoading(false)
        }
    }
   laodProduct()
}, [])
     
 return (
    <>
    {/* Loading */}
        {loading && (
          <div className="text-center py-5">
            <div
              className="spinner-border text-primary"
              role="status"
            >
              <span className="visually-hidden">
                Loading...
              </span>
            </div>

            <p className="mt-3">
              Fetching Product information...
            </p>
          </div>
        )}
       {/* Error */}
        {error && (
          <div className="alert alert-danger text-center">
            {error}
          </div>
        )}
        {!loading && !error && (
          <>
       

            
            <div className="container py-4">

    <div className="row g-4 justify-content-center">

        {products.map((product) => (
            <ProductCard
                key={product.id}
                title={product.title}
                description={product.description}
                category={product.category}
                brand={product.brand}
                price={product.price}
                rating={product.rating}
                image={product.thumbnail}
                stock={product.stock}
            />
        ))}

    </div>

</div>
          </>
        )}
    </>
 )
 

}
export default Product