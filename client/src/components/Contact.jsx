import React, { useState, useEffect } from "react";
import axios from "axios";

function Contact() {
  const [contact, setContact] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [data, setData] = useState([]);
  const [editId, setEditId] = useState(null);


  const getDatafunction = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/auth/get-contact",
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      setData(res.data.data);
    } catch (error) {
      console.error("Error fetching contacts:", error);
    }
  };

  useEffect(() => {
    getDatafunction();
  }, []);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setContact({ ...contact, [name]: value });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {

        const res = await axios.patch(
          `http://localhost:5000/api/auth/update-contact/${editId}`, contact, {
          headers: { "Content-Type": "application/json" },
        }
        );


        setData((prevData) => prevData.map((item) => item._id === editId ? res.data.data : item));

        setEditId(null);
        setContact({ name: "", email: "", phone: "" });
      } else {

        const res = await axios.post("http://localhost:5000/api/auth/add-contact", contact, {
          headers: { "Content-Type": "application/json" },
        }
        );

        setData([...data, res.data.data]);
        setContact({ name: "", email: "", phone: "" });
      }
    } catch (error) {
      console.error("Error submitting contact:", error);
    }
  };


  const handleDelete = async (deleteID) => {
    try {
      await axios.delete(`http://localhost:5000/api/auth/delete-contact/${deleteID}`, {
        headers: { "Content-Type": "application/json" },
      }
      );
      setData(data.filter((c) => c._id !== deleteID));
    } catch (error) {
      console.error("Error deleting contact:", error);
    }
  };


  const handleEdit = (conta) => {
    setEditId(conta._id);
    setContact({
      name: conta.name,
      email: conta.email,
      phone: conta.phone,
    });
  };

  return (
    <>
      <h2 className="text-orange-400 font-bold text-5xl underline m-5">Add Contact</h2>
      <form onSubmit={handleSubmit} className=" p-5 underline">
        <label className=" text-orange-200" htmlFor="name">Name:</label>
        <input
          className="border p-2 m-2 border-amber-200 rounded-xl"
          type="text"
          name="name"
          id="name"
          value={contact.name}
          onChange={handleChange}
          required
        />
        <br />

        <label className=" text-orange-200" htmlFor="email">Email:</label>
        <input
          className="border p-2 m-2 border-amber-200 rounded-xl"
          type="email"
          name="email"
          id="email"
          value={contact.email}
          onChange={handleChange}
          required
        />
        <br />

        <label className=" text-orange-200" htmlFor="phone">Phone:</label>
        <input
          className="border p-2 m-2 border-amber-200 rounded-xl"
          type="number"
          name="phone"
          id="phone"
          value={contact.phone}
          onChange={handleChange}
          required
        />
        <br />

        <button className=" p-2 m-3 text-white font-bold bg-orange-600 rounded hover:bg-orange-400" type="submit">
          {editId ? "Update Contact" : "Add Contact"}
        </button>
      </form>

      <hr />

      <h2 className="text-2xl hover:underline">All Contacts</h2>
      <div>
        {data.length === 0 ? (
          <p>No contacts found.</p>
        ) : (
          data.map((conta) => (
            <div key={conta._id} className=" m-4 w-2xl p-3 border-2 rounded hover:scale-105 transition-all">
              <p className=""><b> Name: {conta.name}</b></p>
              <p> Email: {conta.email}</p>
              <p> Phone: {conta.phone}</p>
              <button className=" p-2 m-3 text-white font-bold bg-blue-600 rounded hover:bg-blue-400" onClick={() => handleEdit(conta)}>Edit</button>
              <button className=" p-2 m-3 text-white font-bold bg-red-600 rounded hover:bg-red-400" onClick={() => handleDelete(conta._id)}>Delete</button>
            </div>
          ))
        )}
      </div>
    </>
  );
}

export default Contact;
