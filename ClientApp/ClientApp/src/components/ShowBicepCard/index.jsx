import { useSelector } from "react-redux";
import styles from "./styles.module.scss";

export const ShowBicepCard = () => {

  const { isChatOpen,realTimeBicepUrl } = useSelector(
    (state) => state?.demo || {}
  );

  const handleDownload = () => {
    // console.log("realTimeBicepUrl", realTimeBicepUrl);
    if (!realTimeBicepUrl) return;
    // console.log("realTimeBicepUrl", realTimeBicepUrl);

    const link = document.createElement("a");
    link.href = realTimeBicepUrl;
    link.download = "arm_templates.zip";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div
      className={isChatOpen ? styles.containerMini : styles.container}
      style={{
        width: isChatOpen ? "calc(74% - 30px)" : "",
      }}
    >
      <div className="k-chat-bubble">
        <div className={styles.dynamicContentWrapper}>
          <h2 className={styles.dynamicContentTitle}>
            ARM Templates Ready for Download
          </h2>

          <p className={styles.description}>
            Your template package has been generated successfully.
          </p>

          <button
            onClick={handleDownload}
            className={styles.downloadButton}
          >
            Download ZIP
          </button>
        </div>
      </div>
    </div>
  );
};