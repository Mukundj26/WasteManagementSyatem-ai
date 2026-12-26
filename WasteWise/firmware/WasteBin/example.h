#pragma once
constexpr int BIN_ID=101;
const char *SSID="your-network",*PASS="your-password";
const char *TOKEN="provisioned-device-token";
const char *ENDPOINT="https://your-domain.example/api/v1/sensor";
const char *ROOT_CA=R"PEM(-----BEGIN CERTIFICATE-----
REPLACE WITH THE ISSUING ROOT CA PEM
-----END CERTIFICATE-----
)PEM";
