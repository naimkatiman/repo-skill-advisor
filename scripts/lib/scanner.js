/**
 * scanner.js — Repository scanner
 * Extracts structural signals from a GitHub repository
 */

const path = require('path');

/**
 * Scan a GitHub repository and extract structural signals
 * @param {string} repoUrl - GitHub repository URL
 * @returns {object} Scan results with detected signals
 */
async function scanRepo(repoUrl) {
  const { owner, repo } = parseGitHubUrl(repoUrl);

  // Build scan result from GitHub API or local analysis
  const scan = {
    url: repoUrl,
    owner,
    repo,
    files: [],
    keyFiles: {},
    readme: '',
    hasReadme: false,
    hasLicense: false,
    hasTests: false,
    hasCI: false,
    hasDocker: false,
    hasLinter: false,
    hasDocs: false,
    hasEnvExample: false,
    hasSecurity: false,
    hasContributing: false,
    hasChangelog: false,
    commitCount: 0,
    contributorCount: 0,
    stars: 0,
    forks: 0,
    lastActivity: null,
    packageJson: null
  };

  try {
    // Fetch repo metadata via GitHub API
    const repoData = await fetchGitHub(`/repos/${owner}/${repo}`);
    if (repoData) {
      scan.stars = repoData.stargazers_count || 0;
      scan.forks = repoData.forks_count || 0;
      scan.lastActivity = repoData.pushed_at;
    }

    // Fetch file tree
    const tree = await fetchGitHub(`/repos/${owner}/${repo}/git/trees/HEAD?recursive=1`);
    if (tree && tree.tree) {
      scan.files = tree.tree
        .filter(t => t.type === 'blob')
        .map(t => t.path);

      // Detect key files
      for (const file of scan.files) {
        const basename = path.basename(file).toLowerCase();
        const dir = path.dirname(file);

        scan.keyFiles[basename] = true;
        scan.keyFiles[file] = true;

        // Signal detection
        if (basename === 'readme.md') scan.hasReadme = true;
        if (basename === 'license' || basename === 'license.md') scan.hasLicense = true;
        if (basename === 'contributing.md') scan.hasContributing = true;
        if (basename === 'security.md') scan.hasSecurity = true;
        if (basename === 'changelog.md') scan.hasChangelog = true;
        if (basename === '.env.example' || basename === '.env.docker.example') scan.hasEnvExample = true;
        if (basename === 'dockerfile' || basename === 'docker-compose.yml') scan.hasDocker = true;

        // CI detection
        if (dir.startsWith('.github/workflows') || basename === '.gitlab-ci.yml' ||
            basename === 'jenkinsfile' || basename === '.circleci') {
          scan.hasCI = true;
        }

        // Test detection
        if (file.includes('test') || file.includes('spec') || file.includes('__tests__') ||
            basename === 'jest.config.js' || basename === 'jest.config.ts' ||
            basename === 'vitest.config.ts' || basename === 'pytest.ini') {
          scan.hasTests = true;
        }

        // Linter detection
        if (basename.startsWith('.eslint') || basename === 'eslint.config.js' ||
            basename === '.prettierrc' || basename === 'prettier.config.js' ||
            basename === 'ruff.toml' || basename === '.flake8') {
          scan.hasLinter = true;
        }

        // Docs detection
        if (dir === 'docs' || dir.startsWith('docs/')) scan.hasDocs = true;
      }
    }

    // Fetch README
    const readmeData = await fetchGitHub(`/repos/${owner}/${repo}/readme`);
    if (readmeData && readmeData.content) {
      scan.readme = Buffer.from(readmeData.content, 'base64').toString('utf-8');
    }

    // Fetch commit count (approximate from default branch)
    const commits = await fetchGitHub(`/repos/${owner}/${repo}/commits?per_page=1`);
    if (commits && Array.isArray(commits)) {
      scan.commitCount = parseInt(commits._headers?.['x-total-count'] || '0', 10) || 50;
    }

    // Fetch contributors count
    const contributors = await fetchGitHub(`/repos/${owner}/${repo}/contributors?per_page=1`);
    if (contributors && Array.isArray(contributors)) {
      scan.contributorCount = contributors.length;
    }

  } catch (err) {
    console.warn(`  Warning: Could not fetch some repo data: ${err.message}`);
    console.warn('  Continuing with partial scan results...');
  }

  return scan;
}

/**
 * Parse a GitHub URL into owner and repo
 */
function parseGitHubUrl(url) {
  const match = url.match(/github\.com\/([^/]+)\/([^/]+)/);
  if (!match) throw new Error(`Invalid GitHub URL: ${url}`);
  return { owner: match[1], repo: match[2].replace(/\.git$/, '') };
}

/**
 * Fetch from GitHub API with optional token auth
 */
async function fetchGitHub(endpoint) {
  const baseUrl = 'https://api.github.com';
  const headers = {
    'Accept': 'application/vnd.github.v3+json',
    'User-Agent': 'repo-skill-advisor/1.0'
  };

  if (process.env.GITHUB_TOKEN) {
    headers['Authorization'] = `token ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const response = await fetch(`${baseUrl}${endpoint}`, { headers });
    if (!response.ok) {
      if (response.status === 403) {
        console.warn('  GitHub API rate limit may be exceeded. Set GITHUB_TOKEN for higher limits.');
      }
      return null;
    }
    const data = await response.json();
    data._headers = Object.fromEntries(response.headers.entries());
    return data;
  } catch (err) {
    return null;
  }
}

module.exports = { scanRepo, parseGitHubUrl };
