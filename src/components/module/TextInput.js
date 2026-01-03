import styles from "@/module/TextInput.module.css";
import { p2e } from "@/utils/replaceNumber";

function TextInput({
  title,
  name,
  profileData,
  setProfileData,
  textarea = false,
}) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfileData({ ...profileData, [name]: p2e(value) });
  };
  return (
    <div className={styles.container}>
      <p>{title}</p>
      {textarea ? (
        <textarea
          type="text"
          name={name}
          value={profileData[name]}
          onChange={handleChange}
        />
      ) : (
        <input
          type="text"
          name={name}
          value={profileData[name]}
          onChange={handleChange}
        />
      )}
    </div>
  );
}

export default TextInput;
