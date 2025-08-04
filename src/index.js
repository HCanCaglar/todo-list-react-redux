import { createRoot } from "react-dom/client";

import App from "./App";
import "alertifyjs/build/css/alertify.min.css";
import "alertifyjs/build/css/alertify.css";
import "alertifyjs/build/css/themes/default.css";

import { Provider } from "react-redux";
import setupStore from "./redux/reducers/configureStore";
import { BrowserRouter } from "react-router-dom";
import "alertifyjs/build/css/alertify.min.css";
import "antd/dist/reset.css";

const rootElement = document.getElementById("root");
const root = createRoot(rootElement);
const store = setupStore();

root.render(
  <BrowserRouter>
    <Provider store={store}>
      <App className="App" />
    </Provider>
  </BrowserRouter>
);
