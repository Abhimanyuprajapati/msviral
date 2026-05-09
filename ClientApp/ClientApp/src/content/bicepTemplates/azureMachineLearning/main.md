```bicep
/*
  Module: Azure Machine Learning
  Version: 1.0
  Description: Deploys an Azure Machine Learning workspace.
  Author: AVM
*/

@description('Name of the Azure Machine Learning workspace.')
param amlWorkspaceName string

@description('Location for the AzureMachine Learning workspace.')
param location string

@description('SKU for the Azure Machine Learning workspace.')
param skuName string = 'Basic'

// Resource definition
resource amlWorkspace 'Microsoft.MachineLearningServices/workspaces@2023-04-01' = {
  name: amlWorkspaceName
  location: location
  sku: {
    name: skuName
  }
  identity: {
    type: 'SystemAssigned'
  }
  properties: {
    description: 'AML workspace deployed via Bicep'
    hbiWorkspace: false
    friendlyName: amlWorkspaceName
  }
}

// Outputs
@description('The resource ID of the AML workspace.')
output amlWorkspaceId string = amlWorkspace.id

@description('The name of the AML workspace.')
output amlWorkspaceNameOut string = amlWorkspace.name
```
