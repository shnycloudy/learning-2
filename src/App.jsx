import { useState, useEffect } from "react";
import { FaClipboardList, FaRegEdit, FaRegTrashAlt } from "react-icons/fa";
// Jika ingin animasi, install framer-motion: npm install framer-motion
// import { motion, AnimatePresence } from "framer-motion";

export default function App() {
  // --- STATE MANAGEMENT ---
  // Mengubah state tasks menjadi array of objects
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [editText, setEditText] = useState("");

  // --- LOCAL STORAGE HOOKS ---
  // 1. Mengambil data dari localStorage saat aplikasi pertama kali dimuat
  useEffect(() => {
    const storedTasks = localStorage.getItem('tasks');
    if (storedTasks) {
      setTasks(JSON.parse(storedTasks));
    }
  }, []);

  // 2. Menyimpan data ke localStorage setiap kali state `tasks` berubah
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // --- FUNGSI-FUNGSI ---
  const addTask = () => {
    if (!newTask.trim()) return;
    // Menambahkan tugas sebagai objek dengan status 'completed'
    setTasks([...tasks, { text: newTask, completed: false }]);
    setNewTask("");
  };
  
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
  };

  const deleteTask = (index) => {
    // Menambahkan konfirmasi sebelum menghapus
    if (window.confirm("Are you sure you want to delete this task?")) {
      setTasks(tasks.filter((_, i) => i !== index));
    }
  };
  
  // Fungsi baru untuk menandai tugas selesai
  const toggleComplete = (index) => {
    const updatedTasks = tasks.map((task, i) => 
        i === index ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
  };

  const startEdit = (index) => {
    setEditIndex(index);
    setEditText(tasks[index].text); // Mengambil .text dari objek task
  };

  const saveEdit = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks[index].text = editText; // Mengubah .text dari objek task
    setTasks(updatedTasks);
    setEditIndex(null);
    setEditText("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 flex justify-center items-center p-4 font-sans">
      <div className="bg-white/50 backdrop-blur-lg rounded-2xl shadow-xl w-full max-w-lg p-6">
        {/* Header */}
        <h1 className="text-4xl font-bold mb-6 flex items-center gap-3 justify-center text-slate-700">
          <FaClipboardList />
          To-Do List
        </h1>

        {/* Input */}
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            placeholder="Add a new task..."
            className="flex-1 border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyPress={handleKeyPress} // Menambahkan event onKeyPress
          />
          <button
            onClick={addTask}
            className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg transition shadow-sm font-semibold"
          >
            Add
          </button>
        </div>

        {/* List */}
        <ul className="space-y-3">
        {/* <AnimatePresence> -> Jika pakai framer-motion */}
          {tasks.map((task, index) => (
            // <motion.li> -> Jika pakai framer-motion
            <li
              key={index}
              className={`flex justify-between items-center bg-white p-4 rounded-lg shadow-sm transition-all ${task.completed ? 'opacity-60' : ''}`}
            >
              {editIndex === index ? (
                <>
                  <input
                    type="text"
                    className="flex-1 border rounded px-2 py-1 mr-2"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                  />
                  <button
                    onClick={() => saveEdit(index)}
                    className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg transition"
                  >
                    Save
                  </button>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-3 cursor-pointer" onClick={() => toggleComplete(index)}>
                    <div className={`w-6 h-6 border-2 ${task.completed ? 'bg-blue-500 border-blue-500' : 'border-gray-300'} rounded-full flex items-center justify-center transition-all`}>
                      {task.completed && <span className="text-white text-sm">✔</span>}
                    </div>
                    <span className={`text-lg text-slate-700 ${task.completed ? 'line-through' : ''}`}>
                      {task.text}
                    </span>
                  </div>
                  <div className="flex gap-3">
                    <FaRegEdit
                      className="text-yellow-600 cursor-pointer hover:scale-110 transition"
                      onClick={(e) => { e.stopPropagation(); startEdit(index); }} // stopPropagation agar tidak ikut toggle complete
                    />
                    <FaRegTrashAlt
                      className="text-red-600 cursor-pointer hover:scale-110 transition"
                      onClick={(e) => { e.stopPropagation(); deleteTask(index); }}
                    />
                  </div>
                </>
              )}
            </li>
            // </motion.li>
          ))}
          {/* </AnimatePresence> */}
        </ul>
      </div>
    </div>
  );
}