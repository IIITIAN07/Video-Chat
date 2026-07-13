// It's a React feature called an Error Boundary.

// Its job is to prevent the entire app from crashing if one of its child components throws an error.


import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {//React automatically calls this if any child component throws an error.
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {//Runs after an error is caught.
    console.error('Video Chat Error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {// if an error has been caught, it displays a fallback UI instead of the crashed component tree.
      return (
        <div className="error-container">
          <h2>Something went wrong</h2>
          <p>{this.state.error.message}</p>
          <button onClick={() => window.location.reload()}>
            Reload Application
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary; 