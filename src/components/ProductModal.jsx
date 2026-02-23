function ProductModal({modalType,templateProduct,handleModalInputChange,handleModalImageChange,handleAddImage,handleDeleteImage,updateProduct,closeModal,handleFileChange,fileInputRef}){
  return(
    <>
          <div id="productModal" className="modal fade" aria-labelledby="productModalLabel" aria-hidden="true">
    <div className="modal-dialog modal-xl">
    <div className="modal-content border-0">
      <div className="modal-header bg-dark text-white">
        <h5 id="productModalLabel" className="modal-title">
          <span>
            {modalType === "delete" ? "刪除" : modalType === "edit" ? "編輯": "新增"}
            產品</span>
        </h5>
        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" ></button>
      </div>
      <div className="modal-body">
        <div className="row text-start">
          <div className="col-sm-4">
            <div className="mb-2">
                {/* {JSON.stringify(templateProduct)} */}
                <label htmlFor="fileInput" className="form-label"> 圖片上傳 </label>
                <input onChange={handleFileChange} type="file" accept=".jpg,.jpeg,.png" className="form-control" id="fileInput" ref={fileInputRef}/>
                <label htmlFor="imageUrl1" className="form-label">輸入圖片網址</label>
                <input id="imageUrl" type="text" name="imageUrl" className="form-control" placeholder="請輸入圖片連結" value={templateProduct.imageUrl} onChange={handleModalInputChange}/>
                {templateProduct.imageUrl && 
                  <img className="img-fluid" src={templateProduct.imageUrl} alt="主圖" />}
            </div>
            <div className="border-top pt-3">
              <h6>副圖設定</h6>
                {templateProduct.imagesUrl?.map((url, i) => (
                  <div key={i} className="mb-2">
                    <input type="text" className='form-control mb-1' placeholder={`副圖 ${i + 1}`} value={url} onChange={(e) => handleModalImageChange(i, e.target.value)} />
                    {url && <img className="img-fluid mb-2" src={url} alt={`副圖${i + 1}`} />}
                  </div>                    
                ))}
              <div className="btn-group w-100">
                {templateProduct.imagesUrl?.length < 5 && (
                  <button onClick={handleAddImage} className="btn btn-outline-primary btn-sm">新增副圖</button>
                )}
                {templateProduct.imagesUrl?.length > 0 && (
                  <button onClick={handleDeleteImage} className="btn btn-outline-danger btn-sm">刪除副圖</button>
                )}
              </div>
            </div>
          </div>
          <div className="col-sm-8">
            <div className="mb-3">
              <label htmlFor="title" className="form-label">標題</label>
              <input
                id="title"
                type="text"
                name="title"
                className="form-control"
                placeholder="請輸入標題"
                value={templateProduct.title}
                onChange={handleModalInputChange}
                />
            </div>
            <div className="row">
              <div className="mb-3 col-md-6">
                <label htmlFor="category" className="form-label">分類</label>
                <input
                  id="category"
                  type="text"
                  name="category"
                  className="form-control"
                  placeholder="請輸入分類"
                  value={templateProduct.category}
                  onChange={handleModalInputChange}
                  />
              </div>
              <div className="mb-3 col-md-6">
                <label htmlFor="unit" className="form-label">單位</label>
                <input
                  id="unit"
                  type="text"
                  name="unit"
                  className="form-control"
                  placeholder="請輸入單位"
                  value={templateProduct.unit}
                  onChange={handleModalInputChange}
                  />
              </div>
            </div>
            <div className="row">
              <div className="mb-3 col-md-6">
                <label htmlFor="origin_price" className="form-label">原價</label>
                <input
                  id="origin_price"
                  type="number"
                  name="origin_price"
                  min="0"
                  className="form-control"
                  placeholder="請輸入原價"
                  value={templateProduct.origin_price}
                  onChange={handleModalInputChange}
                  />
              </div>
              <div className="mb-3 col-md-6">
                <label htmlFor="price" className="form-label">售價</label>
                <input
                  id="price"
                  type="number"
                  min="0"
                  name="price"
                  className="form-control"
                  placeholder="請輸入售價"
                  value={templateProduct.price}
                  onChange={handleModalInputChange}
                  />
              </div>
            </div>
            <hr />
            <div className="mb-3">
              <label htmlFor="description" className="form-label">產品描述</label>
              <textarea
                id="description"
                className="form-control"
                placeholder="請輸入產品描述"
                name="description"
                value={templateProduct.description}
                onChange={handleModalInputChange}
                ></textarea>
            </div>
            <div className="mb-3">
              <label htmlFor="content" className="form-label">說明內容</label>
              <textarea
                id="content"
                className="form-control"
                placeholder="請輸入說明內容"
                name="content"
                value={templateProduct.content}
                onChange={handleModalInputChange}
                ></textarea>
            </div>
            <div className="mb-3">
              <div className="form-check">
                <input
                  id="is_enabled"
                  className="form-check-input"
                  type="checkbox"
                  name="is_enabled"
                  checked={!!templateProduct.is_enabled}
                  onChange={handleModalInputChange}
                  />
                <label className="form-check-label" htmlFor="is_enabled">
                  是否啟用
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-footer">
        <button type="button" className="btn btn-outline-secondary" data-bs-dismiss="modal" onClick={() => closeModal()}>取消</button>
        <button type="button" className="btn btn-primary" onClick={() => updateProduct(templateProduct.id)}> 確認</button>
      </div>
    </div>
    </div>
    </div>
    </>
  )

}
export default ProductModal;