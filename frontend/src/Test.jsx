// Simple test component to verify React is working
function Test() {
  return (
    <div style={{ 
      padding: '40px', 
      fontFamily: 'Arial, sans-serif',
      backgroundColor: '#f0f0f0',
      minHeight: '100vh'
    }}>
      <h1 style={{ color: '#333', fontSize: '32px', marginBottom: '20px' }}>
        ✅ React is Working!
      </h1>
      <p style={{ fontSize: '18px', color: '#666', marginBottom: '10px' }}>
        If you see this message, React is rendering correctly.
      </p>
      <div style={{ 
        backgroundColor: 'white', 
        padding: '20px', 
        borderRadius: '8px',
        marginTop: '20px'
      }}>
        <h2 style={{ color: '#333', marginBottom: '10px' }}>Next Steps:</h2>
        <ol style={{ lineHeight: '1.8' }}>
          <li>Check browser console (F12) for any errors</li>
          <li>Verify backend is running on port 5000</li>
          <li>Check that MongoDB is running</li>
          <li>If everything looks good, the main app should work</li>
        </ol>
      </div>
      <div style={{ 
        backgroundColor: '#e3f2fd', 
        padding: '20px', 
        borderRadius: '8px',
        marginTop: '20px'
      }}>
        <h3 style={{ color: '#1976d2' }}>FutureFlow Status Check:</h3>
        <p>✅ Frontend server: Running on port 3000</p>
        <p>✅ React: Working</p>
        <p>⏳ Backend: Check http://localhost:5000</p>
        <p>⏳ MongoDB: Check if service is running</p>
      </div>
    </div>
  );
}

export default Test;
