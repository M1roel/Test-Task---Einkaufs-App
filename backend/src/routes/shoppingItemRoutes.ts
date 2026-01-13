import { Router } from 'express';
import { createItem, deleteItem, getAllItems, updateItem } from '../controllers/shoppingItemController';

const router = Router();

router.get('/', getAllItems);
router.post('/', createItem);
router.put('/:id', updateItem);
router.delete('/:id', deleteItem);

export default router;