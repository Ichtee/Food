import { BrowserRouter, Route, Routes } from "react-router-dom";
import { HomePage } from "./pages/Home/Home";
import { LayoutDefault } from "./layouts/LayoutDefault";
import { Error404Page } from "./pages/Error/Error404";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<LayoutDefault />}>
            <Route path="/" element={<HomePage />} />
          </Route>
          <Route path="*" element={<Error404Page />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;