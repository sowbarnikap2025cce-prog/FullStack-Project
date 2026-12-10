import express from 'express';

import {
    checkUser,
    users,
    singleusers,
    create,
    update,
    remove
} from '../Controller/User.js';

const route = express.Router();

route.get('/', users);
route.get('/check', checkUser);
route.get('/:id', singleusers);
route.post('/', create);
route.put('/:id', update);
route.delete('/:id', remove);

export default route;