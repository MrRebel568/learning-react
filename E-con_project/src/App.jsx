import Sidebar from "./components/Sidebar";
import AppRouting from "./routers/AppRouting";

const App = () => {
  return (
    <div className="h-screen p-4 gap-10 flex flex-col">
      <Sidebar />
      <AppRouting />
    </div>
  );
};

export default App;
