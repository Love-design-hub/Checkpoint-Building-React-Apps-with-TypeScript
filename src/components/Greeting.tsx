import React from 'react';

interface GreetingProps {
  name: string;
}

// Directly typing the destructured props object
const Greeting = ({ name }: GreetingProps) => {
  return (
    <div>
      <h1>Hello, {name}!</h1>
    </div>
  )
};

export default Greeting;