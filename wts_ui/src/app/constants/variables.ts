import { environment } from 'src/environment/environment';
import { getLabelFromKey } from './functions';
const API_V1_END_POINT = environment.API_URL;

const KEYS = {
    API_TOKEN: 'api-token',
    USER_INFO: 'user-info',
    ROLE: 'role',
    USER_ID: 'userId'
};

const ROLES = {
    SUPERADMIN: 'super_admin',
    ADMIN: 'admin',
};
const USER_TYPES = {
    SUPERADMIN: {
        label: getLabelFromKey(ROLES.SUPERADMIN),
        value: ROLES.SUPERADMIN,
    },
    ADMIN: {
        label: getLabelFromKey(ROLES.ADMIN),
        value: ROLES.ADMIN,
    }
};
const getApiEndPoint = function () {
    let url = API_V1_END_POINT;
  
    return url;
  };



export {
    USER_TYPES,
    ROLES,
    KEYS,
    getApiEndPoint
  };