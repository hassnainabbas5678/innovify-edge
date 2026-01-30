import { BrowserRouter } from "react-router-dom";
import SiteLayout from "./layouts/SiteLayout";

export default function App() {
  return (
    <BrowserRouter>
      <SiteLayout />
    </BrowserRouter>
  );
}
