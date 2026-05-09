# Azure Bicep Templates for Microsoft Fabric + Foundry IQ Architecture

This repository contains a set of Bicep modules to provision Azure resources mentioned in the reference architecture for Microsoft Fabric + Foundry IQ.

## Modules Included

1. **azureCognitiveSearch** – Deploys an Azure Cognitive Search service.
2. **azureOpenAI** – Deploys an Azure OpenAI service.
3. **azureMachineLearning** – Deploys an Azure Machine Learning workspace.
4. **azurePurview** – Deploys a Microsoft Purview account.
5. **azureStorage** – Deploys a Storage Account (Data Lake Gen2).
6. **azureSQLDatabase** – Deploys an Azure SQL Server and a single database.
7. **azurePostgreSQL** – Deploys an Azure Database for PostgreSQL Flexible Server.
8. **azureEventHub** – Deploys an Event Hubs namespace and a sample event hub.
9. **azureIotHub** – Deploys an Azure IoT Hub.

## Details for Each Module

1. **azureCognitiveSearch** – Creates a search service for indexing and querying data.
2. **azureOpenAI** – Provides generative AI functionality through Azure Cognitive Services.
3. **azureMachineLearning** – Powers machine learning workloads with a dedicated workspace.
4. **azurePurview** – Manages data governance and data catalog for enterprise compliance.
5. **azureStorage** – Creates a storage account with hierarchical namespace for Data Lake usage.
6. **azureSQLDatabase** – Sets up an Azure SQL Server and one SQL database.
7. **azurePostgreSQL** – Sets up an Azure Database for PostgreSQL Flexible Server.
8. **azureEventHub** – Enables event streaming and ingestion scenarios.
9. **azureIotHub** – Allows IoT devices to communicate with Azure.

## Parameters for Each Module

| Module                     | Parameter                 | Type      | Description                                                           | Default             |
|----------------------------|---------------------------|-----------|-----------------------------------------------------------------------|----------------------|
| azureCognitiveSearch      | searchServiceName         | string    | Name of the Azure Cognitive Search service.                           | —                    |
| azureCognitiveSearch      | location                  | string    | Location to deploy the search service.                                | —                    |
| azureCognitiveSearch      | skuName                   | string    | SKU name for the search service.                                      | basic               |
| azureOpenAI               | openAIName                | string    | Name of the Azure OpenAI service.                                     | —                    |
| azureOpenAI               | location                  | string    | Location to deploy the OpenAI service.                                | —                    |
| azureOpenAI               | skuName                   | string    | SKU name for the OpenAI service.                                      | S0                   |
| azureMachineLearning      | amlWorkspaceName          | string    | Name of the AML workspace.                                            | —                    |
| azureMachineLearning      | location                  | string    | Location of the AML workspace.                                        | —                    |
| azureMachineLearning      | skuName                   | string    | AML workspace SKU.                                                    | Basic               |
| azurePurview              | purviewAccountName        | string    | Name of the Purview account.                                          | —                    |
| azurePurview              | location                  | string    | Location for the Purview account.                                     | —                    |
| azureStorage              | storageAccountName        | string    | Name of the storage account.                                          | —                    |
| azureStorage              | location                  | string    | Location of the storage account.                                      | —                    |
| azureStorage              | skuName                   | string    | SKU for the storage account.                                          | Standard_LRS         |
| azureSQLDatabase          | sqlServerName             | string    | Name of the SQL Server.                                               | —                    |
| azureSQLDatabase          | sqlAdminUser              | string    | SQL Administrator username.                                           | —                    |
| azureSQLDatabase          | sqlAdminPassword          | secure    | SQL Administrator password.                                           | —                    |
| azureSQLDatabase          | sqlDatabaseName           | string    | Name of the SQL Database.                                             | —                    |
| azureSQLDatabase          | location                  | string    | Location for the SQL resources.                                       | —                    |
| azureSQLDatabase          | dbEdition                 | string    | Edition of the SQL Database.                                          | Basic               |
| azureSQLDatabase          | dbSize                    | string    | Service objective size (S0, S1, P2, etc.).                             | S0                   |
| azurePostgreSQL           | postgresqlServerName      | string    | Name of the PostgreSQL flexible server.                               | —                    |
| azurePostgreSQL           | postgresqlAdminUser       | string    | Admin username for the PostgreSQL server.                             | —                    |
| azurePostgreSQL           | postgresqlAdminPassword   | secure    | Admin password for the PostgreSQL server.                             | —                    |
| azurePostgreSQL           | location                  | string    | Location for the PostgreSQL server.                                   | —                    |
| azurePostgreSQL           | storageSizeGB             | int       | Storage size in GB.                                                   | 32                   |
| azurePostgreSQL           | skuName                   | string    | SKU name for the PostgreSQL server.                                   | Standard_D2s_v3     |
| azureEventHub             | eventhubNamespaceName     | string    | Name of the Event Hubs namespace.                                     | —                    |
| azureEventHub             | eventhubName              | string    | Name of the Event Hub.                                                | —                    |
| azureEventHub             | location                  | string    | Location for the Event Hubs namespace.                                | —                    |
| azureEventHub             | skuName                   | string    | SKU for the Event Hubs namespace.                                     | Standard             |
| azureIotHub               | iotHubName                | string    | Name of the IoT Hub.                                                  | —                    |
| azureIotHub               | location                  | string    | Location for the IoT Hub.                                             | —                    |
| azureIotHub               | skuName                   | string    | IoT Hub SKU.                                                          | F1                   |

