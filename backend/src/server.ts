import express from 'express';
import 'dotenv/config';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'HireFlow Backend running perfectly.' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
