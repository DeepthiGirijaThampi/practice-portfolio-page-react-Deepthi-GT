import { useState } from "react";
function UserForm() {
    let initialData = {
        name : "",
        email : "",
        message:""
    }
 const [formData, setFormData] = useState(initialData);
 const handleChange = (event) => {
    let updatedData = {
        ...formData,
        [event.target.name]: event.target.value,
    };
    setFormData(updatedData);
};
 return (
 <div className="feedback-form">
  
  <form>
  <h1>User Form</h1>
    <label>
      Name:
      <input
        type="text"
        name="name"
        value={formData.name}
        onChange={handleChange}
      />
    </label>
    <br />
    <label>
      Email:
      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
      />
    </label>
    <br></br>
    <label>
      Feedback
      <br />
      <textarea
        name="message"
        value={formData.message}
        onChange={handleChange}
      /></label>
    <br></br>
    <p>{formData.message.length}/200</p>
  <button type="submit" disabled = {!formData.name||!formData.email||!formData.message}>Submit</button>
  </form>
  <div id="preview">
  <h2>Preview</h2>
  <p>Name: {formData.name}</p>
  <p>Email: {formData.email}</p>
  <p>Feedback : {formData.message}</p>
  </div>
 </div>
 );
}
export default UserForm;