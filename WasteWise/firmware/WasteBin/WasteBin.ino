// Classic ESP32 DevKit. Ultrasonic echo must be 3.3 V logic.
#include <Arduino.h>
#include <WiFi.h>
#include <WiFiClientSecure.h>
#include <HTTPClient.h>
#include <time.h>
#if __has_include("secrets.h")
#include "secrets.h"
#else
#include "example.h"
#endif
const int trig=25, echoPin=26;
void setup(){
  Serial.begin(115200);
  pinMode(trig,OUTPUT);
  pinMode(echoPin,INPUT);
  digitalWrite(trig,LOW);
  WiFi.mode(WIFI_STA);
  WiFi.setAutoReconnect(true);
  WiFi.begin(SSID,PASS);
  configTime(0,0,"pool.ntp.org","time.google.com");
}
void loop(){
  delay(30000);
  if(WiFi.status()!=WL_CONNECTED){WiFi.reconnect();return;}
  if(time(nullptr)<1700000000){Serial.println("Waiting for clock");return;}
  float sum=0;int n=0;
  for(int i=0;i<5;i++){
    digitalWrite(trig,HIGH);delayMicroseconds(10);digitalWrite(trig,LOW);
    unsigned long us=pulseIn(echoPin,HIGH,30000);
    if(us>110 && us<29000){sum+=us*0.01715f;n++;}
    delay(80);
  }
  if(n<3){Serial.println("No reliable echo");return;}
  WiFiClientSecure client;client.setCACert(ROOT_CA);
  HTTPClient http;
  if(!http.begin(client,ENDPOINT))return;
  http.addHeader("X-WasteWise","1");
  http.addHeader("Content-Type","application/json");
  http.addHeader("Authorization",String("Bearer ")+TOKEN);
  String body=String("{\"bin\":")+BIN_ID+",\"cm\":"+String(sum/n,1)+"}";
  int status=http.POST(body);
  Serial.printf("Sensor %.1f cm, response %d\n",sum/n,status);
  http.end();
}
