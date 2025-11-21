import React from 'react';

// Ícone de seta para trás (Arrow Left)
const BackArrowIcon = () => (
    <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
    </svg>
);

const BackButton = ({ label = "Voltar" }) => {
    // Usamos window.history.back() para simular o botão Voltar do navegador.
    const handleBack = () => {
        window.history.back();
    };

    return (
        <button
            onClick={handleBack}
            className="flex items-center px-4 py-2 bg-gray-200 text-gray-800 font-semibold rounded-lg shadow-md hover:bg-gray-300 transition duration-150"
        >
            <BackArrowIcon />
            {label}
        </button>
    );
};

export default BackButton;
