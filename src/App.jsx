import React from "react";
import ReactDOM from "react-dom";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Nav from "./component/Nav";
import Banner from "./component/Banner";
import Card from "./component/Card";
import CardSlider from "./component/Cardslide";
import Fighting_game from "./GameGenre/Fighting_game";
import Home from "./component/Home";
import Openw from "./GameGenre/Openw";
import Storytelling from "./GameGenre/Storytelling";
import Rpg from "./GameGenre/Rpg";
import Sport from "./GameGenre/Sport";
import Fps from "./GameGenre/Fps";
import Tps from "./GameGenre/Tps";
import Survivor from "./GameGenre/Survivor";
import Horror from "./GameGenre/Horror";
import Promo from "./component/Promo";
import Recom from "./component/Recom";
import ST6 from "./Gamesite/ST6"; 
import BD3 from "./Gamesite/BD3"; 
import With3 from "./Gamesite/With3"; 
import Tek8 from "./Gamesite/Tek8";
import Hell2 from "./Gamesite/Hell2";
import Fall4 from "./Gamesite/Fall4";
import Mbbl2 from "./Gamesite/Mbbl2";
import SQU from "./Gamesite/SQU";
import MotK1 from "./Gamesite/MotK1";
import Party from "./Gamesite/Party";
import JoJo from "./Gamesite/JoJo";
import WWE24 from "./Gamesite/WWE24";
import Injus from "./Gamesite/Injus";
import GTAV from "./Gamesite/GTAV";
import RDR2 from "./Gamesite/RDR2";
import GOTS from "./Gamesite/GOTS";
import MFD from "./Gamesite/MFD";
import Metro from "./Gamesite/Metro";
import KDD from "./Gamesite/KDD";
import CP2077 from "./Gamesite/CP2077";
import EDR from "./Gamesite/EDR";
import GS from "./Gamesite/GS";
import CALIS from "./Gamesite/CALIS";
import Dead from "./Gamesite/Dead";
import VHTGW from "./Gamesite/VHTGW";
import MHR from "./Gamesite/MHR";
import DIV from "./Gamesite/DIV";
import EAFC24 from "./Gamesite/EAFC24";
import FM2024 from "./Gamesite/FM2024";
import NBA2024 from "./Gamesite/NBA2024";
import Golff from "./Gamesite/Golff";
import BFV from "./Gamesite/BFV";
import BFI from "./Gamesite/BFI";
import BF2042 from "./Gamesite/BF2042";
import CODW3 from "./Gamesite/CODW3";
import RB6S from "./Gamesite/RB6S";
import DOOME from "./Gamesite/DOOME";
import WFNC from "./Gamesite/WFNC";
import Ghost from "./Gamesite/Ghost";
import DAY7 from "./Gamesite/DAY7";
import SCUM from "./Gamesite/SCUM";
import CK from "./Gamesite/CK";
import PW from "./Gamesite/PW";
import RAFT from "./Gamesite/RAFT";
import SOF from "./Gamesite/SOF";
import PJZ from "./Gamesite/PJZ";
import GHOSTW from "./Gamesite/GHOSTW";
import DBDD from "./Gamesite/DBDD";
import CONTENT from "./Gamesite/CONTENT";
import LETHAL from "./Gamesite/LETHAL";
import PHAS from "./Gamesite/PHAS";
import SLEEP from "./Gamesite/SLEEP";





import About from "./component/About";
import Foot from "./component/Foot";

function App() {
  return (
    <>
      <Router>
        <Nav />
        <Routes>
        <Route path="/SLEEP" element={<SLEEP/>} />
        <Route path="/PHAS" element={<PHAS/>} />
      
        <Route path="/DBDD" element={<DBDD/>} />
        <Route path="/GHOSTW" element={<GHOSTW/>} />
        <Route path="/PJZ" element={<PJZ/>} />
        <Route path="/SOF" element={<SOF/>} />
        <Route path="/RAFT" element={<RAFT/>} />
        <Route path="/PW" element={<PW/>} />
        <Route path="/CK" element={<CK/>} />
        <Route path="/SCUM" element={<SCUM/>} />
        <Route path="/DAY7" element={<DAY7/>} />
        <Route path="/Ghost" element={<Ghost/>} />
        <Route path="/WFNC" element={<WFNC/>} />
        <Route path="/DOOME" element={<DOOME/>} />
        <Route path="/RB6S" element={<RB6S/>} />
        <Route path="/CODW3" element={<CODW3/>} />
        <Route path="/BF2042" element={<BF2042/>} />
        <Route path="/BFI" element={<BFI/>} />
          <Route path="/" element={<Home />} />
          <Route path="/Fighting_game" element={<Fighting_game />} />
          <Route path="/Openw" element={<Openw />} />
          <Route path="/Storytelling" element={<Storytelling />} />
          <Route path="/Rpg" element={<Rpg />} />
          <Route path="/Sport" element={<Sport />} />
          <Route path="/Fps" element={<Fps />} />
          <Route path="/Tps" element={<Tps />} />
          <Route path="/Survivor" element={<Survivor />} />
          <Route path="/Horror" element={<Horror />} />
          <Route path="/Promo" element={<Promo />} />
          <Route path="/Recom" element={<Recom />} />
          <Route path="/About" element={<About />} />
          <Route path="/St6" element={<ST6 />} />
          <Route path="/BD3" element={<BD3 />} />
          <Route path="/With3" element={<With3 />} />
          <Route path="/Tek8" element={<Tek8 />} />
          <Route path="/Hell2" element={<Hell2 />} />
          <Route path="/Fall4" element={<Fall4 />} />
          <Route path="/Mbbl2" element={<Mbbl2 />} />
          <Route path="/SQU" element={<SQU />} />
          <Route path="/MotK1" element={<MotK1 />} />
          <Route path="/Party" element={<Party />} />
          <Route path="/JoJo" element={<JoJo />} />
          <Route path="/WWE24" element={<WWE24 />} />
          <Route path="/Injus" element={<Injus />} />
          <Route path="/GTAV" element={<GTAV />} />
          <Route path="/RDR2" element={<RDR2 />} />
          <Route path="/GOTS" element={<GOTS />} />
          <Route path="/MFD" element={<MFD />} />
          <Route path="/Metro" element={<Metro />} />
          <Route path="/KDD" element={<KDD />} />
          <Route path="/CP2077" element={<CP2077 />} />
          <Route path="/EDR" element={<EDR />} />
          <Route path="/GS" element={<GS/>} />
          <Route path="/CALIS" element={<CALIS/>} />
          <Route path="/Dead" element={<Dead/>} />
          <Route path="/VHTGW" element={<VHTGW/>} />
          <Route path="/MHR" element={<MHR/>} />
          <Route path="/DIV" element={<DIV/>} />
          <Route path="/EAFC24" element={<EAFC24/>} />
          <Route path="/FM2024" element={<FM2024/>} />
          <Route path="/NBA2024" element={<NBA2024/>} />
          <Route path="/Golff" element={<Golff/>} />
          <Route path="/BFV" element={<BFV/>} />
          
        </Routes>
      </Router>

      <Foot />
    </>
  );
}

export default App;
