import { Button, Container, Nav, Navbar } from "react-bootstrap";
import SearchBar from "../Molecules/SearchBar";
import { Link } from 'react-router-dom';

const Header  = () =>{
        return(
       
        <Navbar bg="white" expand="lg" className="shadow-sm w-100">
            
                    <Container fluid>
                            <Navbar.Brand href="#" className="fw-bold text-primary fs-3">
                                Sport Show
                            </Navbar.Brand>
                            <Navbar.Toggle aria-controls="basic-navbat-nav"></Navbar.Toggle>
                            <Navbar.Collapse id="basic-navbar-nav ">
                                <Nav className="me-auto gap-3">
                                    <Nav.Link href="#Home">Home</Nav.Link>
                                    <Nav.Link href="#categories">Categories</Nav.Link>
                                    <Nav.Link href="#products">Products</Nav.Link>
                                </Nav>

                                <SearchBar/>
                                
                                <div className="d-flex-gap-3 ms-3">
                                    <Button variant="outline-primary" className="position-relative">
                                        <i className="bi bi-person" style={{fontSize:'1.25rem'}}></i>
                                    </Button>
                                    

                                    <Button variant="primary" className="position-relative ms-3">
                                        <i className="bi bi-cart" style={{fontSize:'1.25rem'}}></i>
                                    </Button>

                                </div>


                            </Navbar.Collapse>

                    </Container>
        </Navbar>
        
        )
};
 
export default Header;