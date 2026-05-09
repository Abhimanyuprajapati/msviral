```bicep
/*
  Module: Azure Cognitive Search
  Version: 1.0
  Description: Deploys an Azure Cognitive Search resource.
  Author: AVM
*/

@description('Name of the Azure Cognitive Search service.')
param searchServiceName string

@description('Location for the Azure Cognitive Search service.')
param location string

@description('The SKU name for the Azure Cognitive Search service.')
@allowed([
  'basic'
  'standard'
  'standard2'
  'standard3'
])
param skuName string = 'basic'

// Resource definition
resource searchService 'Microsoft.Search/searchServices@2021-04-01' = {
  name: searchServiceName
  location: location
  sku: {
    name: skuName
  }
  properties: {
    // Additional configuration properties can be specified here
  }
}

// Outputs
@description('The resource ID of the Azure Cognitive Search service.')
output searchServiceId string = searchService.id

@description('The name of the Azure Cognitive Search service.')
output searchServiceNameOut string = searchService.name
```
