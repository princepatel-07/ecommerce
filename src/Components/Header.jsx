// import React from 'react';
// import { Navbar, Nav, Container, Form, Button } from 'react-bootstrap';
// import { Container, Row, Col, Card, Button, Spinner, Dropdown } from "react-bootstrap";
// import { Link } from 'react-router-dom';
// import { useSelector } from 'react-redux';

// function Header() {
//   const cartItems = useSelector((state) => state.cart);

//   return (
//     <Navbar bg="light" expand="lg" className="mb-4">
//       <Container>
//         {/* <Navbar.Brand as={Link} to="/">
//           MyShop
//         </Navbar.Brand> */}

//         <Navbar.Toggle aria-controls="main-navbar-nav" />
//         <Navbar.Collapse id="main-navbar-nav">

//           {/* Main Navigation Links */}
//           <Nav className="me-auto gap-3" style={{ fontSize: '18px' }}>
//             {/* <Nav.Link as={Link} to="/Increment">Increment</Nav.Link> */}
//             {/* <Nav.Link as={Link} to="/Todo">Todo List</Nav.Link> */}
//             <Nav.Link as={Link} to="/Product">Home</Nav.Link>
//           </Nav>

//           {/* Search Bar */}
//           <Form className="d-flex me-3">
//             <Form.Control
//               type="text"
//               placeholder="Search product..."
//               className="me-2"
//               style={{ width: "220px" }}
//             />
//             <Button type="submit" variant="outline-success">
//               Search
//             </Button>
//           </Form>

//           {/* Cart Button */}
          
//                <Dropdown.Menu>
//               <Dropdown.Item
//                 as="button"
//                 eventKey="all"
//                 onClick={() => handleCategorySelect("all")}
//               >
//                 All Categories
//               </Dropdown.Item>

//               {categories.map((cat, index) => {
//                 const categorySlug = cat.slug || cat;
//                 const categoryName =
//                   cat.name ||
//                   (typeof cat === "string"
//                     ? cat.replace(/-/g, " ")
//                     : "Unknown");

//                 return (
//                   <Dropdown.Item
//                     as="button"
//                     key={index}
//                     eventKey={categorySlug}
//                     onClick={() => handleCategorySelect(cat)}
//                     className="text-capitalize"
//                   >
//                     {categoryName}
//                   </Dropdown.Item>
//                 );
//               })}
//             </Dropdown.Menu>

//           <Button as={Link} to="/cart" variant="primary">
//             Cart ({cartItems.length})
//           </Button>


//         </Navbar.Collapse>
//       </Container>
//     </Navbar>
//   );
// }

// export default Header;



// import React, { useEffect, useState } from 'react';
// import { Navbar, Nav, Container, Form, Button, Dropdown, Spinner } from 'react-bootstrap';
// import { Link } from 'react-router-dom';
// import { useSelector } from 'react-redux';

// function Header() {
//   const cartItems = useSelector((state) => state.cart);
//   const [categories, setCategories] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [selectedCategory, setSelectedCategory] = useState("All Categories");

//   // Fetch categories from API
//   useEffect(() => {
//     setLoading(true);
//     fetch("https://dummyjson.com/products/categories")
//       .then((res) => res.json())
//       .then((data) => {
//         setCategories(Array.isArray(data) ? data : []);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error("Error fetching categories:", err);
//         setLoading(false);
//       });
//   }, []);

//   // Handle category selection
//   const handleCategorySelect = (cat) => {
//     const categoryName =
//       cat.name ||
//       (typeof cat === "string" ? cat.replace(/-/g, " ") : "Unknown");
//     setSelectedCategory(categoryName);
//     console.log("Selected category:", categoryName);
//   };

//   return (
//     <Navbar bg="light" expand="lg" className="mb-4 shadow-sm">
//       <Container>
//         {/* Brand */}
//         <Navbar.Brand as={Link} to="/Product">
//           🛍️ MyShop
//         </Navbar.Brand>

//         <Navbar.Toggle aria-controls="main-navbar-nav" />
//         <Navbar.Collapse id="main-navbar-nav">
//           {/* Navigation Links */}
//           <Nav className="me-auto gap-3" style={{ fontSize: '18px' }}>
//             <Nav.Link as={Link} to="/Product">Home</Nav.Link>
//           </Nav>

//           {/* Search Bar */}
//           <Form className="d-flex me-3">
//             <Form.Control
//               type="text"
//               placeholder="Search product..."
//               className="me-2"
//               style={{ width: "220px" }}
//             />
//             <Button type="submit" variant="outline-success">
//               Search
//             </Button>
//           </Form>

