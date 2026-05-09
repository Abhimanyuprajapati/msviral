/**
 * Bundled bicep template content as markdown.
 * Keys match display paths (e.g. "main.bicep", "azureCognitiveSearch/main.bicep").
 * Content is bundled at build time so it works in production without fetch.
 */

import mainMd from './main.md?raw';
import readmeMd from './README.md?raw';
import azureCognitiveSearchMd from './azureCognitiveSearch/main.md?raw';
import azureEventHubMd from './azureEventHub/main.md?raw';
import azureIotHubMd from './azureIotHub/main.md?raw';
import azureMachineLearningMd from './azureMachineLearning/main.md?raw';
import azureOpenAIMd from './azureOpenAI/main.md?raw';
import azurePostgreSQLMd from './azurePostgreSQL/main.md?raw';
import azurePurviewMd from './azurePurview/main.md?raw';
import azureSQLDatabaseMd from './azureSQLDatabase/main.md?raw';
import azureStorageMd from './azureStorage/main.md?raw';

export const bicepContentByKey = {
  'main.bicep': mainMd,
  'README.md': readmeMd,
  'azureCognitiveSearch/main.bicep': azureCognitiveSearchMd,
  'azureEventHub/main.bicep': azureEventHubMd,
  'azureIotHub/main.bicep': azureIotHubMd,
  'azureMachineLearning/main.bicep': azureMachineLearningMd,
  'azureOpenAI/main.bicep': azureOpenAIMd,
  'azurePostgreSQL/main.bicep': azurePostgreSQLMd,
  'azurePurview/main.bicep': azurePurviewMd,
  'azureSQLDatabase/main.bicep': azureSQLDatabaseMd,
  'azureStorage/main.bicep': azureStorageMd,
};

/**
 * Extract raw bicep from markdown that contains a single ```bicep ... ``` block (for download).
 */
export function getRawBicepFromMarkdown(markdown) {
  const match = /```bicep\n([\s\S]*?)```/.exec(markdown);
  return match ? match[1].trim() : markdown;
}
