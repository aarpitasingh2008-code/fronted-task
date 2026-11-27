function HelloWorld() {
  const name = "Arpita";
  const age = 19;

  return (
    <div>
      <h1>Hello World!</h1>
      <h2>Welcome, {name}</h2>
      <p>My age is {age}</p>
      <p>Next year I will be {age + 1} years old.</p>
    </div>
  );
}

function App() {
  return (
    <div>
      <HelloWorld />
    </div>
  );
}

export default App;