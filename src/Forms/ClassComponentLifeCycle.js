import React, { Component } from 'react';

class LifecycleExample extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
    console.log('1. Constructor: Initializes state and binds methods.');
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    console.log('2. getDerivedStateFromProps: Sync state and props (rarely used).');
    return null; // Return null if no state update is needed from props
  }

  componentDidMount() {
    console.log('4. componentDidMount: Component successfully mounted to DOM. Good for API calls, subscriptions, and DOM manipulation.');
    // Example: Fetching data after mounting
    // fetch('https://api.example.com/data').then(...)
  }

  shouldComponentUpdate(nextProps, nextState) {
    console.log('5. shouldComponentUpdate: Decides if component should re-render (performance optimization). Returns true by default.');
    return true; // Allows the update to proceed
  }

  componentDidUpdate(prevProps, prevState) {
    console.log('7. componentDidUpdate: Called after component re-renders. Use for side effects based on state/prop changes.');
    // Example: Update DOM based on new state, make network requests
    // if (this.state.count !== prevState.count) { ... }
  }

  componentWillUnmount() {
    console.log('8. componentWillUnmount: Called just before component is removed from DOM. Use for cleanup (clear timers, event listeners, etc.).');
    // Example: clearInterval(this.timerId);
  }

  incrementCount = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    console.log('3. Render: Renders the UI (should be a pure function).');
    return (
      <div>
        <h1>Component Lifecycle Demo</h1>
        <p>Count: {this.state.count}</p>
        <button onClick={this.incrementCount}>Increment</button>
      </div>
    );
  }
}

export default LifecycleExample;
