import React from 'react';

const UpdatedComponents = () => {
  const [count, setCount] = React.useState(0);

  return (
    <div>
      <h1>Updated Components</h1>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
};

export default UpdatedComponents;
