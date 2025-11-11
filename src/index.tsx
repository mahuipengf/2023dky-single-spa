import React from "react";
import ReactDOM from "react-dom";
import App from "./app";
import axios from "axios";
(async function () {
  // 获取页面地址中带有的鉴权参数
  let geturl = window.location.href;
  let getqyinfo = geturl.split("?")[1];
  let getqys = new URLSearchParams("?" + getqyinfo);
  let getqyname = getqys.get("authorizationCode");
  let getname;
  if (getqyname) {
    getname = getqyname.split("#")[0];
  }
  // 成功获取后进行鉴权
  if (getname) {
    const data: any = await axios.get("/api/rdb/auth/v2/gettoken", {
      params: {
        authorizationCode: getname,
      },
    });
    if (data?.data?.err === "") {
      localStorage.setItem("accessToken", data.data?.dat?.accessToken);
    }
  }
  // end
  ReactDOM.render(<App />, document.getElementById("layout"));
})();
