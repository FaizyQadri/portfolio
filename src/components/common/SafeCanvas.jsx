import { Component, Suspense } from "react";

// The 3D scenes are decoration: if WebGL or a lazy chunk fails, render
// nothing instead of taking the whole page down.
class SafeCanvas extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) return null;
    return <Suspense fallback={null}>{this.props.children}</Suspense>;
  }
}

export default SafeCanvas;
