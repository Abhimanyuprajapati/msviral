```bicep
/*
  Module: Microsoft Purview
  Version: 1.0
  Description: Deploys a Microsoft Purview Account.
  Author: AVM
*/

@description('Name of the Purview Account.')
param purviewAccountName string

@description('Location of the Purview Account.')
param location string

// Resource definition
resource purviewAccount 'Microsoft.Purview/accounts@2021-07-01' = {
  name: purviewAccountName
  location: location
  sku: {
    name: 'Standard'
  }
  properties: {}
}

// Outputs
@description('The resource ID of the Purview Account.')
output purviewAccountId string = purviewAccount.id

@description('The name of the Purview Account.')
output purviewAccountNameOut string = purviewAccount.name
```
