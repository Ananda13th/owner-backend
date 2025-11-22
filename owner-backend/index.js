const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const owners = [
	{
		id: '1',
		name: 'John Lennon',
		isMaster: true,
		cats: [
			{ id: 'c1', name: 'Snowball', age: '4 years 0 month' },
			{ id: 'c2', name: 'Blackly', age: '2 years 3 months' },
		],
	},
	{
		id: '2',
		name: 'Paul McCartney',
		isMaster: false,
		cats: [],
	},
	{
		id: '3',
		name: 'Georgia Harrison',
		isMaster: false,
		cats: [],
	},
	{
		id: '4',
		name: 'Ringo Starr',
		isMaster: false,
		cats: [],
	},
];

app.get('/owners', (req, res) => {
	const page = Number(req.query.page ?? 1);
	const limit = Number(req.query.limit ?? 20);

	const start = (page - 1) * limit;
	const data = owners.slice(start, start + limit);

	res.json({
		data,
		page,
		hasMore: start + limit < owners.length,
	});
});

app.get('/owners/:id', (req, res) => {
	const { id } = req.params;
	const owner = owners.find((o) => o.id === id);

	if (!owner) {
		return res.status(404).json({ message: 'Owner not found' });
	}

	res.json(owner);
});

app.listen(PORT, () => {
	console.log(`Server running at http://localhost:${PORT}`);
});
