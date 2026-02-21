// MINIMAL WORKING VERSION - Use this if nothing else works
import { useState } from 'react';

function App() {
  const [page, setPage] = useState('splash');

  // Splash screen
  if (page === 'splash') {
    setTimeout(() => setPage('landing'), 2500);
    return (
      <div style={{ 
        height: '100vh', 
        width: '100%', 
        backgroundColor: 'black', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center' 
      }}>
        <h1 style={{ 
          color: 'white', 
          fontSize: '60px', 
          fontWeight: 'bold',
          fontFamily: 'Arial, sans-serif'
        }}>
          FutureFlow
        </h1>
      </div>
    );
  }

  // Landing page
  if (page === 'landing') {
    return (
      <div style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        backgroundColor: 'white',
        fontFamily: 'Arial, sans-serif'
      }}>
        <div style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: '60px', marginBottom: '20px', color: '#333' }}>
            FutureFlow
          </h1>
          <p style={{ fontSize: '18px', color: '#666', marginBottom: '30px', maxWidth: '600px' }}>
            Your complete end-to-end career roadmap platform. 
            Discover personalized paths, track progress, and achieve your career goals.
          </p>
          <button 
            onClick={() => setPage('login')}
            style={{
              padding: '12px 24px',
              backgroundColor: '#2563eb',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              cursor: 'pointer',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#1d4ed8'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#2563eb'}
          >
            Get Started
          </button>
        </div>
      </div>
    );
  }

  // Login page
  if (page === 'login') {
    return (
      <div style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: 'linear-gradient(to bottom right, #3b82f6, #8b5cf6)',
        fontFamily: 'Arial, sans-serif'
      }}>
        <div style={{ 
          backgroundColor: 'white', 
          padding: '40px', 
          borderRadius: '12px',
          width: '400px',
          boxShadow: '0 20px 25px rgba(0,0,0,0.15)'
        }}>
          <h2 style={{ textAlign: 'center', marginBottom: '10px', fontSize: '28px' }}>
            FutureFlow
          </h2>
          <p style={{ textAlign: 'center', color: '#666', marginBottom: '30px' }}>
            Login to your account
          </p>
          
          <form onSubmit={(e) => {
            e.preventDefault();
            alert('Login functionality requires backend connection. Backend should be running on port 5000.');
            setPage('dashboard');
          }}>
            <input
              type="email"
              placeholder="Email"
              style={{
                width: '100%',
                padding: '12px',
                marginBottom: '15px',
                border: '1px solid #ddd',
                borderRadius: '6px',
                fontSize: '16px',
                boxSizing: 'border-box'
              }}
              required
            />
            <input
              type="password"
              placeholder="Password"
              style={{
                width: '100%',
                padding: '12px',
                marginBottom: '20px',
                border: '1px solid #ddd',
                borderRadius: '6px',
                fontSize: '16px',
                boxSizing: 'border-box'
              }}
              required
            />
            <button 
              type="submit"
              style={{
                width: '100%',
                padding: '12px',
                backgroundColor: '#2563eb',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                fontSize: '16px',
                cursor: 'pointer'
              }}
            >
              Login
            </button>
          </form>
          
          <p style={{ textAlign: 'center', marginTop: '20px', color: '#666' }}>
            Don't have an account?{' '}
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); setPage('signup'); }}
              style={{ color: '#2563eb', textDecoration: 'none' }}
            >
              Sign up
            </a>
          </p>
        </div>
      </div>
    );
  }

  // Signup page
  if (page === 'signup') {
    return (
      <div style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: 'linear-gradient(to bottom right, #8b5cf6, #ec4899)',
        fontFamily: 'Arial, sans-serif'
      }}>
        <div style={{ 
          backgroundColor: 'white', 
          padding: '40px', 
          borderRadius: '12px',
          width: '400px',
          boxShadow: '0 20px 25px rgba(0,0,0,0.15)'
        }}>
          <h2 style={{ textAlign: 'center', marginBottom: '30px', fontSize: '28px' }}>
            Create Account
          </h2>
          
          <form onSubmit={(e) => {
            e.preventDefault();
            alert('Signup functionality requires backend connection. Backend should be running on port 5000.');
            setPage('dashboard');
          }}>
            <input
              type="text"
              placeholder="Full Name"
              style={{
                width: '100%',
                padding: '12px',
                marginBottom: '15px',
                border: '1px solid #ddd',
                borderRadius: '6px',
                fontSize: '16px',
                boxSizing: 'border-box'
              }}
              required
            />
            <input
              type="email"
              placeholder="Email"
              style={{
                width: '100%',
                padding: '12px',
                marginBottom: '15px',
                border: '1px solid #ddd',
                borderRadius: '6px',
                fontSize: '16px',
                boxSizing: 'border-box'
              }}
              required
            />
            <input
              type="password"
              placeholder="Password"
              style={{
                width: '100%',
                padding: '12px',
                marginBottom: '15px',
                border: '1px solid #ddd',
                borderRadius: '6px',
                fontSize: '16px',
                boxSizing: 'border-box'
              }}
              required
            />
            <input
              type="password"
              placeholder="Confirm Password"
              style={{
                width: '100%',
                padding: '12px',
                marginBottom: '20px',
                border: '1px solid #ddd',
                borderRadius: '6px',
                fontSize: '16px',
                boxSizing: 'border-box'
              }}
              required
            />
            <button 
              type="submit"
              style={{
                width: '100%',
                padding: '12px',
                backgroundColor: '#8b5cf6',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                fontSize: '16px',
                cursor: 'pointer'
              }}
            >
              Sign Up
            </button>
          </form>
          
          <p style={{ textAlign: 'center', marginTop: '20px', color: '#666' }}>
            Already have an account?{' '}
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); setPage('login'); }}
              style={{ color: '#8b5cf6', textDecoration: 'none' }}
            >
              Login
            </a>
          </p>
        </div>
      </div>
    );
  }

  // Dashboard
  if (page === 'dashboard') {
    return (
      <div style={{ 
        minHeight: '100vh', 
        backgroundColor: '#f9fafb',
        fontFamily: 'Arial, sans-serif',
        padding: '40px'
      }}>
        <h1 style={{ fontSize: '36px', marginBottom: '20px', color: '#333' }}>
          Welcome to FutureFlow
        </h1>
        <div style={{ 
          backgroundColor: 'white', 
          padding: '30px', 
          borderRadius: '12px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          marginBottom: '20px'
        }}>
          <h2 style={{ fontSize: '24px', marginBottom: '10px', color: '#333' }}>
            ✅ Frontend is Working!
          </h2>
          <p style={{ color: '#666', lineHeight: '1.6' }}>
            The React app is running successfully on port 3000.
          </p>
          <p style={{ color: '#666', lineHeight: '1.6', marginTop: '10px' }}>
            To use full features (login, roadmaps, etc.), make sure the backend is running on port 5000.
          </p>
        </div>
        
        <div style={{ 
          backgroundColor: '#dbeafe', 
          padding: '20px', 
          borderRadius: '12px',
          marginBottom: '20px'
        }}>
          <h3 style={{ fontSize: '20px', marginBottom: '10px', color: '#1e40af' }}>
            Backend Status Check:
          </h3>
          <p style={{ color: '#1e3a8a', marginBottom: '10px' }}>
            Open a new terminal and run:
          </p>
          <code style={{ 
            backgroundColor: '#1e3a8a', 
            color: 'white', 
            padding: '10px', 
            borderRadius: '6px',
            display: 'block',
            marginBottom: '10px'
          }}>
            cd backend && npm run dev
          </code>
          <p style={{ color: '#1e3a8a' }}>
            Then check: <a href="http://localhost:5000" target="_blank" style={{ color: '#2563eb' }}>http://localhost:5000</a>
          </p>
        </div>

        <button 
          onClick={() => setPage('landing')}
          style={{
            padding: '12px 24px',
            backgroundColor: '#2563eb',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '16px',
            cursor: 'pointer'
          }}
        >
          Back to Landing
        </button>
      </div>
    );
  }

  return <div>Loading...</div>;
}

export default App;
