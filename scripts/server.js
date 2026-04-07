const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3456;

app.use(express.json());

// Serve skill registry
app.get('/api/registry', (req, res) => {
  const registryDir = path.join(__dirname, '..', 'skills', 'registry');
  const categories = fs.readdirSync(registryDir)
    .filter(f => f.endsWith('.md') && f !== 'README.md')
    .map(f => {
      const content = fs.readFileSync(path.join(registryDir, f), 'utf-8');
      const nameMatch = content.match(/^category:\s*(.+)$/m);
      const descMatch = content.match(/^description:\s*(.+)$/m);
      const countMatch = content.match(/^count:\s*(\d+)$/m);
      return {
        slug: f.replace('.md', ''),
        name: nameMatch ? nameMatch[1] : f.replace('.md', ''),
        description: descMatch ? descMatch[1] : '',
        count: countMatch ? parseInt(countMatch[1]) : 0
      };
    });

  res.json({ categories, total: categories.reduce((sum, c) => sum + c.count, 0) });
});

// Serve specific category
app.get('/api/registry/:category', (req, res) => {
  const filePath = path.join(__dirname, '..', 'skills', 'registry', `${req.params.category}.md`);
  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: 'Category not found' });
  }
  const content = fs.readFileSync(filePath, 'utf-8');
  res.json({ category: req.params.category, content });
});

// Serve agents
app.get('/api/agents', (req, res) => {
  const agentsDir = path.join(__dirname, '..', 'agents');
  const agents = fs.readdirSync(agentsDir)
    .filter(f => f.endsWith('.md'))
    .map(f => {
      const content = fs.readFileSync(path.join(agentsDir, f), 'utf-8');
      const nameMatch = content.match(/^name:\s*(.+)$/m);
      const descMatch = content.match(/^description:\s*(.+)$/m);
      return {
        slug: f.replace('.md', ''),
        name: nameMatch ? nameMatch[1] : f.replace('.md', ''),
        description: descMatch ? descMatch[1] : ''
      };
    });
  res.json({ agents });
});

// Serve scoring rules
app.get('/api/rules/scoring', (req, res) => {
  const filePath = path.join(__dirname, '..', 'rules', 'scoring.md');
  const content = fs.readFileSync(filePath, 'utf-8');
  res.json({ content });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', version: '1.0.0' });
});

app.listen(PORT, () => {
  console.log(`repo-skill-advisor API running on http://localhost:${PORT}`);
  console.log(`Registry: http://localhost:${PORT}/api/registry`);
  console.log(`Agents: http://localhost:${PORT}/api/agents`);
  console.log(`Health: http://localhost:${PORT}/api/health`);
});
