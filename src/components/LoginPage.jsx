import axios from "axios";
import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css"
let API_BASE;
let API_PATH;
const {VITE_BASE_URL, VITE_API_PATH} = import.meta.env;
API_BASE = VITE_BASE_URL;
API_PATH = VITE_API_PATH;
function LoginPage({ setisAuth }){
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  // const [isAuth, setisAuth] = useState(false);
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((preData) => ({
      ...preData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const response = await axios.post(`${API_BASE}/admin/signin`, formData);
    const { token, expired } = response.data;
    document.cookie = `hexToken=${token};expires=${new Date(expired)};`;
    axios.defaults.headers.common.Authorization = token;
    setisAuth(true)
  } catch (error) {
    alert("登入失敗111: " + error);
  }
  };
    useEffect(() => {
    const token = document.cookie.replace(
      /(?:(?:^|.*;\s*)hexToken\s*=\s*([^;]*).*$)|^.*$/,
      "$1"
    );
    // axios.defaults.headers.common.Authorization = token;
if (token) {
      axios.defaults.headers.common.Authorization = token;
      const checkAdmin = async () => {
        try {
          await axios.post(`${API_BASE}/api/user/check`);
          setisAuth(true); // 如果 Token 有效，直接進入產品頁
        } catch (err) {
          alert(err.response.data.message);
        }
      };
      checkAdmin();
    }
  }, [setisAuth]);
  return(
    <>
    <div className="container login">
    <div className="row justify-content-center">
      <h1 className="h3 mb-3 font-weight-normal">請先登入</h1>
      <div className="col-8">
        <form id="form" className="form-signin" onSubmit={handleSubmit}>
          <div className="form-floating mb-3">
            <input
              type="email"
              className="form-control"
              id="username"
              name="username"
              placeholder="name@example.com"
              value={formData.username}
              onChange={handleInputChange}
              required
              autoFocus
              />
            <label htmlFor="username">Email address</label>
          </div>
          <div className="form-floating">
            <input
              type="password"
              className="form-control"
              id="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleInputChange}
              required
              />
            <label htmlFor="password">Password</label>
          </div>
          <button
            className="btn btn-lg btn-primary w-100 mt-3"
            type="submit"
            >
            登入
          </button>
        </form>
      </div>
    </div>
    <p className="mt-5 mb-3 text-muted">&copy; 2024~∞ - 六角學院</p>
    </div>
    </>
  )
}
export default LoginPage;