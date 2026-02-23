import axios from "axios";
import { useState, useEffect, useRef, useCallback } from "react";
import "bootstrap/dist/css/bootstrap.min.css"
import * as bootstrap from 'bootstrap';
import ProductModal from "./ProductModal";
import DeleteModal from "./DeleteModal";
import Pagination from "./Pagination";


let API_BASE;
let API_PATH;
const {VITE_BASE_URL, VITE_API_PATH} = import.meta.env;
API_BASE = VITE_BASE_URL;
API_PATH = VITE_API_PATH;
const initData = {
  title: "",
  category: "",
  origin_price: 0,
  price: 0,
  unit: "",
  description: "",
  content: "",
  is_enabled: 0,
  imageUrl: "",
  imagesUrl: []
}
function ProductsPage(){
  const handleModalInputChange = (e) => {
  const { name, value, checked, type } = e.target;
  setTemplateProduct((preData) => ({
    ...preData,
    [name]: type === "checkbox" ? checked : value,
  }));
  };
  // const [isAuth, setisAuth] = useState(false);
  const productModalRef = useRef(null);
  const deleteModalRef = useRef(null);
  const [modalType, setModalType] = useState("");
  const [templateProduct, setTemplateProduct] = useState(initData);
  const [pagination, setPagination] = useState({});
  const [Product,setProduct] = useState([]);
  const fileInputRef = useRef(null);
  const handleModalImageChange = (index, value) => {
    setTemplateProduct((pre) => {
      const newImage = [...pre.imagesUrl];
      newImage[index] = value;

      if (value !== "" && index === newImage.length - 1 && newImage.length < 5) {
        newImage.push("");
      }
      if (newImage[newImage.length - 1] === "" && newImage.length > 1) {
        newImage.pop();
      }
      return {
        ...pre,
        imagesUrl: newImage,
      };
    });
  };

  const handleAddImage = () => {
    setTemplateProduct((pre) => {
      const newImage = [...pre.imagesUrl];
      newImage.push("");
      return {
        ...pre,
        imagesUrl: newImage,
      };
    });
  };

  const handleDeleteImage = () => {
    setTemplateProduct((pre) => {
      const newImage = [...pre.imagesUrl];
      newImage.pop();
      return {
        ...pre,
        imagesUrl: newImage,
      };
    });
  };
    const handleFileChange = async (e) => {
    const file = e.target.files[0];
    const formData = new FormData();
    formData.append('fieldName', file);
    try {
      const res = await axios.post(`${API_BASE}/api/${API_PATH}/admin/upload`,  formData);
  
      const uploadImageUrl = res.data.imageUrl;
      console.log(uploadImageUrl);
  
      setTemplateProduct(prev=>({
        ...prev,
        imageUrl: uploadImageUrl
      }))
  } catch (error) {
    alert(error.response.data.message);
  }
  }
  const getProduct = useCallback(async(page = 1)=>{
    try {
      const res = await axios.get(`${API_BASE}/api/${API_PATH}/admin/products?page=${page}`)
      setProduct(res.data.products)
      setPagination(res.data.pagination)
    } catch (error) {
      console.log(error);
    }
  },[]);
  const openModal  = (mode,products)=>{
      setTemplateProduct((preData) => ({
      ...preData,
      ...products,
      imagesUrl: products.imagesUrl ? [...products.imagesUrl] : []
    }));
    setModalType(mode)
    productModalRef.current.show()
  }
  const closeModal = () => {
    productModalRef.current.hide();
    setTemplateProduct(initData);
  };
  const closedeleteModal = () => {
    deleteModalRef.current.hide();
  };
  const deltetModal = (product)=>{
  setTemplateProduct((product))
  deleteModalRef.current.show();
  }
  const deltetModalClose = ()=>{
    deleteModalRef.current.hide();
  }
  const updateProduct = async(id)=>{
    let url;
    let methods;
      url = `${API_BASE}/api/${API_PATH}/admin/product/${id}`;
      methods = "put";
    if(modalType === "create"){
      url = `${API_BASE}/api/${API_PATH}/admin/product`;
      methods = "post";
    }
    const productData = {
      data: {
        ...templateProduct,
        origin_price: Number(templateProduct.origin_price),
        price: Number(templateProduct.price),
        is_enabled: templateProduct.is_enabled ? 1 : 0,
        imagesUrl: templateProduct.imagesUrl?.filter(url => url.trim() !== ""),
      },
    };
    try {
      await axios[methods](url, productData);
      closeModal();
      getProduct();
    } catch (error) {
      alert(error.response.data.message);
    }
  }
  const deleteProduct = async (id) => {
      try {
        await axios.delete(
          `${API_BASE}/api/${API_PATH}/admin/product/${id}`,
        );
        getProduct();
        closedeleteModal();
      } catch (error) {
        alert(error.response.data.message);
      }
  };
  useEffect(()=>{
    productModalRef.current = new bootstrap.Modal("#productModal", {
      keyboard: false,
    });
    deleteModalRef.current = new bootstrap.Modal("#delProductModal", {
      keyboard: false,
    });
    return () => {
      getProduct();
    if (productModalRef.current) {
      productModalRef.current.dispose();
    }
    if (deleteModalRef.current) {
      deleteModalRef.current.dispose();
    }
  };
  },[getProduct])

  return(
    <>
    <div className="container">
      <div className="text-end mt-4">
        <button className="btn btn-primary" onClick={()=>openModal("create",initData)}>建立新的產品</button>
      </div>
      <table className="table mt-4">
        <thead>
          <tr>
            <th width="120">分類</th>
            <th>產品名稱</th>
            <th width="120">原價</th>
            <th width="120">售價</th>
            <th width="100">是否啟用</th>
            <th width="120">編輯</th>
          </tr>
        </thead>
        <tbody>
        {
          Product.map((products)=>(
          <tr key={products.id}>
            <td>{products.category}</td>
            <td>{products.title}</td>
            <td className="text-end">{products.origin_price}</td>
            <td className="text-end">{products.price}</td>
            <td>
              {
                products.is_enabled?(
                  <span className="text-success">啟用</span>
                ): (<span>未啟用</span>
                )
              }
            </td>
            <td>
              <div className="btn-group">
                <button onClick={()=>openModal("edit",products)} type="button" className="btn btn-outline-primary btn-sm">
                  編輯
                </button>
                <button onClick={()=>deltetModal(products)} type="button" className="btn btn-outline-danger btn-sm">
                  刪除
                </button>
              </div>
            </td>
          </tr>
          ))
        }
        </tbody>
      </table>
    </div>
    <ProductModal modalType={modalType} templateProduct={templateProduct} handleModalInputChange={handleModalInputChange} handleModalImageChange={handleModalImageChange} handleAddImage={handleAddImage} handleDeleteImage={handleDeleteImage} updateProduct={updateProduct} closeModal={closeModal} fileInputRef={fileInputRef}handleFileChange={handleFileChange}/>  
    <DeleteModal templateProduct={templateProduct}deltetModalClose={deltetModalClose}deleteProduct={deleteProduct}/>
    <Pagination pagination={pagination} getProduct={getProduct}/>
    </>
  )
}
export default ProductsPage;