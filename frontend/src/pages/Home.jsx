import React from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
    const navigate = useNavigate();

    return (
        <div className="home-page">
            <div className="home-content">
                <h1 className="home-title">My Restaurant</h1>
                <p className="home-subtitle">Добро пожаловать в лучший ресторан города!</p>
                <p className="home-description">
                    У нас вы найдете изысканные блюда на любой вкус.
                    Свежие продукты, авторская кухня и уютная атмосфера.
                </p>
                <button
                    className="home-button"
                    onClick={() => navigate('/menus')}
                >
                    Наше меню
                </button>
            </div>
        </div>
    );
}

export default Home;