import React from 'react'

const Header = () => {
    return (
        <>
            <nav className="navbar navbar-expand-lg  navbar-custom">
                <div className="container-fluid">
                    <a class="navbar-brand" href="#">
                        🌵 Transport CACTUS JACK
                    </a>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon" />
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav ms-auto mb-8 mb-lg-0">
                            <li className="nav-item">
                                <a className="nav-link active" aria-current="page" href="#hero">Inicio</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#servicios">Servicios</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#flota">Flota</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#">Cobertura</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#">Certificados</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#">Infraestructura</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#">Testimonios</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#">Contacto</a>
                            </li>
                        </ul>

                    </div>
                </div>
            </nav>
        </>
    )
}

export default Header