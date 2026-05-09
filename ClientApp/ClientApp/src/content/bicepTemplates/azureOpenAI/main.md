```bicep
/*
  Module: Azure OpenAI
  Version: 1.0
  Description: Deploys an Azure OpenAI resource.
  Author: AVM
*/

@description('Name of the Azure OpenAI service.')
param openAIName string

@description('Location for the Azure OpenAI service.')
param location string

@description('The SKU name for the Azure OpenAI service.')
@allowed([
  'S0'
])
param skuName string = 'S0'

// Resource definition
resource openAI 'Microsoft.CognitiveServices/accounts@2022-12-01' = {
  name: openAIName
  location: location
  kind: 'OpenAI'
  sku: {
    name: skuName
  }
  properties: {
    // Additional configuration properties can be specified here
  }
}

// Outputs
@description('The resource ID of this Azure OpenAI resource.')
output openAIId string = openAI.id

@description('The name of this Azure OpenAI resource.')
output openAINameOut string = openAI.name
```
