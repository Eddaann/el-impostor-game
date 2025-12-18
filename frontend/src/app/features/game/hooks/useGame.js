import { useState } from 'react';

const CATEGORIES = [
    // --- COMIDA Y BEBIDA ---
    { name: "Comida Rápida", words: ["Pizza", "Hamburguesa", "Hot Dog", "Nuggets", "Papas Fritas", "Tacos", "Kebab", "Sushi", "Burrito", "Alitas"] },
    { name: "Frutas", words: ["Manzana", "Plátano", "Sandía", "Uva", "Fresa", "Piña", "Mango", "Kiwi", "Naranja", "Limón"] },
    { name: "Verduras", words: ["Zanahoria", "Brócoli", "Cebolla", "Papa", "Lechuga", "Tomate", "Espinaca", "Pepino", "Ajo", "Calabaza"] },
    { name: "Postres", words: ["Helado", "Pastel", "Donas", "Churros", "Gelatina", "Brownie", "Galletas", "Flan", "Crepas", "Cheesecake"] },
    { name: "Bebidas", words: ["Coca-Cola", "Café", "Cerveza", "Agua", "Jugo de Naranja", "Tequila", "Leche", "Vino", "Chocolate Caliente", "Té"] },
    { name: "Desayuno", words: ["Huevo", "Cereal", "Hot Cakes", "Tocino", "Pan Tostado", "Avena", "Yogur", "Fruta", "Chilaquiles", "Waffles"] },
    { name: "Dulces", words: ["Chicle", "Paleta", "Chocolate", "Gomitas", "Mazapán", "Caramelo", "Bombones", "Tamarindo", "Oblea", "Kinder Sorpresa"] },

    // --- LUGARES ---
    { name: "Lugares de Ciudad", words: ["Cine", "Parque", "Escuela", "Hospital", "Banco", "Supermercado", "Gimnasio", "Biblioteca", "Restaurante", "Farmacia"] },
    { name: "Países de América", words: ["México", "Estados Unidos", "Brasil", "Argentina", "Canadá", "Colombia", "Perú", "Chile", "Cuba", "Venezuela"] },
    { name: "Países de Europa", words: ["España", "Francia", "Italia", "Alemania", "Reino Unido", "Rusia", "Portugal", "Grecia", "Holanda", "Suiza"] },
    { name: "Lugares de Casa", words: ["Cocina", "Baño", "Recámara", "Sala", "Jardín", "Cochera", "Sótano", "Techo", "Comedor", "Patio"] },
    { name: "Naturaleza", words: ["Playa", "Montaña", "Bosque", "Desierto", "Selva", "Río", "Cascada", "Volcán", "Cueva", "Iceberg"] },
    { name: "El Espacio", words: ["Luna", "Sol", "Marte", "Estrella", "Agujero Negro", "Cohete", "Satélite", "OVNI", "Asteroide", "Galaxia"] },
    { name: "Lugares de Terror", words: ["Cementerio", "Casa Embrujada", "Callejón Oscuro", "Manicomio", "Sótano", "Bosque de noche", "Cárcel", "Funeraria", "Edificio Abandonado", "Alcantarilla"] },

    // --- OBJETOS ---
    { name: "Electrodomésticos", words: ["Refrigerador", "Microondas", "Licuadora", "Lavadora", "Televisión", "Plancha", "Ventilador", "Estufa", "Aspiradora", "Cafetera"] },
    { name: "Muebles", words: ["Sillón", "Cama", "Mesa", "Silla", "Espejo", "Ropero", "Escritorio", "Lámpara", "Alfombra", "Estantería"] },
    { name: "Ropa", words: ["Pantalón", "Camisa", "Zapatos", "Calcetines", "Chamarra", "Vestido", "Gorra", "Bufanda", "Traje de Baño", "Pijama"] },
    { name: "Útiles Escolares", words: ["Lápiz", "Cuaderno", "Borrador", "Mochila", "Tijeras", "Regla", "Pegamento", "Pluma", "Calculadora", "Pizarrón"] },
    { name: "Herramientas", words: ["Martillo", "Desarmador", "Taladro", "Clavo", "Sierra", "Llave Inglesa", "Cinta Métrica", "Pala", "Escalera", "Tornillo"] },
    { name: "Tecnología", words: ["iPhone", "Laptop", "Audífonos", "Cargador", "Tablet", "Reloj Inteligente", "Cámara", "Mouse", "Teclado", "USB"] },
    { name: "Baño", words: ["Papel de Baño", "Cepillo de Dientes", "Jabón", "Shampoo", "Toalla", "Inodoro", "Regadera", "Espejo", "Pasta Dental", "Rastrillo"] },
    { name: "Cocina", words: ["Sartén", "Cuchillo", "Tenedor", "Plato", "Vaso", "Olla", "Cuchara", "Servilleta", "Tabla de picar", "Taza"] },

    // --- ANIMALES ---
    { name: "Mascotas", words: ["Perro", "Gato", "Hámster", "Perico", "Pez", "Conejo", "Tortuga", "Cuyo", "Iguana", "Canario"] },
    { name: "Animales de Granja", words: ["Vaca", "Cerdo", "Gallina", "Caballo", "Oveja", "Pato", "Burro", "Cabra", "Gallo", "Toro"] },
    { name: "Animales Salvajes", words: ["León", "Elefante", "Tigre", "Jirafa", "Mono", "Oso", "Zebra", "Hipopótamo", "Rinoceronte", "Gorila"] },
    { name: "Animales Marinos", words: ["Tiburón", "Ballena", "Delfín", "Pulpo", "Cangrejo", "Estrella de Mar", "Medusa", "Camarón", "Tortuga Marina", "Caballito de Mar"] },
    { name: "Insectos", words: ["Araña", "Cucaracha", "Mosca", "Mosquito", "Abeja", "Hormiga", "Mariposa", "Gusano", "Escarabajo", "Alacrán"] },
    { name: "Dinosaurios", words: ["T-Rex", "Triceratops", "Velociraptor", "Pterodáctilo", "Diplodocus", "Huevo de Dino", "Meteorito", "Fósil", "Godzilla", "Jurassic Park"] },

    // --- CULTURA POP ---
    { name: "Superhéroes", words: ["Spider-Man", "Batman", "Superman", "Iron Man", "Hulk", "Thor", "Wonder Woman", "Capitán América", "Flash", "Deadpool"] },
    { name: "Villanos", words: ["Joker", "Thanos", "Darth Vader", "Voldemort", "Venom", "Duende Verde", "Bowser", "Cruella de Vil", "Freddy Krueger", "Drácula"] },
    { name: "Videojuegos", words: ["Minecraft", "Fortnite", "Mario Bros", "FIFA", "GTA", "Call of Duty", "Pokemon", "Among Us", "Zelda", "Roblox"] },
    { name: "Películas Disney", words: ["Rey León", "Frozen", "Toy Story", "Nemo", "Aladdín", "La Sirenita", "Shrek", "Cars", "Coco", "Encanto"] },
    { name: "Apps", words: ["TikTok", "Instagram", "WhatsApp", "YouTube", "Facebook", "Twitter", "Spotify", "Netflix", "Uber", "Tinder"] },
    { name: "Marcas", words: ["Nike", "Adidas", "Apple", "Samsung", "Coca-Cola", "McDonald's", "Gucci", "Tesla", "Amazon", "Disney"] },
    { name: "Personajes", words: ["Bob Esponja", "Harry Potter", "Mickey Mouse", "Barbie", "Goku", "Naruto", "Homero Simpson", "Pikachu", "Minion", "Peppa Pig"] },
    { name: "Música", words: ["Guitarra", "Piano", "Batería", "Micrófono", "Audífonos", "Concierto", "Violín", "Trompeta", "DJ", "Banda de Rock"] },
    { name: "Deportes", words: ["Fútbol", "Basquetbol", "Béisbol", "Tenis", "Natación", "Boxeo", "Golf", "Voleibol", "Fútbol Americano", "Karate"] },

    // --- OCUPACIONES Y GENTE ---
    { name: "Profesiones", words: ["Doctor", "Policía", "Bombero", "Maestro", "Astronauta", "Chef", "Abogado", "Mecánico", "Presidente", "Soldado"] },
    { name: "Familia", words: ["Mamá", "Papá", "Abuela", "Bebé", "Hermano", "Tío", "Primo", "Suegra", "Mascota", "Gemelos"] },
    { name: "Cosas de Fiesta", words: ["Pastel", "Piñata", "Regalo", "Globos", "Música", "Baile", "Cerveza", "Botana", "Invitación", "Borracho"] },
    { name: "Transporte", words: ["Coche", "Avión", "Bici", "Moto", "Autobús", "Barco", "Metro", "Taxi", "Helicóptero", "Uber"] },
    { name: "Cuerpo Humano", words: ["Ojos", "Boca", "Manos", "Pies", "Corazón", "Cerebro", "Pelo", "Dientes", "Nariz", "Orejas"] },

    // --- RANDOM / ABSTRACTO ---
    { name: "Colores", words: ["Rojo", "Azul", "Verde", "Amarillo", "Negro", "Blanco", "Rosa", "Morado", "Naranja", "Gris"] },
    { name: "Clima", words: ["Lluvia", "Sol", "Nieve", "Viento", "Tormenta", "Arcoíris", "Calor", "Frío", "Nubes", "Huracán"] },
    { name: "Sentimientos", words: ["Amor", "Miedo", "Felicidad", "Enojo", "Tristeza", "Hambre", "Sueño", "Vergüenza", "Dolor", "Risa"] },
    { name: "Holidays", words: ["Navidad", "Halloween", "Día de Muertos", "Cumpleaños", "Año Nuevo", "Día de la Madre", "San Valentín", "Semana Santa", "Domingo", "Vacaciones"] },
    { name: "Cosas de Rico", words: ["Yate", "Mansión", "Rolex", "Ferrari", "Mayordomo", "Viaje a Dubai", "Helicóptero", "Caviar", "Golf", "Chofer"] },
    { name: "Cosas de Pobre", words: ["Sopa Maruchan", "Transporte Público", "Deudas", "Tandas", "Ropa heredada", "Agua de la llave", "Ventilador", "Metro", "Vales de despensa", "Italika"] }, // Humor mexicano
];

