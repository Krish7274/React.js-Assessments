import React from "react";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || "Something went wrong." };
  }

  componentDidCatch(error, info) {
    // You can log errors to a service here
    console.error("ErrorBoundary caught:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="pageCenter">
          <div className="card glass">
            <div className="badge danger">UI Error</div>
            <h2 className="title">Something crashed in the UI</h2>
            <p className="muted">{this.state.message}</p>
            <button className="btn primary" onClick={() => this.setState({ hasError: false, message: "" })}>
              Try again
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}