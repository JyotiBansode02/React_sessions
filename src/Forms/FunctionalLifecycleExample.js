import React, { useState, useEffect } from 'react';

function FunctionalLifecycleExample() {
  const [count, setCount] = useState(0);

  // Runs once after initial mount (like componentDidMount)
  useEffect(() => {
    console.log('🟢 Component mounted (useEffect with empty dependency array)');
    // API calls, setting up subscriptions

    // Return a function for cleanup (like componentWillUnmount)
    return () => {
      console.log('🔴 Component unmounted (cleanup function in useEffect)');
      // Clear timers, remove event listeners
    };
  }, []); // Empty dependency array ensures it runs only on mount/unmount

  // Runs after initial render and *every* update to 'count' (like componentDidUpdate)
  useEffect(() => {
    console.log('🔄 Component updated (count changed):', count);
  }, [count]); // Dependency array: runs when 'count' changes

  console.log('Render: Component function is called.');

  return (
    <div>
      <h1>Functional Component Lifecycle Demo</h1>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

export default FunctionalLifecycleExample;