export const useGame = () => {
    const [stage, setStage] = useState('setup'); // setup, pass, reveal, playing
    const [players, setPlayers] = useState([]);
    const [gameData, setGameData] = useState({
        word: '',
        category: '',
        impostorIndex: null
    });
    const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);

    const addPlayer = (name) => {
        if (name.trim()) {
            setPlayers([...players, name.trim()]);
            return true;
        }
        return false;
    };

    const removePlayer = (index) => {
        setPlayers(players.filter((_, i) => i !== index));
    }

    const [isLoading, setIsLoading] = useState(false);

    const startGame = async () => {
        if (players.length < 3) return { success: false, error: "Mínimo 3 jugadores" };

        setIsLoading(true);
        try {
            // Intenta obtener ronda de OpenAI
            const response = await fetch('http://localhost:3000/api/generate-round'); // Hardcoded for demo

            let roundData;

            if (response.ok) {
                roundData = await response.json();
            } else {
                console.warn("Fallo API, usando diccionario local");
                // Fallback local
                const randomCat = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];
                const randomWord = randomCat.words[Math.floor(Math.random() * randomCat.words.length)];
                roundData = {
                    category: randomCat.name,
                    word: randomWord,
                    impostorHint: `Es algo relacionado con ${randomCat.name}`
                };
            }

            const randomImpostor = Math.floor(Math.random() * players.length);

            setGameData({
                word: roundData.word,
                category: roundData.category,
                impostorHint: roundData.impostorHint || `Es algo de ${roundData.category}`,
                impostorIndex: randomImpostor,
                isAI: true
            });

            setCurrentPlayerIndex(0);
            setStage('pass');
            setIsLoading(false);
            return { success: true };

        } catch (error) {
            console.error("Error al iniciar juego:", error);
            // Fallback en caso de error de red
            const randomCat = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];
            const randomWord = randomCat.words[Math.floor(Math.random() * randomCat.words.length)];

            setGameData({
                word: randomWord,
                category: randomCat.name,
                impostorHint: `Es algo relacionado con ${randomCat.name}`,
                impostorIndex: Math.floor(Math.random() * players.length),
                isAI: false
            });

            setCurrentPlayerIndex(0);
            setStage('pass');
            setIsLoading(false);
            return { success: true };
        }
    };

    const nextTurn = () => {
        if (currentPlayerIndex < players.length - 1) {
            setCurrentPlayerIndex(prev => prev + 1);
            setStage('pass');
        } else {
            setStage('playing');
        }
    };

    const restartGame = () => {
        setStage('setup');
        // setPlayers([]); // Mantener jugadores
        setGameData({ word: '', category: '', impostorIndex: null, impostorHint: '' });
    };

    const clearPlayers = () => {
        setPlayers([]);
    };

    return {
        stage,
        setStage,
        players,
        addPlayer,
        removePlayer,
        gameData,
        currentPlayerIndex,
        startGame,
        nextTurn,
        restartGame,
        clearPlayers,
        isLoading
    };
};
