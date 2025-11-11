import _ from 'lodash';
import api from '../api';
import request from '../request';
import  AnalysysAgent from 'ans-javascript-sdk/sdk/AnalysysAgent_JS_SDK.es6.min.js'
export interface UserProfile {
  id: number;
  username: string;
  dispname: string;
  email: string;
  phone: string;
  im: string;
  is_root: boolean;
  pwd_updated_at: number;
  organization?: string
}

export default (function auth() {
  let isAuthenticated = false;
  let selftProfile = {} as UserProfile;
  return {
    getIsAuthenticated() {
      // return isAuthenticated;
      return localStorage.getItem('isAuth');
    },
    getSelftProfile() {
      return selftProfile;
    },
    checkAuthenticate: async (redirectToLogin = true) => {
      try {
        const dat = await request(api.selftProfile, undefined, true, redirectToLogin);
        // isAuthenticated = true;
        localStorage.setItem('isAuth', '1');
        selftProfile = {
          ...dat,
          isroot: dat.is_root === 1,
        };
        AnalysysAgent.alias(dat.username)
        AnalysysAgent.registerSuperProperty("userDepartment_ppl", dat.organization);
        AnalysysAgent.profileSet("$email", dat.email);
        AnalysysAgent.profileSet("$phone", dat.phone);
      } catch (e) {
        localStorage.removeItem('isAuth');
        AnalysysAgent.alias('用户未登录')
        AnalysysAgent.registerSuperProperty("userDepartment_ppl", '');
        AnalysysAgent.profileSet("$email", '');
        AnalysysAgent.profileSet("$phone", '');
        console.log(e);
      }
    },
    authenticate: async (
      reqBody: any,
      cbk: (selftProfile: UserProfile) => void
    ) => {
      try {
        await request(api.login, {
          method: 'POST',
          body: JSON.stringify(reqBody),
        });
        // isAuthenticated = true;
        localStorage.setItem('isAuth', '1');
        selftProfile = await request(api.selftProfile);
        if (_.isFunction(cbk)) cbk(selftProfile);
        AnalysysAgent.track("DCS_loginClick", {
          loginResult_var: "成功",
          loginWay_var:  reqBody.is_ldap ? "使用LDAP账号登录" : "未使用LDAP账号登录",
          failReason_var: "未失败",
        })
        AnalysysAgent.alias(reqBody.username);
        let obj = {
          "userId_ppl":selftProfile?.id,
          "userName_ppl":selftProfile?.dispname,
          "userIdentity_ppl":selftProfile?.is_root ? "超管" :"普通用户",
        }
        console.log("绑定用户",obj)
        AnalysysAgent.profileSet(obj)
      } catch (e:any) {
        console.log(e);
        AnalysysAgent.track("DCS_loginClick", {
          loginResult_var: "失败",
          loginWay_var:  reqBody.is_ldap ? "使用LDAP账号登录" : "未使用LDAP账号登录",
          failReason_var: e.toString() || '无法获取',
        })
      }
    },

    // authorize: async (data: any) => {
    //   try {
    //     const dat = data.redirect;
    //     window.location.href = api.authorize + '?redirect=' + dat;
    //   } catch (e) {
    //     console.log(e);
    //   }
    // },
    authorize: async (data: any) => {
      try {
        const url = await request(api.authorize + '?redirect=' + data.redirect);
        window.location.href = url.redirect;
      } catch (e) {
        console.log(e);
      }
    },

    signout: async (cbk: (p: any) => void) => {
      try {
        const logout = await request(api.logout);
        const err = logout.err;
        if (err) {
          console.log(err);
        } else {
          if (logout.redirect) {
            window.location.href = logout.redirect;
          }else{
            // isAuthenticated = false;
            localStorage.removeItem('isAuth');
            if (_.isFunction(cbk)) cbk(logout.msg);
          }
        }
      } catch (e) {
        console.log(e);
      }
    },
  };
})();
