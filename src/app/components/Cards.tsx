'use client';
import { cafeteria } from "../data/Produtos";
import "./Cards.css";
import HeartLike from "./HeartLike";
import useAlerts from "../hooks/useAlerts";

export default function Cards() {
    const { ConfirmAlert, doubleAlert } = useAlerts();
    return (
        <section className="cards-section">
            <h1 className="cards-title">Sabores Exclusivos</h1>
            <main className="cards-container">
                {cafeteria.map((product, index) => (
                    <div key={index} className="card">
                        <div className="card-image-wrapper">
                            <img className="card-image" src={product.image} alt={product.title} />
                        </div>
                        <div className="card-content">
                            <div>
                                <h3 className="card-title">{product.title}</h3>
                                <HeartLike initialCount={product.like} />
                                <p className="card-description">{product.description}</p>
                            </div>
                            <button className="card-button" onClick={() => doubleAlert()}>Comprar : {product.price}</button>
                        </div>
                    </div>
                ))}
            </main>
        </section>
    );
}