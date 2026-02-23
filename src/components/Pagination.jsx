function Pagination({pagination,getProduct}){
  const handleClick = (event, page) => {
    event.preventDefault();
    getProduct(page);
  };
  return(
    <>
    <div className="d-flex justify-content-center">
    <nav>
      <ul className="pagination">
          <li className="page-item">
            <a href="/" className={`page-link ${pagination.has_pre ? '' : 'disabled'}`} onClick={(event) => handleClick(event, pagination.current_page - 1)}>
              <span aria-hidden="true">&laquo;</span>
            </a>       
          </li>
            {[...new Array(pagination.total_pages)].map((_,i) => (
              <li className="page-item" key={`${i*1}`}>
                <a className={`page-link ${i + 1 === pagination.current_page && 'active'}`} href="/" onClick={(event) => handleClick(event, i + 1)}>
                  {i + 1}
                </a>
              </li>
            ),
          )}
          <li className="page-item">
            <a href="/" className={`page-link ${pagination.has_next ? '' : 'disabled'}`} onClick={(event) => handleClick(event, pagination.current_page + 1)} aria-label="Next">
              <span aria-hidden="true">&raquo;</span>
            </a>
          </li>
      </ul>
    </nav>
    </div>
    </>
  )
}
export default Pagination;