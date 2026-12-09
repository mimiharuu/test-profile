import { useEffect } from 'react';

// Higher-Order Component: wraps a page and logs when it mounts and unmounts.
// Spread (...props) passes every prop through to the wrapped component.
const withLogger = (WrappedComponent, name) => {
  const WithLogger = (props) => {
    useEffect(() => {
      console.log(`[${name}] page mounted`);
      return () => console.log(`[${name}] page unmounted`);
    }, []);

    return <WrappedComponent {...props} />;
  };

  WithLogger.displayName = `withLogger(${name})`;
  return WithLogger;
};

export default withLogger;
