import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import session from 'express-session';
import flash from 'connect-flash';
import methodOverride from 'method-override';
import morgan from 'morgan';
import { fileURLToPath } from 'url';

import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import taskRoutes from './routes/taskRoutes.js';
import { ensureAuthLocals } from './middleware/auth.middleware.js';
import expressLayouts from 'express-ejs-layouts';

dotenv.config();
const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// DB
connectDB();

// View engine
app.set('view engine', 'ejs');
app.set('layout', 'layout');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(expressLayouts)
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));
app.use(morgan('dev'));
app.use(express.static(path.join(__dirname, 'public')));

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 1000 * 60 * 60 * 24 }
  })
);
app.use(flash());
app.use(ensureAuthLocals);

// Routes
app.get('/', (req, res) => {
  res.render('index', { title: 'Task Manager' });
});
app.use('/auth', authRoutes);
app.use('/tasks', taskRoutes);

// 404
app.use((req, res) => res.status(404).render('index', { title: 'Not Found' }));

// Start
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
