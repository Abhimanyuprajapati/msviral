```bicep
/*
  Module: Azure Database for PostgreSQL
  Version: 1.0
  Description: Deploys an Azure Database for PostgreSQL Flexible Server.
  Author: AVM
*/

@description('Name of the PostgreSQL Flexible Server.')
param postgresqlServerName string

@description('Admin username for the PostgreSQL server.')
param postgresqlAdminUser string

@description('Admin password for the PostgreSQL server.')
@secure()
param postgresqlAdminPassword string

@description('Location.')
param location string

@description('Storage size in GB.')
param storageSizeGB int = 32

@description('Tier and compute size to use.')
@allowed([
  'Standard_D2s_v3'
  'Standard_D4s_v3'
])
param skuName string = 'Standard_D2s_v3'

// Resource definition
resource postgresqlServer 'Microsoft.DBforPostgreSQL/flexibleServers@2022-12-01-preview' = {
  name: postgresqlServerName
  location: location
  properties: {
    administratorLogin: postgresqlAdminUser
    administratorLoginPassword: postgresqlAdminPassword
    version: '14'
    storage: {
      storageSizeGB: storageSizeGB
    }
    highAvailability: {
      mode: 'Disabled'
    }
  }
  sku: {
    name: skuName
    tier: 'GeneralPurpose'
  }
}

// Outputs
@description('Resource ID of the PostgreSQL Flexible Server.')
output postgresqlServerId string = postgresqlServer.id

@description('Fully qualified domain name of the PostgreSQL server.')
output postgresqlServerFQDN string = postgresqlServer.properties.fullyQualifiedDomainName
```
