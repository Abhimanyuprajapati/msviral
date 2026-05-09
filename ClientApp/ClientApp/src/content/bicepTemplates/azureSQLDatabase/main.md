```bicep
/*
  Module: Azure SQL Database
  Version: 1.0
  Description: Deploys an Azure SQL Server and a single database.
  Author: AVM
*/

@description('Name of the SQL Server.')
param sqlServerName string

@description('Admin username for the SQL Server.')
param sqlAdminUser string

@description('Admin password for the SQL Server. Use a secure parameter in production.')
@secure()
param sqlAdminPassword string

@description('Name of the SQL Database.')
param sqlDatabaseName string

@description('Location for the SQL Server and Database.')
param location string

@description('Edition of the database.')
@allowed([
  'Basic'
  'Standard'
  'Premium'
])
param dbEdition string = 'Basic'

@description('Database compute size (DTUs or vCore).')
param dbSize string = 'S0'

// SQL Server
resource sqlServer 'Microsoft.Sql/servers@2022-02-01-preview' = {
  name: sqlServerName
  location: location
  properties: {
    administratorLogin: sqlAdminUser
    administratorLoginPassword: sqlAdminPassword
  }
}

// SQL Database
resource sqlDatabase 'Microsoft.Sql/servers/databases@2022-02-01-preview' = {
  name: sqlDatabaseName
  parent: sqlServer
  properties: {
    edition: dbEdition
    requestedServiceObjectiveName: dbSize
  }
}

// Outputs
@description('SQL Server resource ID.')
output sqlServerId string = sqlServer.id

@description('SQL Database resource ID.')
output sqlDatabaseId string = sqlDatabase.id

@description('Fully qualified domain name for the SQL Server.')
output sqlServerFullyQualifiedDomainName string = sqlServer.properties.fullyQualifiedDomainName
```
