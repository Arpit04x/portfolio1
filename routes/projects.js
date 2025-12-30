const express = require('express');
const router = express.Router();
const fs = require('fs').promises;
const path = require('path');

// Path to projects data file
const projectsFilePath = path.join(__dirname, '../data/projects.json');

// Helper function to read projects
const readProjects = async () => {
  try {
    const data = await fs.readFile(projectsFilePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    // If file doesn't exist, return empty array
    if (error.code === 'ENOENT') {
      return [];
    }
    throw error;
  }
};

// Helper function to write projects
const writeProjects = async (projects) => {
  // Ensure data directory exists
  const dataDir = path.dirname(projectsFilePath);
  await fs.mkdir(dataDir, { recursive: true });
  await fs.writeFile(projectsFilePath, JSON.stringify(projects, null, 2));
};

// GET /api/projects - Get all projects
router.get('/', async (req, res) => {
  try {
    const projects = await readProjects();
    res.json({
      success: true,
      count: projects.length,
      data: projects
    });
  } catch (error) {
    console.error('Error fetching projects:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch projects'
    });
  }
});

// GET /api/projects/:id - Get single project
router.get('/:id', async (req, res) => {
  try {
    const projects = await readProjects();
    const project = projects.find(p => p.id === req.params.id);
    
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    res.json({
      success: true,
      data: project
    });
  } catch (error) {
    console.error('Error fetching project:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch project'
    });
  }
});

// POST /api/projects - Create new project (admin only - add auth in production)
router.post('/', async (req, res) => {
  try {
    // In production, add authentication middleware here
    const { title, description, technologies, imageUrl, liveUrl, githubUrl } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: 'Title and description are required'
      });
    }

    const projects = await readProjects();
    const newProject = {
      id: `project-${Date.now()}`,
      title,
      description,
      technologies: technologies || [],
      imageUrl: imageUrl || '',
      liveUrl: liveUrl || '',
      githubUrl: githubUrl || '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    projects.push(newProject);
    await writeProjects(projects);

    res.status(201).json({
      success: true,
      message: 'Project created successfully',
      data: newProject
    });
  } catch (error) {
    console.error('Error creating project:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create project'
    });
  }
});

// PUT /api/projects/:id - Update project
router.put('/:id', async (req, res) => {
  try {
    const projects = await readProjects();
    const projectIndex = projects.findIndex(p => p.id === req.params.id);

    if (projectIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    const updatedProject = {
      ...projects[projectIndex],
      ...req.body,
      id: projects[projectIndex].id, // Prevent ID change
      updatedAt: new Date().toISOString()
    };

    projects[projectIndex] = updatedProject;
    await writeProjects(projects);

    res.json({
      success: true,
      message: 'Project updated successfully',
      data: updatedProject
    });
  } catch (error) {
    console.error('Error updating project:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update project'
    });
  }
});

// DELETE /api/projects/:id - Delete project
router.delete('/:id', async (req, res) => {
  try {
    const projects = await readProjects();
    const filteredProjects = projects.filter(p => p.id !== req.params.id);

    if (projects.length === filteredProjects.length) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    await writeProjects(filteredProjects);

    res.json({
      success: true,
      message: 'Project deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting project:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete project'
    });
  }
});

module.exports = router;