## Outputs for Each Module

| Module                     | Output Name               | Type    | Description                                     |
|----------------------------|---------------------------|---------|-------------------------------------------------|
| azureCognitiveSearch      | searchServiceId           | string  | Azure Cognitive Search resource ID              |
| azureCognitiveSearch      | searchServiceNameOut      | string  | Azure Cognitive Search resource name            |
| azureOpenAI               | openAIId                  | string  | Azure OpenAI resource ID                        |
| azureOpenAI               | openAINameOut             | string  | Azure OpenAI resource name                      |
| azureMachineLearning      | amlWorkspaceId            | string  | AML workspace resource ID                       |
| azureMachineLearning      | amlWorkspaceNameOut       | string  | AML workspace resource name                     |
| azurePurview              | purviewAccountId          | string  | Purview account resource ID                     |
| azurePurview              | purviewAccountNameOut     | string  | Purview account resource name                   |
| azureStorage              | storageAccountId          | string  | Storage account resource ID                     |
| azureStorage              | blobEndpoint              | string  | Primary blob endpoint                           |
| azureSQLDatabase          | sqlServerId               | string  | SQL Server resource ID                          |
| azureSQLDatabase          | sqlDatabaseId             | string  | SQL Database resource ID                        |
| azureSQLDatabase          | sqlServerFullyQualifiedDomainName | string | SQL Server FQDN                     |
| azurePostgreSQL           | postgresqlServerId        | string  | PostgreSQL server resource ID                   |
| azurePostgreSQL           | postgresqlServerFQDN      | string  | PostgreSQL server hostname                      |
| azureEventHub             | eventhubNamespaceId       | string  | Event Hubs namespace resource ID                |
| azureEventHub             | eventHubId                | string  | Event hub resource ID                           |
| azureIotHub               | iotHubId                  | string  | IoT Hub resource ID                             |
| azureIotHub               | iotHubHostName            | string  | IoT Hub hostname                                |

## Deployment Instructions

Below are two examples of how to deploy the root Bicep file.

### Azure CLI

```bash
az group create \
  --name MyResourceGroup \
  --location eastus

az deployment group create \
  --resource-group MyResourceGroup \
  --template-file main.bicep \
  --parameters \
    location=eastus \
    sqlAdminPassword="PasswordGoesHere" \
    postgresqlAdminPassword="AnotherSecurePassword" \
    # ...other parameters if needed
```

### Azure PowerShell

```powershell
New-AzResourceGroup -Name "MyResourceGroup" -Location "eastus"

New-AzResourceGroupDeployment `
  -ResourceGroupName "MyResourceGroup" `
  -TemplateFile "main.bicep" `
  -location "eastus" `
  -sqlAdminPassword "PasswordGoesHere" `
  -postgresqlAdminPassword "AnotherSecurePassword" `
  # ...other parameters if needed
```

## Prerequisites

- An active Azure subscription and the latest Azure CLI or Azure PowerShell.
- Permissions to create the above resources.
- Registered resource providers for each service (e.g., Microsoft.Search, Microsoft.CognitiveServices, Microsoft.MachineLearningServices, Microsoft.Purview, Microsoft.Storage, Microsoft.Sql, Microsoft.DBforPostgreSQL, Microsoft.EventHub, Microsoft.Devices).
- Securely store secrets (like admin passwords) in a key vault or Azure DevOps pipeline variable groups for production environments.
