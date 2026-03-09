import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function Header() {
    return (
        <div
            style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                padding: '40px 20px',
                textAlign: 'center',
                color: 'white',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                marginBottom: '0px'
            }}
        >
            <h1
                style={{
                    fontSize: '48px',
                    fontWeight: 'bold',
                    margin: 0,
                    letterSpacing: '2px',
                    textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)',
                    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
                }}
            >
                LEARN HERE
            </h1>
            <p
                style={{
                    fontSize: '16px',
                    margin: '10px 0 0 0',
                    opacity: 0.9,
                    letterSpacing: '1px'
                }}
            >
                Your Gateway to Knowledge
            </p>
        </div>
    );
}

export default Header;
