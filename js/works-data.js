const ProjectsData = {
    projects: [
        {
            name: "App-Tareas",
            description: "Aplicación que permite administrar las tareas asignadas y llevar un orden en las mismas",
            icon: "fas fa-shopping-cart",
            githubUrl: "https://kristhellfp.github.io/app-tareas/",
        },
        {
            name: "Biology.game",
            description: "Actividad interactiva que fomenta el buen manejo de los residuos: Siendo una herramienta divertida y útil.",
            icon: "fas fa-tasks",
            githubUrl: "https://kristhellfp.github.io/biology.game/",
          
        },
        {
            name: "Laberinto.game",
            description: "Juego compuesto de diez niveles, creado para niños pequeños para estimular rapidez y habilidad.",
            icon: "fas fa-cloud-sun",
            githubUrl: "https://kristhellfp.github.io/juego-repuesto/",
        },
        {
            name: "Semáforo",
            description: "Semáforo inteligente, que al ser conectado a un Raspberry Pi, permite llevar un monitoreo en tiempo real",
            icon: "fas fa-share-alt",
            githubUrl: "https://kristhellfp.github.io/frontendsemaforo/",
        
        },
        
    ],

    getProjects: function() {
        return this.projects;
    }
};