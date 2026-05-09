```bicep
/*
  Root main.bicep
  Version: 1.0
  Description: Imports all resource modules and deploys them.
  Author: AVM
*/

@description('The deployment location to use for all resources.')
param location string

// Provide unique names or adjust parameters as needed.
@description('Name of the Azure Cognitive Search service.')
param searchServiceName string = 'mySearchService'

@description('Name of the Azure OpenAI service.')
param openAIName string = 'myOpenAIService'

@description('Name of the AML workspace.')
param amlWorkspaceName string = 'myAmlWorkspace'

@description('Name of the Purview Account.')
param purviewAccountName string = 'myPurviewAccount'

@description('Name of the storage account.')
param storageAccountName string = 'mystorageacctgen2'

@description('Name of the SQL Server.')
param sqlServerName string = 'mySqlServer123'

@description('SQL Admin username.')
param sqlAdminUser string = 'sqladmin'

@description('SQL Admin password.')
@secure()
param sqlAdminPassword string

@description('Name of the SQL Database.')
param sqlDatabaseName string = 'mySampleDB'

@description('Name of the PostgreSQL Flexible Server.')
param postgresqlServerName string = 'myPostgresServer'

@description('PostgreSQL admin user.')
param postgresqlAdminUser string = 'pgadmin'

@description('PostgreSQL admin password.')
@secure()
param postgresqlAdminPassword string

@description('Event Hub namespace name.')
param eventhubNamespaceName string = 'myEventHubNs'

@description('Event Hub name.')
param eventhubName string = 'myEventHub'

@description('Name of the IoT Hub.')
param iotHubName string = 'myIotHub'

/*
  Modules deployment
*/

module azureSearch 'azureCognitiveSearch/main.bicep' = {
  name: 'deployAzureCognitiveSearch'
  params: {
    searchServiceName: searchServiceName
    location: location
  }
}

module openAI 'azureOpenAI/main.bicep' = {
  name: 'deployAzureOpenAI'
  params: {
    openAIName: openAIName
    location: location
  }
}

module aml 'azureMachineLearning/main.bicep' = {
  name: 'deployAmlWorkspace'
  params: {
    amlWorkspaceName: amlWorkspaceName
    location: location
  }
}

module purview 'azurePurview/main.bicep' = {
  name: 'deployPurviewAccount'
  params: {
    purviewAccountName: purviewAccountName
    location: location
  }
}

module storage 'azureStorage/main.bicep' = {
  name: 'deployStorageAccountGen2'
  params: {
    location: location
    storageAccountName: storageAccountName
  }
}

module sql 'azureSQLDatabase/main.bicep' = {
  name: 'deployAzureSqlDatabase'
  params: {
    sqlServerName: sqlServerName
    sqlAdminUser: sqlAdminUser
    sqlAdminPassword: sqlAdminPassword
    sqlDatabaseName: sqlDatabaseName
    location: location
  }
}

module postgres 'azurePostgreSQL/main.bicep' = {
  name: 'deployPostgresServer'
  params: {
    location: location
    postgresqlServerName: postgresqlServerName
    postgresqlAdminUser: postgresqlAdminUser
    postgresqlAdminPassword: postgresqlAdminPassword
  }
}

module eventHubs 'azureEventHub/main.bicep' = {
  name: 'deployEventHub'
  params: {
    eventhubNamespaceName: eventhubNamespaceName
    eventhubName: eventhubName
    location: location
  }
}

module iot 'azureIotHub/main.bicep' = {
  name: 'deployIotHub'
  params: {
    iotHubName: iotHubName
    location: location
  }
}

/*
  Root Outputs
*/
@description('Outputs relevant resource IDs from all modules.')
output azureCognitiveSearchId string = azureSearch.outputs.searchServiceId
output azureOpenAIId string = openAI.outputs.openAIId
output amlWorkspaceId string = aml.outputs.amlWorkspaceId
output purviewAccountId string = purview.outputs.purviewAccountId
output storageAccountId string = storage.outputs.storageAccountId
output sqlServerId string = sql.outputs.sqlServerId
output sqlDatabaseId string = sql.outputs.sqlDatabaseId
output postgresqlServerId string = postgres.outputs.postgresqlServerId
output eventhubNamespaceId string = eventHubs.outputs.eventhubNamespaceId
output eventHubId string = eventHubs.outputs.eventHubId
output iotHubId string = iot.outputs.iotHubId
```
