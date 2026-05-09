import { useSelector } from "react-redux";
import styles from "./styles.module.scss";

export const AcceleratorCard = ({ props }) => {
  // console.log("props", props);

  const { isChatOpen } = useSelector((state) => state?.demo || {});
  // console.log("isChatOpen", isChatOpen);
  // console.log("props", props);

  return (
    <div
      className={isChatOpen ? styles.containerMini : styles.container}
      style={{
        width: isChatOpen ? "calc(74% - 30px)" : "",
      }}
    >
      <div className="k-chat-bubble">
        <div className={styles.dynamicContentWrapper}>
          <h6 className={styles.dynamicContentTitle}>
            Recommended Accelerators
          </h6>

          <div className={styles.acceleratorsContainer}>
            {props?.map((item, index) => (
              <div className={styles.acceleratorCard} key={index}>
                <div className={styles.cardHeader}>
                  <h6 className={styles.cardTitle}>{item.title}</h6>

                  {item.status && (
                    <span
                      className={`${styles.statusBadge} ${
                        styles[item.status.toLowerCase().replace(" ", "_")]
                      }`}
                    >
                      {item.status}
                    </span>
                  )}
                </div>

                <p className={styles.cardDescription}>{item.description}</p>

                {item.category && (
                  <div className={styles.cardMeta}>
                    <strong>Category:</strong> {item.category}
                  </div>
                )}

                {item.products_and_services?.length > 0 && (
                  <div className={styles.cardProducts}>
                    <strong>Products & Services:</strong>
                    <ul>
                      {item.products_and_services.map((prod, idx) => (
                        <li key={idx}>{prod}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {item.github_url && (
                  <div className={styles.cardLink}>
                    <a
                      href={item.github_url.trim()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.githubLink}
                    >
                      🔗 View on GitHub
                    </a>
                  </div>
                )}

                {item.solution_overview && (
                  <div className={styles.cardDescription}>
                    <br />
                    {item?.solution_overview}
                  </div>
                )}

                {item?.architecture_image_url && (
                  <div className={styles.cardDescription}>
                    <br />
                    <img
                      src={item?.architecture_image_url}
                      alt={item?.architecture_image_url}
                      width={800}
                      className={styles.architecture_image}
                    />
                  </div>
                )}

                {item?.quick_deploy_url && (
                  <div className={styles.cardLink}>
                    <br />
                    <h6 className={styles.cardTitle}>Quick Deploy</h6>

                    <a
                      href={item?.quick_deploy_url.trim()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.githubLink}
                    >
                      🔗 View Markdown
                    </a>
                  </div>
                )}

                {item?.prerequisites?.length > 0 && (
                  <div className={styles.cardProducts}>
                    <br />
                    <br />
                    <h6 className={styles.cardTitle}>Prerequisites</h6>
                    <ul>
                      {item.prerequisites.map((prod, idx) => (
                        <li key={idx}>{prod}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {item?.cost_estimate && (
                  <div className={styles.cardDescription}>
                    <br />
                    <h6 className={styles.cardTitle}>Cost Estimate</h6>
                    {item?.cost_estimate}
                  </div>
                )}

                {item?.sample_pricing_url && (
                  <div className={styles.cardLink}>
                    <br />
                    <h6 className={styles.cardTitle}>Sample Pricing</h6>
                    <a
                      href={item?.sample_pricing_url.trim()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.githubLink}
                    >
                      🔗 View Sample Pricing
                    </a>
                  </div>
                )}

              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
