# Motion Harmonium

A web-based project that turns your smartphones into a motion controller and a music player. 

## Overview
- **Motion Controller**: Uses the DeviceMotion API on a smartphone to capture physical movements (tilt left/right, forward/backward) and sends signals.
- **Harmonium Player**: Another smartphone acting as the music player receives these motion signals in real-time via WebSockets (Socket.io) and plays corresponding harmonium notes on a beautiful, dark-themed glowing UI.

## Technologies Used
- Frontend: HTML, CSS, JavaScript, DeviceMotion API
- Backend: Node.js, Express
- Communication: Socket.io

## How to Run the Server
1. Ensure you have [Node.js](https://nodejs.org/) installed.
2. Clone the repository or navigate to the project folder.
3. Install the required dependencies:
   ```bash
   npm install
   ```
4. Start the application:
   ```bash
   node server.js
   ```

## How to Connect Your Devices
For the smartphones to communicate with the server, they must be connected to the **same Wi-Fi network** as the computer running the server. You will need to find your computer's local IP address.

### Finding Your IP Address (Windows)
1. Open the **Command Prompt** (Search for `cmd` in the Windows Start menu).
2. Type the following command and press **Enter**:
   ```bash
   ipconfig
   ```
3. Look through the results for a section named **Wireless LAN adapter Wi-Fi** (or **Ethernet adapter** if connected via a cable).
4. Find the line that says **IPv4 Address**. It will look something like `192.168.1.25` or `10.0.0.x`. This is your IP address.

### Finding Your IP Address (Mac)
1. Open **System Preferences** > **Network**.
2. Select your active connection (Wi-Fi or Ethernet) from the left panel.
3. Your IP address will be displayed on the right under the Status (e.g., "Wi-Fi is connected to YourNetwork and has the IP address 192.168.1.25").

### Accessing the Application
Once you have your local IP address and the server is running, open the web browser on your smartphones and enter the following URLs:

- **For the Harmonium Player:**
  `http://<YOUR_IP_ADDRESS>:3000/player.html`
  *(Example: `http://192.168.1.25:3000/player.html`)*

- **For the Motion Controller:**
  `http://<YOUR_IP_ADDRESS>:3000/controller.html`
  *(Example: `http://192.168.1.25:3000/controller.html`)*

*(Note: Replace `3000` with the correct port number if your `server.js` file is configured to use a different port.)*
