require('dotenv').config(); // Cargar variables de entorno
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const { OpenAI } = require('openai');

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

// Configurar OpenAI
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

// --- ENDPOINTS ---
app.get('/api/generate-round', async (req, res) => {
    try {
        if (!process.env.OPENAI_API_KEY) {
            return res.status(503).json({ error: "No API Key configured" });
        }

        const completion = await openai.chat.completions.create({
            messages: [{
                role: "system",
                content: "Eres un asistente para un juego tipo 'Impostor'. Genera un objeto JSON con: 'category' (una categoría general), 'word' (una palabra específica de esa categoría), y 'impostorHint' (una pista sutil sobre la palabra o categoría que ayude al impostor a no ser descubierto, pero sin decir la palabra). Respuesta SOLO JSON."
            },
            {
                role: "user",
                content: "Genera una nueva ronda."
            }],
            model: "gpt-3.5-turbo",
            response_format: { type: "json_object" }
        });

        const data = JSON.parse(completion.choices[0].message.content);
        res.json(data);
    } catch (error) {
        console.error("Error OpenAI:", error);
        res.status(500).json({ error: "Error generando ronda" });
    }
});

// --- MEMORIA DEL SERVIDOR ---
// Aquí guardaremos las partidas activas
const rooms = {};

io.on('connection', (socket) => {
    console.log('Jugador conectado:', socket.id);

    // 1. CREAR UNA SALA
    socket.on('createRoom', (playerName) => {
        // Generamos un código de 4 letras (ej: A4X9)
        const roomCode = Math.random().toString(36).substring(2, 6).toUpperCase();

        // Guardamos la sala en memoria
        rooms[roomCode] = {
            players: [{ id: socket.id, name: playerName, isHost: true }], // El creador es el Host
            gameStarted: false,
            word: '',
            impostorId: null
        };

        socket.join(roomCode); // Metemos al socket en ese "cuarto" virtual

        // Le avisamos al cliente que se creó la sala
        socket.emit('roomCreated', roomCode);
        // Actualizamos la lista de jugadores
        io.to(roomCode).emit('updatePlayers', rooms[roomCode].players);
    });

    // 2. UNIRSE A UNA SALA
    socket.on('joinRoom', ({ roomCode, playerName }) => {
        const room = rooms[roomCode];

        // Verificamos si la sala existe y no ha empezado
        if (room && !room.gameStarted) {
            room.players.push({ id: socket.id, name: playerName, isHost: false });
            socket.join(roomCode); // Unirse al canal

            // Enviamos éxito y actualizamos la lista para TODOS en la sala
            socket.emit('roomJoined', roomCode);
            io.to(roomCode).emit('updatePlayers', room.players);
        } else {
            socket.emit('error', 'Sala no encontrada o partida ya iniciada');
        }
    });

    // 3. INICIAR EL JUEGO (Solo el host lo manda)
    socket.on('startGame', (roomCode) => {
        const room = rooms[roomCode];
        if (!room) return;

        // Elegimos palabra e impostor al azar
        const randomWord = WORDS[Math.floor(Math.random() * WORDS.length)];
        const impostorIndex = Math.floor(Math.random() * room.players.length);
        const impostorId = room.players[impostorIndex].id;

        room.word = randomWord;
        room.impostorId = impostorId;
        room.gameStarted = true;

        // IMPORTANTE: Le enviamos a CADA UNO información diferente
        room.players.forEach(player => {
            const isImpostor = player.id === impostorId;
            // Si es impostor no le damos la palabra, si es participante sí
            const dataToSend = {
                isImpostor: isImpostor,
                word: isImpostor ? null : randomWord
            };
            // Enviamos el mensaje privado a ese socket específico
            io.to(player.id).emit('gameStarted', dataToSend);
        });
    });

    socket.on('disconnect', () => {
        console.log("Jugador desconectado", socket.id);
        // (Aquí podríamos agregar lógica para borrar la sala si se va el host, pero por ahora simple)
    });
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`🚀 Servidor listo para partidas Online en puerto ${PORT}`);
});