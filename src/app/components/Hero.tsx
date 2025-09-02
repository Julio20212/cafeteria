import "./Hero.css";
export default function Hero() {
    return (
        
        <section className="hero-section">
            <div className="hero-text">
                <h1 className="hero-title">BEM-VINDOS ao</h1>
                <h2 className="hero-subtitle">Quintiliano's Café</h2>
                <h2 className="hero-phrase">
                    Nada como um café especial para transformar o seu dia!
                </h2>
                <p className="hero-description">
                    Nossas bebidas e quitutes são preparados com ingredientes de qualidade, 
                    cuidado artesanal e aquele sabor que desperta sorrisos a cada momento.
                </p>
            </div>
            <div className="hero-image">
                <img src="fundo4-removebg-preview.png" alt="fundo"/>
            </div>
        </section>
    );
}