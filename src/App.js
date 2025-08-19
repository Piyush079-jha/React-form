import { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    firstName: "",
    secondName: "",
    email: "",
    comment: "",
    isVisible: true,
    mode: "",
    favCar: "",
  });

  function changeHandler(event) {
    const { name, value, type, checked } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function submitHandler(event) {
    event.preventDefault();
    console.log("Form submitted:", formData);
  }

  return (
    <div className="app-container">
      <form className="form-container" onSubmit={submitHandler}>
        <h2 className="form-title">Registration Form</h2>

        <input
          type="text"
          placeholder="First Name"
          onChange={changeHandler}
          name="firstName"
          value={formData.firstName}
        />

        <input
          type="text"
          placeholder="Second Name"
          onChange={changeHandler}
          name="secondName"
          value={formData.secondName}
        />

        <input
          type="email"
          placeholder="Enter your email"
          onChange={changeHandler}
          name="email"
          value={formData.email}
        />

        <textarea
          placeholder="Enter your comments"
          onChange={changeHandler}
          name="comment"
          value={formData.comment}
        ></textarea>

        <label className="checkbox-label">
          <input
            type="checkbox"
            onChange={changeHandler}
            name="isVisible"
            checked={formData.isVisible}
          />
          Am I visible?
        </label>

        <fieldset>
          <legend>Mode</legend>
          <label>
            <input
              type="radio"
              onChange={changeHandler}
              name="mode"
              value="online-Mode"
              checked={formData.mode === "online-Mode"}
            />
            Online Mode
          </label>
          <label>
            <input
              type="radio"
              onChange={changeHandler}
              name="mode"
              value="offline-Mode"
              checked={formData.mode === "offline-Mode"}
            />
            Offline Mode
          </label>
        </fieldset>

        <label>
          Favorite Car:
          <select
            onChange={changeHandler}
            name="favCar"
            value={formData.favCar}
          >
            <option value="">Select one</option>
            <option value="Scorpio">Scorpio</option>
            <option value="Fortuner">Fortuner</option>
            <option value="Thar">Thar</option>
            <option value="Defender">Defender</option>
          </select>
        </label>

        <button type="submit" className="submit-btn">
          Submit
        </button>
      </form>
    </div>
  );
}

export default App;
