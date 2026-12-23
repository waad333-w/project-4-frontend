function Pagination({ page, lastPage, setPage }) {
  return (
    <div className="pagination">
      <button
        disabled={page <= 1}
        onClick={() => setPage(page - 1)}
      >
        Previous
      </button>

      <span>Page {page} of {lastPage}</span>

      <button
        disabled={page >= lastPage}
        onClick={() => setPage(page + 1)}
      >
        Next
      </button>
    </div>
  );
}

export default Pagination;