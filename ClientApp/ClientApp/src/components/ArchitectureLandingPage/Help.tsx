import { Button } from "@progress/kendo-react-buttons";
import {
  Field,
  Form,
  FormElement,
  FormSubmitClickEvent,
} from "@progress/kendo-react-form";
import { TextArea } from '@progress/kendo-react-inputs';
import { Popup } from "@progress/kendo-react-popup";
import { FC, useRef, useState } from "react";
import { Upload, UploadFileInfo } from "@progress/kendo-react-upload";
import { useMsal } from "@azure/msal-react";
import { API } from "../../services";
import SVG from "react-inlinesvg";
import closeIcon from "../../assets/icons/close-chat-icon.svg";
import questionsIcon from "../../assets/icons/questions-icon.svg";

interface HelpProps {
  demoName: string;
}

const Help: FC<HelpProps> = ({ demoName }) => {
   const { accounts } = useMsal();
  //  console.log(demoName,"demoName");
   
  const [showHelpModal, setShowHelpModal] = useState(false);
  const ref = useRef(null);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const [showToast, setShowToast] = useState(false);

  // Helper: Upload a file to Azure Blob using SAS URL
  const uploadFileToSasUrl = async (file: File, sasUrl: string) => {
    await fetch(sasUrl, {
      method: "PUT",
      headers: {
        "x-ms-blob-type": "BlockBlob",
        "Content-Type": file.type,
      },
      body: file,
    });
    // Remove query params to get the blob URL
    return sasUrl.split("?")[0];
  };

  // Handler: When files are added (just store them, do not upload yet)
  const handleFileAdd = (event: any) => {
    const files: UploadFileInfo[] = event.newState;
    const newFiles: File[] = [];
    for (const fileInfo of files) {
      if (typeof fileInfo.getRawFile === 'function') {
        const file = fileInfo.getRawFile();
        if (file) newFiles.push(file);
      }
    }
    setSelectedFiles(newFiles);
  };

  const handleSubmit = async ({ values }: FormSubmitClickEvent) => {
    // Validate description
    if (!values.description || values.description.trim() === "") {
      return;
    }
    
    // Show loading state and close modal after 2 seconds
    setUploading(true);
    setTimeout(() => {
      setShowHelpModal(false);
      setUploading(false);
      setSelectedFiles([]); // Reset selected files
      // Show toast message
      setShowToast(true);
      setTimeout(() => {
        setShowToast(false);
      }, 4000); // Hide toast after 4 seconds
    }, 1000);

    // Make async calls in background without waiting
    const name = accounts[0]?.name || "";
    const email = accounts[0]?.username || "";
    
    // Helper function to submit feedback using the feedback API
    const submitFeedback = async (fileUrls: string[]) => {
      try {
        const payload = {
          name,
          email,
          demoName: demoName || "Help Section",
          experience: "good", // Default to good since this is help section
          comment: `${values.description}`,
          files: fileUrls.join(","),
        };
        
        // Console log the payload to check what we're sending
        // console.log("Help Request Payload:", payload);
        
        const response = await fetch(`${API}/feedback`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });
        
        if (!response.ok) {
          console.error("Failed to submit help request");
        } else {
          // console.log("Help request submitted successfully!");
        }
        
        // console.log("Help request payload logged successfully!");
      } catch (error) {
        console.error("Error while submitting help request:", error);
      }
    };

    // Submit feedback (in background) - wait for file uploads to complete
    if (selectedFiles.length > 0) {
      // Wait for file uploads to complete before submitting feedback
      Promise.all(selectedFiles.map(async (file) => {
        try {
          const sasRes = await fetch(`${API}/blob/sas-url`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ fileName: file.name, contentType: file.type }),
          });
          if (!sasRes.ok) {
            console.error("Failed to get SAS URL for file:", file.name);
            return null;
          }
          const { sasUrl } = await sasRes.json();
          await uploadFileToSasUrl(file, sasUrl);
          return sasUrl.split("?")[0];
        } catch (error) {
          console.error("Error uploading file:", file.name, error);
          return null;
        }
      })).then((urls) => {
        const uploadedUrls = urls.filter(url => url !== null);
        submitFeedback(uploadedUrls);
      }).catch(error => {
        console.error("Error in file upload process:", error);
        submitFeedback([]);
      });
    } else {
      // No files to upload, submit feedback immediately
      submitFeedback([]);
    }
  };

  // Custom TextArea component since we don't have the Form components
  const CustomTextArea = (props: any) => {
    return (
      <TextArea
        id={props.id}
        name={props.name}
        placeholder={props.placeholder}
        rows={4}
        maxLength={500}
        value={props.value}
        onChange={(e) => props.onChange({ value: e.value })}
        className={props.className}
      />
    );
  };

  return (
    <>
      {/* Toast Message */}
      {showToast && (
        <div style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          backgroundColor: '#4CAF50',
          color: 'white',
          padding: '16px',
          borderRadius: '4px',
          zIndex: 10000,
          boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <span style={{ marginRight: '8px' }}>✅</span>
            <span>Thank you! Help request submitted successfully</span>
          </div>
        </div>
      )}
      
      <button
        ref={ref}
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: '4px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
        onClick={() => setShowHelpModal(true)}
      >
        <SVG src={questionsIcon} style={{ width: '24px', height: '24px' }} />
      </button>
      <Popup
        anchor={ref?.current}
        show={showHelpModal}
        popupClass=""
        onClose={() => setShowHelpModal(false)}
        style={{
          background: "transparent",
          boxShadow: "none",
          border: "none",
          marginTop: "10px",
          zIndex: 9999,
          marginLeft: "-50px",
        }}
      >
        <div
          style={{
            background: "#fff",
            borderRadius: "8px",
            width: "420px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            padding: "20px",
            border: "1px solid #e5e5e5",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
            <h3 style={{ margin: "0", color: "#0078d4" }}>Get Help</h3>
            <button 
              onClick={() => setShowHelpModal(false)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "4px",
                borderRadius: "4px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
              aria-label="Close"
            >
              <SVG src={closeIcon} style={{ width: '20px', height: '20px' }} />
            </button>
          </div>

          <Form
            initialValues={{
              email: accounts[0]?.username || "",
              description: "",
            }}
            onSubmitClick={handleSubmit}
            render={(formRenderProps) => (
              <FormElement>
                <div style={{ marginBottom: "20px" }}>
                  {/* Description */}
                  <label
                    style={{
                      fontWeight: 500,
                      marginBottom: "6px",
                      display: "block",
                    }}
                  >
                    Message <span style={{ color: 'red' }}>*</span>
                  </label>
                  <Field
                    id={"description"}
                    name={"description"}
                    placeholder="Please provide detailed information about your issue or question..."
                    max={500}
                    value={formRenderProps.valueGetter("description")}
                    component={CustomTextArea}
                    style={{
                      width: "100%",
                      marginBottom: "20px",
                    }}
                  />

                  {/* Upload */}
                  <label
                    style={{
                      fontWeight: 500,
                      marginBottom: "6px",
                      display: "block",
                    }}
                  >
                    Upload Files (Optional)
                  </label>
                  <Upload
                    autoUpload={false}
                    defaultFiles={[]}
                    withCredentials={false}
                    multiple={true}
                    onAdd={handleFileAdd}
                    saveUrl={"https://demos.telerik.com/service/v2/odata/upload/save"} 
                    removeUrl={"https://demos.telerik.com/service/v2/odata/upload/remove"}
                    disabled={uploading}
                    showActionButtons={false} 
                  />

                  {/* Submit */}
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'flex-end', 
                    marginTop: '20px' 
                  }}>
                    <Button
                      type={"submit"}
                      disabled={uploading}
                      style={{
                        width: "100%",
                        backgroundColor: "#0078d4",
                        borderColor: "#0078d4",
                        color: "#fff",
                        fontWeight: "bold",
                      }}
                    >
                      {uploading ? (
                        <>
                          <span className="k-icon k-i-loading" style={{ marginRight: 8 }} />
                          Submitting...
                        </>
                      ) : (
                        "Submit Help Request"
                      )}
                    </Button>
                  </div>
                </div>
              </FormElement>
            )}
          />
        </div>
      </Popup>
    </>
  );
};

export default Help;