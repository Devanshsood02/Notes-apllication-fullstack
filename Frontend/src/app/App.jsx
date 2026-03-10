import React, { useEffect, useState } from "react";
import "./styles/global.scss";
import axios from "axios";
import { Trash2, Pencil } from "lucide-react";

const App = () => {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editId, setEditId] = useState("");

  async function getNotes() {
    await axios
      .get("http://localhost:3000/notes")
      .then((response) => {
        setNotes(response.data.notes);
      })
      .catch((err) => {
        console.log(err);
      });
  }

  function handleEdit(note) {
    setTitle(note.title);
    setDescription(note.description);
    setEditId(note._id);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (editId) {
     await axios.patch(`http://localhost:3000/notes/${editId}`, {
        title: title,
        description: description,
      });
      setEditId(null);
    } else {
      await axios
        .post("http://localhost:3000/notes", {
          title: title,
          description: description,
        })
        .then((response) => {
          console.log(response);
        });
    }

    getNotes(); // after submiting it stores in db and with this function calling its shows in ui frontend

    setTitle("");
    setDescription("");
  }

  async function handledelte(id) {
    await axios
      .delete(`http://localhost:3000/notes/${id}`)
      .then((response) => {
        console.log(response);
        getNotes();
      })
      .catch((err) => {
        console.log(err);
      });
  }

  useEffect(() => {
    getNotes();
  }, []);

  return (
    <main className="main-page">
      <h1>Notes App</h1>
      <form className="create-note-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          className="input-title"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />
        <textarea
          placeholder="Description"
          className="input-description"
          onChange={(e) => {
            setDescription(e.target.value);
          }}
          value={description}
        ></textarea>
        <button className="submit-btn">Create Note</button>
      </form>

      <div className="notes">
        {notes.map((note) => {
          return (
            <div className="note">
              <h2 className="note-title">{note.title}</h2>
              <p className="note-description">{note.description}</p>

              <div className="buttons-updation">
                <button
                  className="btns-update"
                  onClick={() => {
                    handledelte(note._id);
                  }}
                >
                  {" "}
                  <Trash2 size={15} />
                </button>
                <button
                  onClick={() => {
                    handleEdit(note);
                  }}
                  className="btns-update"
                >
                  {" "}
                  <Pencil size={15} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
};

export default App;