//           {/* Category Dropdown */}
//           <Dropdown className="me-3">
//             <Dropdown.Toggle variant="outline-primary" id="category-dropdown">
//               {selectedCategory}
//             </Dropdown.Toggle>

//             <Dropdown.Menu>
//               <Dropdown.Item onClick={() => handleCategorySelect("All")}>
//                 All Categories
//               </Dropdown.Item>

//               {loading ? (
//                 <Dropdown.Item disabled>
//                   <Spinner animation="border" size="sm" /> Loading...
//                 </Dropdown.Item>
//               ) : (
//                 categories.map((cat, index) => {
//                   const categoryName =
//                     cat.name ||
//                     (typeof cat === "string"
//                       ? cat.replace(/-/g, " ")
//                       : "Unknown");
//                   return (
//                     <Dropdown.Item
//                       key={index}
//                       onClick={() => handleCategorySelect(cat)}
//                       className="text-capitalize"
//                     >
//                       {categoryName}
//                     </Dropdown.Item>
//                   );
//                 })
//               )}
//             </Dropdown.Menu>
//           </Dropdown>

//           {/* Cart Button */}
//           <Button as={Link} to="/cart" variant="primary">
//             Cart ({cartItems.length})
//           </Button>
//         </Navbar.Collapse>
//       </Container>
//     </Navbar>
//   );
// }

// export default Header;


import React, { useEffect, useState } from 'react';
import { Navbar, Nav, Container, Form, Button, Dropdown, Spinner } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

function Header() {
  const cartItems = useSelector((state) => state.cart);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [searchTerm, setSearchTerm] = useState("");

  const navigate = useNavigate();

  // Fetch categories from API
  useEffect(() => {
    setLoading(true);
    fetch("https://dummyjson.com/products/categories")
      .then((res) => res.json())
      .then((data) => {
        setCategories(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching categories:", err);
        setLoading(false);
      });
  }, []);

  // Handle category selection
  const handleCategorySelect = (cat) => {
    const categorySlug = cat.slug || cat;
    const categoryName =
      cat.name ||
      (typeof cat === "string" ? cat.replace(/-/g, " ") : "Unknown");

    setSelectedCategory(categoryName);

    // Navigate to Product page with category query
    navigate(`/Product?category=${categorySlug}`);
  };

  // Handle search submission
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/Product?search=${encodeURIComponent(searchTerm)}`);
    } else {
      navigate("/Product");
    }
  };

  return (
    <Navbar bg="light" expand="lg" className="mb-4 shadow-sm">
      <Container>
        <Navbar.Brand as={Link} to="/Product">
          🛍️ MyShop
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-navbar-nav" />
        <Navbar.Collapse id="main-navbar-nav">
          <Nav className="me-auto gap-3" style={{ fontSize: '18px' }}>
            <Nav.Link as={Link} to="/Product">Home</Nav.Link>
            {/* <Nav.Link as={Link} to="/Product">Home</Nav.Link> */}
          </Nav>

          {/* Search Bar */}
          <Form className="d-flex me-3" onSubmit={handleSearch}>
            <Form.Control
              type="text"
              placeholder="Search product..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="me-2"
              style={{ width: "220px" }}
            />
            <Button type="submit" variant="outline-success">
              Search
            </Button>
          </Form>

          {/* Category Dropdown */}
          <Dropdown className="me-3">
            <Dropdown.Toggle variant="outline-primary" id="category-dropdown">
              {selectedCategory}
            </Dropdown.Toggle>

            <Dropdown.Menu>
              <Dropdown.Item onClick={() => handleCategorySelect("all")}>
                All Categories
              </Dropdown.Item>

              {loading ? (
                <Dropdown.Item disabled>
                  <Spinner animation="border" size="sm" /> Loading...
                </Dropdown.Item>
              ) : (
                categories.map((cat, index) => {
                  const categoryName =
                    typeof cat === "string"
                      ? cat.replace(/-/g, " ")
                      : cat.name || "Unknown";
                  return (
                    <Dropdown.Item
                      key={index}
                      onClick={() => handleCategorySelect(cat)}
                      className="text-capitalize"
                    >
                      {categoryName}
                    </Dropdown.Item>
                  );
                })
              )}
            </Dropdown.Menu>
          </Dropdown>

          {/* Cart Button */}
          <Button as={Link} to="/cart" variant="primary">
            Cart ({cartItems.length})
          </Button>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
