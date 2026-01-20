import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Button, Spinner } from "react-bootstrap";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { addToCart } from "./Counter/Cartslice";
import { useLocation } from "react-router-dom";

const Product = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const Dispatch = useDispatch();
  const location = useLocation();

  // Get query params (category or search)
  const queryParams = new URLSearchParams(location.search);
  const category = queryParams.get("category");
  const search = queryParams.get("search");

  // Fetch all products
  const fetchAllProducts = () => {
    setLoading(true);
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching all products:", err);
        setLoading(false);
      });
  };

  // Fetch products by category
  const fetchProductsByCategory = (cat) => {
    setLoading(true);
    fetch(`https://dummyjson.com/products/category/${cat}`)
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching category products:", err);
        setLoading(false);
      });
  };

  // Fetch products by search
  const fetchProductsBySearch = (query) => {
    setLoading(true);
    fetch(`https://dummyjson.com/products/search?q=${query}`)
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error searching products:", err);
        setLoading(false);
      });
  };

  // Load products based on query
  useEffect(() => {
    if (search) {
      fetchProductsBySearch(search);
    } else if (category && category !== "all") {
      fetchProductsByCategory(category);
    } else {
      fetchAllProducts();
    }
  }, [category, search]);

  return (
    <Container className="mt-4">
      <Row>
        {loading ? (
          <div className="text-center py-5">
            {/* <Spinner animation="border" variant="primary" /> */}
            <p>Loading products...</p>
          </div>
        ) : products.length === 0 ? (
          <p>No products found.</p>
        ) : (
          products.map((item) => (
            <Col md={4} sm={6} className="mb-4" key={item.id}>
              <Card className="h-100 shadow-sm" style={{ width: "20rem" }}>
                <Card.Img
                  variant="top"
                  src={item.thumbnail}
                  alt={item.title}
                  style={{ height: "230px", objectFit: "cover" }}
                />
                <Card.Body className="d-flex flex-column">
                  <Card.Title>{item.title}</Card.Title>
                  <Card.Text>
                    {item.description.substring(0, 50)}...
                  </Card.Text>
                  <h5>${item.price}</h5>
                  <div className="mt-auto d-flex justify-content-center">
                    <Button
                      variant="primary"
                      onClick={() => {
                        Dispatch(addToCart(item));
                        toast.success(`${item.title} added to cart`, {
                          toastId: item.id,
                          autoClose: 2000,
                          position: "top-center",
                        });
                      }}
                    >
                      Add to Cart
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))
        )}
      </Row>
    </Container>
  );
};

export default Product;






// import React, { useEffect, useState } from "react";
// import { Container, Row, Col, Card, Button, Spinner } from "react-bootstrap";
// import { toast } from "react-toastify";
// import { useDispatch } from "react-redux";
// import { useParams } from "react-router-dom";
// import { addToCart } from "./Counter/Cartslice";

// const Product = () => {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const Dispatch = useDispatch();
//   const { category } = useParams(); // get category from URL (if exists)

//   // Fetch all products
//   const fetchAllProducts = () => {
//     setLoading(true);
//     fetch("https://dummyjson.com/products")
//       .then((res) => res.json())
//       .then((data) => {
//         setProducts(data.products);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error("Error fetching all products:", err);
//         setLoading(false);
//       });
//   };

//   // Fetch products by category
//   const fetchProductsByCategory = (category) => {
//     setLoading(true);
//     fetch(`https://dummyjson.com/products/category/${category}`)
//       .then((res) => res.json())
//       .then((data) => {
//         setProducts(data.products);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error("Error fetching category products:", err);
//         setLoading(false);
//       });
//   };

//   // Fetch based on category in URL
//   useEffect(() => {
//     if (category) {
//       fetchProductsByCategory(category);
//     } else {
//       fetchAllProducts();
//     }
//   }, [category]);

//   return (
//     <div>
//       <Container className="mt-4">
//         <h3 className="mb-4 text-capitalize">
//           {category ? category.replace(/-/g, " ") : "All Products"}
//         </h3>

