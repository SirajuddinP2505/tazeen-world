================================================================================
TAZEEN MOMIN — A WORLD OF HER OWN
Created by Sirajuddin
================================================================================

1. PROJECT STRUCTURE
--------------------
Tazeen-Website/
  index.html
  css/
    style.css
  js/
    script.js
  images/
    photo-01.jpg ... photo-15.jpg
  README.txt

2. HOW TO ADD HER PHOTOGRAPHS
-----------------------------
1. Create a folder named "images" inside "Tazeen-Website" (if not already created).
2. Place 15 photographs inside "Tazeen-Website/images/" named:
     photo-01.jpg, photo-02.jpg, ... up to photo-15.jpg
   (Lowercase .jpg extensions match the default configuration.)
3. If your photos are .png or .jpeg, or you want to add more than 15 photos:
   Open js/script.js and update the "src" paths inside SITE_CONFIG.photos.
4. Any slot without an image file yet will show a clean editorial placeholder
   with no broken layout.

3. HOW TO EDIT CAPTIONS, LETTER & MESSAGES
------------------------------------------
Open js/script.js and edit only the SITE_CONFIG object at the very top:
- Opening text:           SITE_CONFIG.opening
- Photo paths & captions: SITE_CONFIG.photos
- 14 message categories:  SITE_CONFIG.categories
- Personal letter:        SITE_CONFIG.letter
- Five surprises (A-E):   SITE_CONFIG.surprises
- Closing & signature:    SITE_CONFIG.closing

4. HOW TO RUN LOCALLY WITH VS CODE LIVE SERVER (WINDOWS 11)
-----------------------------------------------------------
1. Open Visual Studio Code.
2. Click File -> Open Folder... and select "Tazeen-Website".
3. Install the "Live Server" extension (by Ritwick Dey) if not installed.
4. Open index.html, then click "Go Live" in the bottom-right status bar
   (or right-click index.html -> "Open with Live Server").
5. Live Server will open the site in your browser, usually at:
   http://127.0.0.1:5500

5. HOW TO TEST ON YOUR ANDROID PHONE ON THE SAME WI-FI
------------------------------------------------------
1. Open Windows Command Prompt / PowerShell and run: ipconfig
2. Find your laptop's IPv4 Address (example: 192.168.1.24).
3. On your Android phone (connected to the same Wi-Fi), open Chrome and visit:
   http://192.168.1.24:5500
   (If Windows Firewall prompts, allow VS Code / private network access.)

6. HOW TO SHARE VIA A TEMPORARY HTTPS TUNNEL
--------------------------------------------
All file paths are relative, so the site works cleanly over HTTPS tunnels.

Option A — VS Code Built-in Port Forwarding (Easiest):
1. Start Live Server (port 5500).
2. In VS Code, open the "Ports" panel (View -> Open View -> Ports).
3. Click "Forward a Port", enter 5500, and sign in with GitHub/Microsoft if asked.
4. Right-click the forwarded port -> Port Visibility -> Public.
5. Copy the generated https://...devtunnels.ms link and share it with Tazeen.

Option B — Cloudflare Quick Tunnel (No account required):
1. Start Live Server on port 5500.
2. Run in PowerShell:
   cloudflared tunnel --url http://127.0.0.1:5500
3. Copy the temporary https://*.trycloudflare.com URL shown in the terminal.

Option C — ngrok:
1. Start Live Server on port 5500.
2. Run: ngrok http 5500
3. Share the https://*.ngrok-free.app URL shown in the terminal.

IMPORTANT REMINDER WHEN SHARING:
Because there is no permanent hosting or backend, your Windows 11 laptop must
stay turned on (prevent sleep mode), Live Server must remain running, and the
tunnel terminal/VS Code session must stay active while Tazeen views the website.
When she is finished, close the tunnel to immediately take the link offline.
================================================================================