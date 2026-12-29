import {DOMAIN, TOKEN, USER_LOGIN} from "../Utils/Setting/Config";
import Axios from "axios";
import {message} from "antd";

// Token hết hạn/không hợp lệ: backend trả 401 trong khi giao diện vẫn hiện "đã đăng nhập"
// (USER_LOGIN còn trong localStorage). Xóa phiên cũ để người dùng đăng nhập lại.
let sessionExpiredHandled = false;
Axios.interceptors.response.use(
    response => response,
    error => {
        const status = error.response?.status;
        const url = error.config?.url || '';
        const sentToken = !!error.config?.headers?.Authorization;
        if (status === 401 && sentToken && !url.includes('/auth/login') && !sessionExpiredHandled) {
            sessionExpiredHandled = true;
            localStorage.removeItem(TOKEN);
            localStorage.removeItem(USER_LOGIN);
            message.warning('Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại');
            setTimeout(() => {
                sessionExpiredHandled = false;
                window.location.assign('/');
            }, 1500);
        }
        return Promise.reject(error);
    }
);

export class baseService {
    put = (url, model) => {
        const token = localStorage.getItem(TOKEN);
        const config = {
            url: `${DOMAIN}/${url}`,
            method: 'PUT',
            data: model,
        };
        // Chỉ thêm Authorization nếu đã có token và url không bao gồm "login"
        if (token && !url.includes("login")) {
            config.headers = {
                'Authorization': `Bearer ${token}`
            };
        }
        return Axios(config).then(response => response.data).catch(error => { throw error });
    }

    post = (url, model) => {
        const token = localStorage.getItem(TOKEN);
        const config = {
            url: `${DOMAIN}/${url}`,
            method: 'POST',
            data: model,
        };
        // Chỉ thêm Authorization nếu đã có token và url không bao gồm "login"
        if (token && !url.includes("login")) {
            config.headers = {
                'Authorization': `Bearer ${token}`
            };
        }
        return Axios(config).then(response => response.data).catch(error => { throw error });
    }

    get = (url, useToken = true) => {
        const headers = {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Headers': 'Origin, X-Requested-With, Content-Type, Accept'
        };

        if (useToken) {
            const token = localStorage.getItem(TOKEN);
            if (token) {
                headers['Authorization'] = `Bearer ${token}`;
            }
        }

        const config = {
            url: `${DOMAIN}/${url}`,
            method: 'GET',
            headers
        };

        return Axios(config)
            .then(response => response.data)
            .catch(error => { throw error });
    };


    delete = (url) => {
        const token = localStorage.getItem(TOKEN);
        const config = {
            url: `${DOMAIN}/${url}`,
            method: 'DELETE',
        };
        // Chỉ thêm Authorization nếu đã có token và url không bao gồm "login"
        if (token && !url.includes("login")) {
            config.headers = {
                'Authorization': `Bearer ${token}`
            };
        }
        return Axios(config).then(response => response.data).catch(error => { throw error });
    }
}
