```bicep
/*
  Module: Azure IoT Hub
  Version: 1.0
  Description: Deploys an Azure IoT Hub.
  Author: AVM
*/

@description('Name of the IoT Hub.')
param iotHubName string

@description('Location of the IoT Hub.')
param location string

@description('SKU for the IoT Hub.')
@allowed([
  'F1'
  'B1'
  'B2'
  'B3'
  'S1'
  'S2'
  'S3'
])
param skuName string = 'F1'

resource iotHub 'Microsoft.Devices/IotHubs@2021-07-02' = {
  name: iotHubName
  location: location
  sku: {
    name: skuName
    capacity: 1
  }
  properties: {
    publicNetworkAccess: 'Enabled'
    minTlsVersion: '1.2'
  }
}

// Outputs
@description('The resource ID of the IoT Hub.')
output iotHubId string = iotHub.id

@description('The hostname of the IoT Hub.')
output iotHubHostName string = iotHub.properties.hostName
```
