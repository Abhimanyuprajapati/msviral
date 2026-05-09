import styles from './styles.module.scss';
import IdeaIcon from '../../assets/icons/idea-icon.svg';
import QuestionsIcon from '../../assets/icons/questions-icon.svg';
import SupportIcon from '../../assets/icons/support-icon.svg';
import SVG from 'react-inlinesvg';

const ContactUs = () => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.text}>
            <p>
              <span className={styles.lighterText}>We’d love to</span>{' '}
              <span className={styles.bolderText}>hear from you!</span>
            </p>
            <p>
              {/* Whether you have any question about features, trials, pricing,
              need a demo or anything else, our team is ready to answer all your
              questions. */}
              Our team is ready to answer your questions.
            </p>
          </div>
        </div>
        <div className={styles.contactCardContainer}>
          <div className={styles.card}>
            <SVG src={QuestionsIcon} />
            <div>
              <p>Questions/Feedback</p>
              <a href="mailto:dreamdemos@microsoft.com">
                dreamdemos@microsoft.com
              </a>
            </div>
          </div>
          <div className={styles.card}>
            <SVG src={SupportIcon} />
            <div>
              <p>Support</p>
              <a href="mailto:dreamdemossupport@spektrasystems.com">
                dreamdemossupport@spektrasystems.com
              </a>
            </div>
          </div>
          <div className={styles.card}>
            <SVG src={IdeaIcon} />
            <div>
              <p>Ideas/Suggestions</p>
              <div className={styles.contactDetails}>
                <a href="mailto:ssoni@microsoft.com">ssoni@microsoft.com</a>
                <a href="mailto:ssoni@microsoft.com">(Sanjay Soni)</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
