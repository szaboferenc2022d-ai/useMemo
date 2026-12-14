import { BrowserRouter, NavLink, Route, Routes, useParams } from "react-router-dom";
import "./App.css";
import UseMemoExample from "./components/UseMemoExample";
import { Container, Nav, Navbar, NavDropdown } from "react-bootstrap";
import ReflexGame from "./components/ReflexGame";

function Home() {
    return <main>HOME</main>;
}

function Customer() {
    const { name } = useParams();
    return <h1>Hello, {name}!</h1>;
}

function App() {
    return (
        <BrowserRouter>
            <Navbar className="bg-body-tertiary">
                <Container>
                    <Navbar.Brand href="/">ReactExamples</Navbar.Brand>
                    <Nav className="me-auto">
                        <NavDropdown title="React Hooks" id="basic-nav-dropdown">
                            <NavDropdown.Item href="/useMemo">useMemo</NavDropdown.Item>
                            <NavDropdown.Item href="/customer/John">useParams</NavDropdown.Item>
                            <NavDropdown.Item href="/reflex-game">Reflex Game</NavDropdown.Item>
                        </NavDropdown>
                    </Nav>
                </Container>
            </Navbar>

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/useMemo" element={<UseMemoExample />} />
                <Route path="/customer/:name" element={<Customer />} />
                <Route path="/reflex-game" element={<ReflexGame />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;