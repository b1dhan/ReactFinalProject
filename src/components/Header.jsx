function Header({ pendingCount }) {
  return (
    <header>
      <h1>React Todo List</h1>
      <p>Pending tasks: {pendingCount}</p>
    </header>
  );
}

export default Header;
