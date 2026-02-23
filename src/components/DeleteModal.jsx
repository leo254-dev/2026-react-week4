function DeleteModal({templateProduct,deltetModalClose,deleteProduct}){
  return(
    <>
        <div className="modal fade" id="delProductModal" aria-labelledby="exampleModalLabel" aria-hidden="true">
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header bg-danger text-white">
            <h5 className="modal-title" id="exampleModalLabel">刪除產品</h5>
            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div className="modal-body">
            是否刪除<strong className="text-danger">{templateProduct.title}</strong>(刪除後將無法恢復)。
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-outline-secondary" onClick={deltetModalClose}>取消</button>
            <button type="button" className="btn btn-danger" onClick={()=>deleteProduct(templateProduct.id)}>確認刪除</button>
          </div>
        </div>
      </div>
    </div>
    </>
  )
}
export default DeleteModal;