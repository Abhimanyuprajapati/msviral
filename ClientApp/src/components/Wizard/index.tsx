import { useState } from "react";
import { useDispatch } from "react-redux";
import styles from "./wizard.module.scss";
import {
  setWizardOpen,
  setWizardSelection,
  setWizardAnswer,
} from "../../slices/demo";

const Wizard = () => {
  const dispatch = useDispatch();

  const [selectedRole, setSelectedRole] = useState("");
  const [selectedScenario, setSelectedScenario] = useState("");
  const [wizardText, setWizardText] = useState("");

  const handleClose = () => dispatch(setWizardOpen(false));

  const handleSubmitQuestion = () => {
    if (wizardText.trim()) {
      dispatch(setWizardAnswer(wizardText));
      dispatch(setWizardOpen(false));
    }
  };

  const handleClickShow = (role: string) => {
    setSelectedRole(role);
  };

  const handleFinalSubmit = () => {
  if (wizardText.trim()) {
    dispatch(setWizardAnswer(wizardText));
  } 
  else if (selectedScenario) {
    dispatch(
      setWizardSelection({
        role: selectedRole,
        scenario: selectedScenario,
      })
    );
  }
  
  // Close the wizard in either successful case
  dispatch(setWizardOpen(false));
};


  return (
    <div className={styles.wizardOverlay}>
      <div className={styles.wizardBox}>
        <div className={styles.wizardContent}>
          {/* FIRST DIV - Header Section */}
          <div className={styles.headerSection}>
            <button className={styles.closeBtn} onClick={handleClose}>
              ✕
            </button>
            <div className={styles.header}>
              <img
                src="https://sttechexperiencesassets.blob.core.windows.net/whiteboard/clicktostart.png"
                alt="icon"
              />
              <div>
                <div className={styles.title}>Hi there!</div>
              </div>
            </div>
          </div>

          {/* SECOND DIV - Content Section */}
          <div className={styles.contentSection}>
            <div className={styles.stepContent}>
              <>
                <div className={styles.steponequestion}>
                  What best describes your role?
                </div>
                <div className={styles.selectedRolePill}>
                  <button
                    onClick={() => handleClickShow("engineer")}
                    className={`${styles.pill} ${
                      selectedRole === "engineer" ? styles.selected : ""
                    }`}
                  >
                    Solution Engineer/GBB
                  </button>

                  <button
                    onClick={() => handleClickShow("specialist")}
                    className={`${styles.pill} ${
                      selectedRole === "specialist" ? styles.selected : ""
                    }`}
                  >
                    Specialist/ATS/Other
                  </button>
                </div>

                <hr
                  className={`${styles.stylecolorhr} ${!selectedRole ? styles.disabled : ""}`}
                />

                <div
                  className={`${styles.scenarioQuestion} ${!selectedRole ? styles.disabled : ""}`}
                >
                  Choose a solution area you're interested in
                </div>

                {(selectedRole === "engineer" || selectedRole === "") && (
                  <div className={styles.scenarioRow}>
                    <button
                      className={`${styles.scenarioPill} ${
                        selectedScenario === "migrate-modernize"
                          ? styles.selected
                          : ""
                      }`}
                      onClick={() => setSelectedScenario("migrate-modernize")}
                      disabled={selectedRole === ""}
                    >
                      Migrate & Modernize your estate
                    </button>

                    <button
                      className={`${styles.scenarioPill} ${
                        selectedScenario === "azure-ai-apps"
                          ? styles.selected
                          : ""
                      }`}
                      onClick={() => setSelectedScenario("azure-ai-apps")}
                      disabled={selectedRole === ""}
                    >
                      Innovate with Azure AI Apps & Agents
                    </button>

                    <button
                      className={`${styles.scenarioPill} ${
                        selectedScenario === "data-platform"
                          ? styles.selected
                          : ""
                      }`}
                      onClick={() => setSelectedScenario("data-platform")}
                      disabled={selectedRole === ""}
                    >
                      Unify your Data Platform
                    </button>
                  </div>
                )}

                {selectedRole === "specialist" && (
                  <div className={styles.scenarioRow}>
                    <button
                      className={`${styles.scenarioPill} ${
                        selectedScenario === "cloud-ai-platform"
                          ? styles.selected
                          : ""
                      }`}
                      onClick={() => setSelectedScenario("cloud-ai-platform")}
                    >
                      Cloud & AI Platform
                    </button>
                  </div>
                )}

                {/* Or Section */}
                <div className={styles.bothrapperdiv}>
                  <div className={styles.orSection}>
                    <div
                      className={`${styles.orText} ${!selectedRole ? styles.disabled : ""}`}
                    >
                      Or
                    </div>

                    <div
                      className={`${styles.inputLabel} ${!selectedRole ? styles.disabled : ""}`}
                    >
                      Tell me what you're looking for
                    </div>

                    <div
                      className={`${styles.textAreaWrapper} ${!selectedRole ? styles.disabled : ""}`}
                    >
                      <textarea
                        disabled={!selectedRole}
                        className={!selectedRole ? styles.disabled : ""}
                        placeholder="Or ask Cora, our Whiteboard Copilot, what you're looking for"
                        value={wizardText}
                        onChange={(e) => setWizardText(e.target.value)}
                        onKeyDown={(e) =>
                          e.key === "Enter" &&
                          !e.shiftKey &&
                          handleSubmitQuestion()
                        }
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <div className={styles.footer}>
                    <button
                      className={styles.primaryBtn}
                      disabled={!selectedScenario && !wizardText.trim()} 
                      onClick={handleFinalSubmit}
                    >
                      Finish
                    </button>
                  </div>
                </div>
              </>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Wizard;

