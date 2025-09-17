 import './loader.css'; // Custom styles

const WindowsSpinner = () => {
  return (
    <div className="loader">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className={`dot dot-${i + 1}`}></div>
      ))}
    </div>
  );
};

export default WindowsSpinner;
