import http from "http"
import path from "path"
import express from "express"
import { spawn } from "child_process"
import {Server as SocketIO} from "socket.io"

const app = express()

const server = http.createServer(app)

app.use(express.static(path.resolve("./public")))

const io = new SocketIO(server)


const options = [
    '-i',
    '-',
    '-c:v', 'libx264',
    '-preset', 'ultrafast',
    '-tune', 'zerolatency',
    '-r', `${25}`,
    '-g', `${25 * 2}`,
    '-keyint_min', 25,
    '-crf', '25',
    '-pix_fmt', 'yuv420p',
    '-sc_threshold', '0',
    '-profile:v', 'main',
    '-level', '3.1',
    '-c:a', 'aac',
    '-b:a', '128k',
    '-ar', 128000 / 4,
    '-f', 'flv',
    `rtmp://a.rtmp.youtube.com/live2/dcfx-m7v2-j248-3185-9207`,
];

const ffmpegProcess = spawn('ffmpeg', options);

ffmpegProcess.stderr.on('data', (data) => {
    console.log(`FFmpeg stdout: ${data}`);
});

ffmpegProcess.on('close', (code) => {
    console.log(`FFmpeg process closed with code ${code}`);
});

const PORT = 3000

io.on("connection", socket => {
    console.log("socket connected", socket.id)
    socket.on("binarystream", stream => {
        console.log('Binary stream Incomming...')
        ffmpegProcess.stdin.write(stream, (err) => {
            console.log('Err', err)
        })
    })
})

server.listen(PORT, ()=> {
    console.log(`Server is running on http://localhost:${PORT}`)
})



