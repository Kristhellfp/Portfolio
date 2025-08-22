const SkillsModule = {
    technologies: [
        { label: 'JavaScript', cssClass: 'tech-js', logo: 'assets/logos/js.png' },
        { label: 'HTML5', cssClass: 'tech-html', logo: 'assets/logos/html.png' },
        { label: 'CSS3', cssClass: 'tech-css', logo: 'assets/logos/css.png' },
        { label: 'Node.js', cssClass: 'tech-node', logo: 'assets/logos/node.png' },
    ],

    tools: [
        { label: 'Render', cssClass: 'tool-render', logo: 'assets/logos/RENDER.png' },
        { label: 'Git', cssClass: 'tool-git', logo: 'assets/logos/GIT.png' }
    ],

    buildSkillElement: function(item) {
        return `
            <div class="skill-box ${item.cssClass}" data-tooltip="${item.label}">
                <img src="${item.logo}" alt="${item.label}" class="skill-logo">
            </div>
        `;
    },

    displaySkills: function() {
        const techContainer = document.getElementById('techsGrid');
        const toolsContainer = document.getElementById('toolsGrid');

        if (techContainer) {
            techContainer.innerHTML = this.technologies.map(this.buildSkillElement).join('');
        }

        if (toolsContainer) {
            toolsContainer.innerHTML = this.tools.map(this.buildSkillElement).join('');
        }

        this.attachHoverEffects();
    },

    attachHoverEffects: function() {
        document.querySelectorAll('.skill-box').forEach(el => {
            el.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-5px) scale(1.1)';
            });

            el.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
        });
    }
};
