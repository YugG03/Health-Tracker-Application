import { Router } from 'express';
import Habit from '../models/Habit';
import { authMiddleware, AuthRequest } from '../middleware/auth';
import { isoDate, calcStreak } from '../utils/streak';


const router = Router();
router.use(authMiddleware);


// create habit
router.post('/', async (req: AuthRequest, res) => {
try {
const { title, category, frequency, reminderTime, startDate } = req.body;
const habit = await Habit.create({ user: req.userId, title, category, frequency, reminderTime, startDate });
res.json(habit);
} catch (err) {
res.status(500).json({ message: 'Server error' });
}
});


// get all habits
router.get('/', async (req: AuthRequest, res) => {
try {
const habits = await Habit.find({ user: req.userId, archived: false }).sort({ createdAt: -1 });
res.json(habits);
} catch (err) {
res.status(500).json({ message: 'Server error' });
}
});


// toggle completion for a date
router.post('/:id/toggle', async (req: AuthRequest, res) => {
try {
const { id } = req.params;
const { date } = req.body; // expected YYYY-MM-DD
const habit = await Habit.findOne({ _id: id, user: req.userId });
if (!habit) return res.status(404).json({ message: 'Habit not found' });
const idx = habit.completedDates.indexOf(date);
if (idx === -1) habit.completedDates.push(date);
else habit.completedDates.splice(idx, 1);
await habit.save();
const streak = calcStreak(habit.completedDates);
res.json({ habit, streak });
} catch (err) {
res.status(500).json({ message: 'Server error' });
}
});


// update habit
router.put('/:id', async (req: AuthRequest, res) => {
try {
const { id } = req.params;
const updates = req.body;
const habit = await Habit.findOneAndUpdate({ _id: id, user: req.userId }, updates, { new: true });
if (!habit) return res.status(404).json({ message: 'Not found' });
res.json(habit);
} catch (err) {
res.status(500).json({ message: 'Server error' });
}
});


// delete
export default router;