```bicep
/*
  Module: Azure Storage (Data Lake Gen2)
  Version: 1.0
  Description: Deploys a storage account with hierarchical namespace enabled.
  Author: AVM
*/

@description('Name of the storage account.')
param storageAccountName string

@description('Location of the storage account.')
param location string

@description('SKU of the storage account.')
@allowed([
  'Standard_LRS'
  'Standard_GRS'
  'Standard_RAGRS'
])
param skuName string = 'Standard_LRS'

// Resource definition
resource storageAccount 'Microsoft.Storage/storageAccounts@2021-09-01' = {
  name: storageAccountName
  location: location
  sku: {
    name: skuName
  }
  kind: 'StorageV2'
  properties: {
    isHnsEnabled: true
    // Additional configuration properties can be specified here
  }
}

// Outputs
@description('The resource ID of this storage account.')
output storageAccountId string = storageAccount.id

@description('Primary blob endpoint for this storage account.')
output blobEndpoint string = storageAccount.properties.primaryEndpoints.blob
```
