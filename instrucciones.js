function mostrarSeccion(id){

    // Selecciona todas las secciones
    const secciones = document.querySelectorAll('.seccion');

    // Oculta todas
    secciones.forEach(sec => {
        sec.classList.remove('activa');
    });

    // Muestra la sección elegida
    document.getElementById(id).classList.add('activa');

    // Selecciona el aside
    const aside = document.getElementById('info-extra');

    // Cambia el contenido del aside
    if(id === 'principal'){

        aside.innerHTML = `
        <div class="card">
        <center>INFORMACIÓN ADICIONAL<center>
    </div>
    <div class="card">
    <h5>GOLPEAN A OTROS PECES😯</h5>
    <p>Los científicos han observado que algunos pulpos golpean peces con sus tentáculos, incluso cuando no están cazando.
A veces lo hacen para apartarlos, castigarlos o controlar grupos de peces mientras cazan juntos.</p>
    </div>

    <div class="card">
    <h5>¡PUDEN SOÑAR!💤</h5>
    <p>Mientras duermen, los pulpos cambian rápidamente de color y textura.
Los investigadores creen que podrían estar soñando o reviviendo experiencias, parecido a la fase REM de los humanos.</p>
    </div>

    <div class="card">
    <h5>SANGRE AZUL💧</h5>
    <p>Los pulpos tienen sangre azul porque en lugar de usar hierro para transportar el oxígeno, usan una proteína llamada
     hemocianina que contiene cobre. Esta sustancia funciona mejor que la sangre roja en aguas frías y con poco oxígeno, por
      eso les ayuda a sobrevivir en el fondo del mar.</p>
      </div>
        `;

    } else if(id === 'deportes'){

        aside.innerHTML = `
        <div class="card">
            <center>NOTICIAS DEPORTIVAS</center>
            </div>

            <div class="card">
            <h5>¿Neymar al Mundial?🌎</h5>
            <p>Entre tantos nombres, hay uno que parece no terminar de encajar: Neymar Jr. El talentoso delantero, que
             supo brillar en uno de los FC Barcelona más demoledores de la historia junto a Lionel Messi y Luis Suárez,
              y que se convirtió en la bandera de la selección brasileña desde la salida de la generación dorada antes mencionada,
               apenas logró meterse en la lista de 55 futbolistas convocados que presentó Ancelotti esta semana.</p>
               <br>
               <img src="https://media.cnn.com/api/v1/images/stellar/prod/gettyimages-1732585558.jpg" class="img-aside">
               </div>
        `;

    } else if(id === 'musica'){

        aside.innerHTML = `
            <div class="card">
            <center>LO ULTIMO</center>
            </div>

            <div class="card">
            <h5>Gorillaz, The Strokes y Twenty One Pilots encabezan el Corona Capital 2026🦍</h5>
            <p>La edición de este año marca el esperado debut de Gorillaz en el famoso festival como parte de su gira 
            internacional Mountain Tour. La banda neoyorquina The Strokes, volverá a la capital mexicanadespués de cuatro años.</p>
              <p>En sus 16 años de vida, el Corona Capital se ha consolidado como el festival de música internacional más
               importante de México, y uno de los pocos de Latinoamérica con importantes bandas anglo.</p>
               <br>
               <img src="https://www.billboard.com/wp-content/uploads/2026/03/P115QT37-e1773330941511.jpg" class="img-aside">
               </div>
        `;

    } else if(id === 'moda'){

        aside.innerHTML = `
            <div class="card">
            <center>TENDENCIAS</center>
            </div>

            <div class="card">
            <h5> De temporada🌅 </h5>
            <p>La tendencia actual para esta temporada de primavera-verano destaca por la comodidad, la fluidez y el color.
             Las prendas estrella buscan movimiento y frescura, lideradas por las faldas pareo urbana y los vestidos midi. </p>
             </div>

             <div class="card">
             <h5> Paletas de color🎨 </h5>
             <p>-Tonos neutros y pastel: El amarillo mantequilla, el blanco roto y el millennial mint (verde menta) son protagonistas
              para lograr looks suaves y luminosos.</p>
             <p>-Colores vibrantes: La técnica del color blocking (mezclar opuestos como morado con amarillo o naranja con azul) está arrasando.</p>
             </div>
        `;

    } else if(id === 'comida'){

        aside.innerHTML = `
            <div class="card">
            <center>PREFERENCIAS</center>
            </div>

            <div class="card">
            <h5> La pizza🍕 </h5>
            <p>A nivel global, la pizza es considerada la comida más popular y consumida del mundo.</p>
             </div>

             <div class="card">
             <p>La pizza se ha coronado como el alimento número uno debido a su accesibilidad, bajo costo de preparación y su capacidad
              para adaptarse a los ingredientes locales de casi cualquier país.</p>
              <br>
              <h5> Otros alimentos populares son: </h5>
              <p>Sushi (Japón)🍣: Ha ganado popularidad mundial sostenida en las últimas dos décadas.
              <br>
              Tacos (México)🌮: Reconocidos internacionalmente y presentes en listados de las mejores cocinas del mundo.
              <br>
              Kebab (Turquía)🥙: Uno de los reyes de la comida rápida en Europa y Medio Oriente.
              <br>
              Arroz (Global)🍚: Aunque más que un platillo es un insumo básico, preparaciones como el arroz frito o el arroz con pollo 
              son de las comidas más consumidas a diario en Asia y América Latina.</p>
              </div>
        `;

    } else if(id === 'tecnologia'){

        aside.innerHTML = `
            <div class="card">
            <center>INTELIGENCIA ARTIFICIAL</center>
            </div>

            <div class="card">
            <h5>Batallas legales</h5>
            <p>-Batalla legal en la Inteligencia Artificial: Sam Altman (OpenAI) y Elon Musk se enfrentarán en tribunales
             de California por disputas de control corporativo y la dirección ética de la IA.</p>
             <br>
             <p>-Nvidia y la demanda de semiconductores: El gigante tecnológico TSMC está volcando gran parte de su capacidad de
              producción en los chips y la infraestructura de IA de Nvidia.
              <br>
              <img src="https://www.infobae.com/resizer/v2/GUYTNGNOLJHJPMOXP7HEFIWNPI.png?auth=3eab7c27703db077dd590a8455d0e2cf31ee3ae9469a81fa6c464e2738da0f57&smart=true&width=350&height=197&quality=85" class="img-aside">
            </div>
              `;
    }
}

window.onload = function() {
    mostrarSeccion('principal');
};

function toggleMenu(){
    const menu = document.getElementById("menu");
    const overlay = document.getElementById("overlay");
    menu.classList.toggle("mostrar");
    overlay.classList.toggle("activo");
}


function cerrarMenu(){
    document
        .getElementById("menu")
        .classList.remove("mostrar");
    document
        .getElementById("overlay")
        .classList.remove("activo");
}