//         {/* Product Section */}
//         <Row>
//           {loading ? (
//             <div className="text-center py-5">
//               <Spinner animation="border" variant="primary" />
//               <p>Loading products...</p>
//             </div>
//           ) : products.length === 0 ? (
//             <p>No products found.</p>
//           ) : (
//             products.map((item) => (
//               <Col md={4} sm={6} className="mb-4" key={item.id}>
//                 <Card className="h-100 shadow-sm" style={{ width: "20rem" }}>
//                   <Card.Img
//                     variant="top"
//                     src={item.thumbnail}
//                     alt={item.title}
//                     style={{ height: "230px", objectFit: "cover" }}
//                   />
//                   <Card.Body className="d-flex flex-column">
//                     <Card.Title>{item.title}</Card.Title>
//                     <Card.Text>
//                       {item.description.substring(0, 50)}...
//                     </Card.Text>
//                     <h5>${item.price}</h5>
//                     <div className="mt-auto d-flex justify-content-center">
//                       <Button
//                         variant="primary"
//                         onClick={() => {
//                           Dispatch(addToCart(item));
//                           toast.success(`${item.title} added to cart`, {
//                             toastId: item.id,
//                             autoClose: 2000,
//                             position: "top-center",
//                           });
//                         }}
//                       >
//                         Add to Cart
//                       </Button>
//                     </div>
//                   </Card.Body>
//                 </Card>
//               </Col>
//             ))
//           )}
//         </Row>
//       </Container>
//     </div>
//   );
// };

// export default Product;






// import React, { useState, useEffect } from 'react';
// import { Container, Row, Col, Card, Button} from "react-bootstrap";
// import {toast} from 'react-toastify'
// // import {useDispatch} from 'react-redux'
// import {addToCart} from './Counter/Cartslice'

// function Product() {
//     const [products, setProducts] = useState([]);
//     const [categories, setCategories] = useState([]);
//     const [showDropdown, setShowDropdown] = useState(false);

//     // Fetch categories once when the component mounts
//     useEffect(() => {
//         fetch('https://dummyjson.com/products/categories')
//             .then(res => res.json())
//             .then(data => setCategories(data))
//             .catch(err => console.error('Error fetching categories:', err));
//     }, []);

//     const fetchAllProducts = () => {
//         fetch('https://dummyjson.com/products')
//             .then(res => res.json())
//             .then(data => setProducts(data.products))
//             .catch(err => console.error('Error fetching all products:', err));
//     };

//     const fetchProductsByCategory = (category) => {
//         fetch(`https://dummyjson.com/products/category/${category}`)
//             .then(res => res.json())
//             .then(data => {
//                 setProducts(data.products);
//                 setShowDropdown(false); // Close dropdown
//             })
//             .catch(err => console.error('Error fetching category products:', err));
//     };

//     return (
//         <div style={{ padding: '20px' }}>
//             <h2 style={{ textAlign: 'center' }}>🛒 Product App</h2>

//             <div style={{ textAlign: 'center', marginBottom: '20px', position: 'relative' }}>
//                 <button onClick={fetchAllProducts}>Show All Products</button>
//                 &nbsp;&nbsp;

//                 <div
//                     onMouseEnter={() => setShowDropdown(true)}
//                     onMouseLeave={() => setShowDropdown(false)}
//                     style={{ display: 'inline-block', position: 'relative' }}
//                 >
//                     <button>Show Categories ⏷</button>

//                     {showDropdown && (
//                         <ul
//                             style={{
//                                 position: 'absolute', top: '30px', left: '0', backgroundColor: '#fff', border: '1px solid #ccc', borderRadius: '5px', padding: '10px', margin: 0, listStyle: 'none', zIndex: 1000, minWidth: '200px', boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)'
//                             }}
//                         >
//                             {categories.map((cat, index) => {
//                                 const categoryName = typeof cat === 'object' ? cat.name : cat;
//                                 return (
//                                     <li
//                                         key={index}
//                                         onClick={() => fetchProductsByCategory(categoryName)}
//                                         style={{
//                                             padding: '8px 12px',
//                                             cursor: 'pointer',
//                                             borderRadius: '4px',
//                                         }}
//                                         onMouseEnter={(e) => e.target.style.backgroundColor = '#f0f0f0'}
//                                         onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
//                                     >
//                                         {categoryName}
//                                     </li>
//                                 );
//                             })}
//                         </ul>
//                     )}
//                 </div>
//             </div>

//             <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'center' }}>
//                 {products.map(product => (
//                     <div
//                         key={product.id}
//                         style={{
//                             border: '1px solid #ccc', borderRadius: '10px', width: '290px', padding: '10px', boxShadow: '2px 2px 10px rgba(0,0,0,0.1)', backgroundColor: '#fff'
//                         }}
//                     >
//                         <img
//                             src={product.thumbnail}
//                             alt={product.title}
//                             style={{
//                                 width: '100%', height: '200px', objectFit: 'cover', borderRadius: '5px'
//                             }}
//                         />
//                         <h3>{product.title}</h3>
//                         <p><strong>Category:</strong> {product.category}</p>
//                         <p><strong>Price:</strong> ${product.price}</p>
                        
//                     </div>
//                 ))}
//             </div>
//         </div>
//     );
// }

// export default Product;
