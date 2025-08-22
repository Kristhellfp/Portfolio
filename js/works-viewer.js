
const WorksViewer = {
    makeCard(work) {
        return `
            <article class="work-card">
                <header>
                    <span class="work-icon">
                        <i class="${work.icon}"></i>
                    </span>
                    <h3>${work.name}</h3>
                </header>
                <p class="work-description">${work.description}</p>
                <footer class="work-links">
                    <a href="${work.githubUrl}" class="btn-github" target="_blank">
                        <i class="fab fa-github"></i> Código
                    </a>
                    <a href="${work.liveUrl}" class="btn-live" target="_blank">
                        <i class="fas fa-external-link-alt"></i> Demo
                    </a>
                </footer>
            </article>
        `;
    },

    renderWorks() {
        const container = document.querySelector('#worksGrid');
        const list = WorksData.getWorks();

        if (!container || !list) return;

        container.innerHTML = list.map(item => this.makeCard(item)).join('');
    }
};
