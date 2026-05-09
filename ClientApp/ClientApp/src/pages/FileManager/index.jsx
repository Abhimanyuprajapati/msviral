import { useState, useEffect, useContext } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { TreeView, processTreeViewItems } from '@progress/kendo-react-treeview';
import { ChatBot } from '../../components/ChatBot';
import { DemosContext } from '../../context/demosContext';
import { useDispatch, useSelector } from 'react-redux';
import { setIsChatOpen } from '../../slices';
import ChatIcon from '../../assets/images/chat_bot.png';
import { bicepContentByKey, getRawBicepFromMarkdown } from '../../content/bicepTemplates';
import styles from './styles.module.scss';

const { QUESTIONS_FOR_DEMOS } = window.config;

const FileManager = ({ embedded = false }) => {
  const { messages, setMessages } = useContext(DemosContext);
  const dispatch = useDispatch();
  const { isChatOpen } = useSelector((state) => state.demo || {});
  
  const [fileTree, setFileTree] = useState([]);
  const [expandedIds, setExpandedIds] = useState(['0']); // '0' = root bicep_templates expanded by default
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileContent, setFileContent] = useState('');

  // Open chatbot once when landing on file manager page (do not re-open when user closes it)
  useEffect(() => {
    if (!embedded) {
      dispatch(setIsChatOpen(true));
    }
  }, [embedded, dispatch]);

  useEffect(() => {
    // File tree uses contentKey to load bundled markdown (no fetch; works in production)
    const tree = [
      {
        text: 'bicep_templates',
        expanded: true,
        items: [
          { text: 'main.bicep', icon: '📄', data: { type: 'file', contentKey: 'main.bicep' } },
          { text: 'README.md', icon: '📄', data: { type: 'file', contentKey: 'README.md' } },
          {
            text: 'azureCognitiveSearch',
            icon: '📁',
            expanded: false,
            items: [
              { text: 'main.bicep', icon: '📄', data: { type: 'file', contentKey: 'azureCognitiveSearch/main.bicep' } }
            ]
          },
          {
            text: 'azureEventHub',
            icon: '📁',
            expanded: false,
            items: [
              { text: 'main.bicep', icon: '📄', data: { type: 'file', contentKey: 'azureEventHub/main.bicep' } }
            ]
          },
          {
            text: 'azureIotHub',
            icon: '📁',
            expanded: false,
            items: [
              { text: 'main.bicep', icon: '📄', data: { type: 'file', contentKey: 'azureIotHub/main.bicep' } }
            ]
          },
          {
            text: 'azureMachineLearning',
            icon: '📁',
            expanded: false,
            items: [
              { text: 'main.bicep', icon: '📄', data: { type: 'file', contentKey: 'azureMachineLearning/main.bicep' } }
            ]
          },
          {
            text: 'azureOpenAI',
            icon: '📁',
            expanded: false,
            items: [
              { text: 'main.bicep', icon: '📄', data: { type: 'file', contentKey: 'azureOpenAI/main.bicep' } }
            ]
          },
          {
            text: 'azurePostgreSQL',
            icon: '📁',
            expanded: false,
            items: [
              { text: 'main.bicep', icon: '📄', data: { type: 'file', contentKey: 'azurePostgreSQL/main.bicep' } }
            ]
          },
          {
            text: 'azurePurview',
            icon: '📁',
            expanded: false,
            items: [
              { text: 'main.bicep', icon: '📄', data: { type: 'file', contentKey: 'azurePurview/main.bicep' } }
            ]
          },
          {
            text: 'azureSQLDatabase',
            icon: '📁',
            expanded: false,
            items: [
              { text: 'main.bicep', icon: '📄', data: { type: 'file', contentKey: 'azureSQLDatabase/main.bicep' } }
            ]
          },
          {
            text: 'azureStorage',
            icon: '📁',
            expanded: false,
            items: [
              { text: 'main.bicep', icon: '📄', data: { type: 'file', contentKey: 'azureStorage/main.bicep' } }
            ]
          }
        ]
      }
    ];
    setFileTree(tree);
  }, []);

  const toggleExpanded = (indexStr) => {
    if (indexStr == null || indexStr === undefined) return;
    setExpandedIds((prev) => {
      const idx = prev.indexOf(indexStr);
      if (idx === -1) return [...prev, indexStr];
      const next = prev.slice();
      next.splice(idx, 1);
      return next;
    });
  };

  const handleItemClick = (event, _item, itemId) => {
    const item = event?.item ?? _item;
    const indexStr = event?.itemHierarchicalIndex ?? itemId;
    const isFolder = item?.items && item.items.length > 0;
    if (isFolder) {
      toggleExpanded(indexStr);
      return;
    }
    if (item?.data?.type === 'file' && item?.data?.contentKey) {
      setSelectedFile(item);
      const markdown = bicepContentByKey[item.data.contentKey];
      setFileContent(markdown != null ? markdown : `Content not found: ${item.data.contentKey}`);
    }
  };

  const handleDownload = () => {
    if (!selectedFile || !fileContent) return;
    const contentKey = selectedFile.data?.contentKey || '';
    const isBicep = contentKey.endsWith('.bicep');
    const body = isBicep ? getRawBicepFromMarkdown(fileContent) : fileContent;
    const filename = selectedFile.text || (isBicep ? 'main.bicep' : 'README.md');
    const blob = new Blob([body], { type: isBicep ? 'text/plain' : 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExpandChange = (event, _item, itemId) => {
    const indexStr = event?.itemHierarchicalIndex ?? itemId;
    toggleExpanded(indexStr);
  };

  return (
    <>
      <div className={`${styles.fileManagerContainer} ${embedded ? styles.embedded : ''}`}>
        {!embedded && (
          <div className={styles.header}>
            <div className={styles.headerContent}>
              <div>
                <h2>Bicep Templates File Manager</h2>
                <p>Browse and preview Bicep template files</p>
              </div>
            </div>
          </div>
        )}
        
        <div className={styles.content}>
          <div className={styles.sidebar}>
            <div className={styles.treeContainer}>
              <TreeView
                data={processTreeViewItems(fileTree, { expand: expandedIds })}
                expandField="expanded"
                expandIcons={true}
                onExpandChange={handleExpandChange}
                onItemClick={handleItemClick}
                item={({ item }) => (
                  <div className={styles.treeItem}>
                    <span className={styles.itemIcon}>{item.icon || '📁'}</span>
                    <span className={styles.itemText}>{item.text}</span>
                  </div>
                )}
              />
            </div>
          </div>
          
          <div className={styles.preview}>
            {selectedFile ? (
              <div className={styles.previewContent}>
                <div className={styles.previewHeader}>
                  <h3>{selectedFile.text}</h3>
                  <button
                    type="button"
                    onClick={handleDownload}
                    className={styles.downloadButton}
                  >
                    Download
                  </button>
                </div>
                <div className={styles.markdownPreview}>
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {fileContent}
                  </ReactMarkdown>
                </div>
              </div>
            ) : (
              <div className={styles.emptyState}>
                <p>Select a file from the tree to preview</p>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Chatbot for file manager page - fixed position like other pages */}
      {!embedded && isChatOpen && (
        <div
          className={styles.chatbotWrapper}
          style={{
            position: 'fixed',
            right: '24px',
            bottom: '24px',
            top: '110px',
            width: '400px',
            zIndex: 99999,
          }}
        >
          <ChatBot
            messages={messages}
            setMessages={setMessages}
            selectedMenu={null}
            questions={QUESTIONS_FOR_DEMOS}
          />
        </div>
      )}
      
      {/* Chatbot icon button when chatbot is closed */}
      {!embedded && !isChatOpen && (
        <div
          title="DREAM Demo Copilot"
          className={styles.chatbotIcon}
          onClick={() => dispatch(setIsChatOpen(true))}
          style={{
            position: 'fixed',
            right: '24px',
            bottom: '24px',
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            backgroundColor: '#0078d4',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
            zIndex: 99999,
          }}
        >
          <img src={ChatIcon} alt="chat_bot_icon" style={{ width: '30px', height: '30px' }} />
        </div>
      )}
    </>
  );
};

export default FileManager;
