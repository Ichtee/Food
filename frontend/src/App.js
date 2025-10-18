import { BrowserRouter, Route, Routes } from "react-router-dom";
import { HomePage } from "./pages/Home/Home";
import { LayoutDefault } from "./layouts/LayoutDefault";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<LayoutDefault />}>
            <Route path="/" element={<HomePage />} />

          </Route>

        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;