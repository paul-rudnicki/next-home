export default function Pagination({ totalPages, onPageClick }) {
  return (
    <div className="max-w-5xl mx-auto mb-10 flex justify-center gap-2">
      {Array.from({ length: totalPages }).map((_, index) => (
        <button
          key={index}
          onClick={() => {
            onPageClick(index + 1);
          }}
          className="bg-pink-600 hover:bg-pink-700 w-10 py-2 rounded-md uppercase font-semibold text-white"
        >
          {index + 1}
        </button>
      ))}
    </div>
  );
}
