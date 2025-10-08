import Home from "./pages/home";
import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Detail from "./pages/movie";
import WatchList from "./pages/watchList";
import Header from "./Companents/header";
import Footer from "./Companents/footer";
import { useDispatch } from "react-redux";
import { getToList } from "./redux/actions/actionThunk";

const App = () => {
  const dispatch = useDispatch();
  //  const  session_id=bea196d0862bf55ce33db9c0e7f7ed004fe049ef
  //   const body = {
  //     request_token: "bab6f158596f6aa69a06404fb3b1e8ddad93ae34",
  //   };
  //   useEffect(() => {
  //     api
  //       .get("/authentication/token/new?api_key=394fe13db108f1c3489bd5c555d57d92")
  //       .then((res) => console.log(res.data));
  //   }, []);

  //   useEffect(() => {
  //     api
  //       .post("/authentication/session/new", body)
  //       .then((res) => console.log(res.data));
  //   }, []);

  useEffect(() => {
    dispatch(getToList());
  }, [dispatch]);

  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/movie/:id" element={<Detail />} />
            <Route path="/watchlist" element={<WatchList />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
