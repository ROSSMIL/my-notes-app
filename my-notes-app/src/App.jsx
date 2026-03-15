import React from "react";
import Header from "./components/Header/Header";
import Main from "./components/Main/Main";
import NoteList from "./components/NoteList/NoteList";
import Footer from "./components/Footer/Footer";
import styles from "./App.module.css";

const App = () => {
  return (
    <div className={styles.app}>
      <Header />
      <Main>
        <NoteList />
      </Main>
      <Footer />
    </div>
  );
};

export default App;
