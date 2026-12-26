# One ESP32 bin over HTTPS

Use a classic ESP32 DevKit and an ultrasonic distance sensor with a 3.3 V compatible output. The sketch expects trigger GPIO25 and echo GPIO26 plus a common ground. Match power and signal levels to the sensor and board specifications. Never connect a 5 V echo pin directly to an ESP32 input. Use a suitable level shifter for a 5 V output.

1. Mount the sensor facing down. Measure the empty distance and the desired full line, in centimetres. Keep the full line beyond the sensor's minimum range. Example values below are 90 cm empty and 10 cm full. Choose bin 101 through 120.
2. On the server, run the following in the application environment. For Compose, prefix the command with campus_compose exec app as described in DEPLOYMENT.md.

       python configure.py bin 101 90 10

   A private token is printed once and data/B101.json is created. Never commit that file. To revoke a device move the corresponding JSON outside data. Provision again for a new token.
3. Copy firmware/WasteBin/example.h to secrets.h in the same folder. Fill in the private token, bin ID, Wi-Fi details, public HTTPS endpoint and trusted CA PEM. Do not use localhost as the device address. The board must be able to resolve DNS, synchronize its clock and reach the HTTPS server.
4. Open firmware/WasteBin/WasteBin.ino in Arduino IDE with ESP32 board support or run the following from firmware using PlatformIO.

       pio run
       pio run --target upload
       pio device monitor -b 115200

5. Every 30 seconds the sketch samples five echoes and sends the mean of at least three valid readings. Check the serial output for HTTP 200. A 403 indicates an unprovisioned bin or bad token, 422 suggests invalid calibration or distance. Hardware integration requires bench testing before installation.

The API accepts POST /api/v1/sensor with headers X-WasteWise set to 1, Authorization set to Bearer followed by the token and Content-Type application/json. Example body is {"bin":101,"cm":30}. The example produces 75% fill. Inspect Bin monitor, which polls every ten seconds and flags readings older than two minutes. Readings are distance-based estimates and can be distorted by tilted surfaces. ESP32 bins skip simulator increments. A manual update changes the source until a new sensor report arrives. The predictive model remains synthetic. There is no physical actuator control.
