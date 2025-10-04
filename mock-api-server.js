// Simple mock API server for testing the Issue Tracker application
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 8080;

// Middleware
app.use(cors());
app.use(express.json());

// Load sample data
const sampleData = JSON.parse(fs.readFileSync(path.join(__dirname, 'sample_issues.json'), 'utf8'));

// Mock API endpoint
app.get('/api/issues', (req, res) => {
  const { projectKey } = req.query;
  
  console.log(`API Request: GET /api/issues?projectKey=${projectKey}`);
  
  // Simulate API delay
  setTimeout(() => {
    if (!projectKey) {
      return res.status(400).json({
        success: false,
        message: 'Project key is required'
      });
    }
    
    // Filter data based on project key (for demo purposes)
    const filteredData = sampleData.map(issue => ({
      ...issue,
      issue_key: `${projectKey}-${issue.issue_key.split('-')[1]}`
    }));
    
    res.json(filteredData);
  }, 500); // 500ms delay to simulate network request
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Mock API Server running on http://localhost:${PORT}`);
  console.log(`📊 Available endpoints:`);
  console.log(`   GET /api/issues?projectKey=<KEY>`);
  console.log(`   GET /api/health`);
  console.log(`\n💡 Try: http://localhost:${PORT}/api/issues?projectKey=ABC`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n👋 Shutting down mock API server...');
  process.exit(0);
});
