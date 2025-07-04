document.addEventListener('DOMContentLoaded', () => {
  const githubContainer = document.getElementById('github-container');
  
  if (githubContainer) {
    fetch('https://api.github.com/users/Alan-Quiroga/repos?sort=updated&per_page=6')
      .then(response => {
        if (!response.ok) {
          throw new Error(`Error HTTP: ${response.status}`);
        }
        return response.json();
      })
      .then(repos => {
        // Filtra repositorios (opcional: elimina forks)
        const filteredRepos = repos.filter(repo => !repo.fork);
        
        if (filteredRepos.length === 0) {
          githubContainer.innerHTML = `
            <p class="no-repos">No se encontraron repositorios públicos.</p>
          `;
          return;
        }

        // Genera las tarjetas de repositorios
        githubContainer.innerHTML = filteredRepos.map(repo => `
          <div class="project-card">
            <div class="project-content">
              <div class="project-tech">
                ${repo.language ? `
                  <span class="tech-tag">
                    <i class="fas fa-code"></i> ${repo.language}
                  </span>
                ` : ''}
                <span class="tech-tag">
                  <i class="fas fa-star"></i> ${repo.stargazers_count}
                </span>
                <span class="tech-tag">
                  <i class="fas fa-code-branch"></i> ${repo.forks_count}
                </span>
              </div>
              <h3 class="project-title">${repo.name}</h3>
              <p class="project-description">
                ${repo.description ? repo.description : 'Sin descripción'}
              </p>
              <div class="project-links">
                <a href="${repo.html_url}" class="project-link link-code" target="_blank" rel="noopener">
                  <i class="fab fa-github"></i> Código
                </a>
                ${repo.homepage ? `
                <a href="${repo.homepage}" class="project-link link-demo" target="_blank" rel="noopener">
                  <i class="fas fa-external-link-alt"></i> Demo
                </a>
                ` : ''}
              </div>
            </div>
          </div>
        `).join('');
      })
      .catch(error => {
        console.error('Error al cargar repositorios:', error);
        githubContainer.innerHTML = `
          <p class="error-message">
            No se pudieron cargar los repositorios. 
            <a href="https://github.com/Alan-Quiroga" target="_blank" rel="noopener">
              Visita mi GitHub directamente
            </a>
          </p>
        `;
      });
  }
});