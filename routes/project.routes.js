import express from 'express';
import { auth } from "../middlewares/auth.js";
import {create, list, remove, update} from "../controllers/project.controller.js"

const router = express.Router();


// All authenticated users can list/create their own projects
router.get('/', auth, list);
router.post('/', auth, create);


// Only owner can update/delete own project; example of role guard for admins
router.put('/:id', auth, update);
router.delete('/:id', auth, remove);


// Example admin-only route (uncomment if needed)
// router.get('/admin/all', auth, requireRole('admin'), async (req,res)=>{ /* ... */});


export default router;