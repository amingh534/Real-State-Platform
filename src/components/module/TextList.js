import styles from "@/module/TextList.module.css";
import { AiOutlineDelete } from "react-icons/ai";
import { MdOutlineLibraryAdd } from "react-icons/md";
function TextList({ profileData, setProfileData, title, type }) {
  const handleChange = (e, index) => {
    const { value } = e.target;
    const list = [...profileData[type]];
    list[index] = value;
    setProfileData({ ...profileData, [type]: list });
  };
  const addFormHandler = () => {
    setProfileData({ ...profileData, [type]: [...profileData[type], ""] });
    // console.log(profileData);
  };
  const removeFormHandler = (index) => {
    const newFormsValue = [...profileData[type]];
    newFormsValue.splice(index, 1);
    setProfileData({ ...profileData, [type]: newFormsValue });
  };
  return (
    <div className={styles.container}>
      <p>{title}</p>

      {profileData[type].map((i, index) => (
        <div className={styles.card} key={index}>
          <input
            type="text"
            onChange={(e) => handleChange(e, index)}
            value={i}
          />
          <button onClick={() => removeFormHandler(index)}>
            <AiOutlineDelete />
            حذف
          </button>
        </div>
      ))}
      <button onClick={addFormHandler}>
        افزودن
        <MdOutlineLibraryAdd />
      </button>
    </div>
  );
}

export default TextList;
