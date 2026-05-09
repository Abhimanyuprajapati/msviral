```bicep
/*
  Module: Azure Event Hub
  Version: 1.0
  Description: Deploys an Event Hubs namespace and a sample event hub.
  Author: AVM
*/

@description('Name of the Event Hubs namespace.')
param eventhubNamespaceName string

@description('Name of the event hub.')
param eventhubName string

@description('Location for the Event Hubs namespace.')
param location string

@description('The SKU for the Event Hubs namespace.')
@allowed([
  'Basic'
  'Standard'
])
param skuName string = 'Standard'

resource eventhubNamespace 'Microsoft.EventHub/namespaces@2022-10-01-preview' = {
  name: eventhubNamespaceName
  location: location
  sku: {
    name: skuName
    tier: skuName
    capacity: 1
  }
}

resource eventHub 'Microsoft.EventHub/namespaces/eventHubs@2022-10-01-preview' = {
  name: eventhubName
  parent: eventhubNamespace
  properties: {
    partitionCount: 2
    messageRetentionInDays: 1
  }
}

// Outputs
@description('Event Hubs namespace resource ID.')
output eventhubNamespaceId string = eventhubNamespace.id

@description('Event hub resource ID.')
output eventHubId string = eventHub.id
```
