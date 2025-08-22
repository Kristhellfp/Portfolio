const AppCore = {
    start() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.whenReady());
        } else {
            this.whenReady();
        }
    },

    whenReady() {
        console.info('🚀 Core del portafolio activo');

        this.renderAbilities();
        this.renderWorks();
        this.activateMotion();
    },

    renderAbilities() {
        SkillsModule.displaySkills();
        console.info('🎯 Habilidades cargadas');
    },

    renderWorks() {
        const container = document.getElementById('projectsGrid');
        if (!container) return;

        container.innerHTML = ProjectsData.getProjects().map(project => `
            <div class="project-card">
                <h3><i class="${project.icon}"></i> ${project.name}</h3>
                <p class="project-description">${project.description}</p>
                <div class="project-buttons">
                    <a href="${project.githubUrl}" target="_blank">Ver GitHub</a>
                </div>
            </div>
        `).join('');

        console.info('📂 Proyectos cargados');
    },

    activateMotion() {
        console.info('✨ Motion effects activos');
    }
};

AppCore.start();
