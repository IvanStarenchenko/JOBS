export default async function handler(req, res) {
  const response = await fetch('https://arbeitnow.com/api/job-board-api?page=1&search=react');
  const data = await response.json();
  res.status(200).json(data);
}