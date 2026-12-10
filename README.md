# Motion Harmonium 🎹

A web-based project that turns your smartphones into a **motion controller** and a **harmonium music player**. Tilt one phone in your hand, and another phone plays harmonium notes in real time.

## Overview

- **Motion Controller** — Uses the DeviceMotion API on a smartphone to capture physical movements (tilt left/right, forward/backward) and sends the signals to the server.
- **Harmonium Player** — Another smartphone acting as the music player receives these motion signals in real time via WebSockets (Socket.io) and plays the corresponding harmonium notes on a beautiful, dark-themed glowing UI.

## Technologies Used

- **Frontend:** HTML, CSS, JavaScript, DeviceMotion API
- **Backend:** Node.js, Express
- **Real-time Communication:** Socket.io

## Project Structure

```
song/motion-harmonium/motion-harmonium/
├── server.js          # Node.js + Express + Socket.io server
├── package.json
└── public/
    ├── index.html       # Landing page
    ├── controller.html  # Motion controller page (phone 1)
    ├── controller.js
    ├── player.html      # Harmonium player page (phone 2)
    ├── player.js
    ├── style.css
    └── audio/           # Harmonium note sounds
```

## How to Run the Server

1. Make sure [Node.js](https://nodejs.org/) is installed.
2. Clone this repository and go into the project folder:
   ```bash
   git clone https://github.com/prasad-prince/motion-harmonium.git
   cd motion-harmonium/song/motion-harmonium/motion-harmonium
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```
4. Start the server:
   ```bash
   node server.js
   ```

## How to Connect Your Devices

For the smartphones to communicate with the server, they must be on the **same Wi-Fi network** as the computer running the server. Find your computer's local IP address:

- **Windows:** Open Command Prompt, type `ipconfig`, and look for the **IPv4 Address** under your Wi-Fi adapter (e.g. `192.168.1.25`).
- **Mac:** Open **System Preferences → Network** and read the IP address shown for your active connection.

Then open these URLs in the phone browsers:

- **Harmonium Player (phone 2):** `http://<YOUR_IP_ADDRESS>:3000/player.html`
- **Motion Controller (phone 1):** `http://<YOUR_IP_ADDRESS>:3000/controller.html`

> Replace `<YOUR_IP_ADDRESS>` with your computer's IP, e.g. `http://192.168.1.25:3000/player.html`. If `server.js` uses a different port, change `3000` accordingly.

Now tilt the controller phone — the player phone will play harmonium notes in response. 🎶

## Author

**Prince Kumar Prasad** — B.Sc. Computer Science student, web developer.
GitHub: [@prasad-prince](https://github.com/prasad-prince)
