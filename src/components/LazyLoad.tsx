export default function LazyLoad() {
  return (
    <div>
      <h2>Lazy Loading Component</h2>
      <p>
        {Array(100)
          .fill(
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
          )
          .join(" ")}
      </p>
    </div>
  );
}
