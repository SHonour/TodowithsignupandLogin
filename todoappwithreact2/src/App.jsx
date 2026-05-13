import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Register from "./pages/signup";
import Login from "./pages/login";
import Todo from "./pages/Todo";
import ProtectedRoute from "./components/protectedroutes";


function App() {
  return (
    <Router>
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: "#333333",
            color: "#ffffff",
            borderRadius: "10px",
            padding: "12px",
          },
          success: { style: { background: "#16a34a" } },
          error: { style: { background: "#dc2626" } },
        }}
      />
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/todo" element={
          <ProtectedRoute>
            <Todo/>
          </ProtectedRoute>
        } />
      </Routes>
    </Router>
  );
}
export default App;
