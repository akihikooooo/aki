import React from "react";
import moment from "moment-timezone";
import "./App.css";

function Debug() {
  return (
    <div>
      <div className="w-5 h-5 bg-bg" />
      <div className="w-5 h-5 bg-muted" />
      <div className="w-5 h-5 bg-font" />
      <div className="w-5 h-5 bg-light" />
    </div>
  );
}

function Header() {
  return (
    <div className="w-full h-full bg-bg flex items-center p-2 rounded-3xl">
      <img
        src="./img/pfp.jpeg"
        alt="pfp"
        className="w-16 h-16 sm:w-20 sm:h-20 rounded-full"
      />
      <div id="details" className="flex flex-col justify-center ml-2 text-font">
        <h1 className="font-black text-lg sm:text-2xl">Akihiko Tanaka</h1>
        <p id="bio">If not them, why not you?</p>
      </div>
    </div>
  );
}

function Social(props) {
  return (
    <div className="flex items-center p-2 rounded-3xl">
      <img src={props.img} alt={props.alt} className="w-7" />
      <div id="details" className="flex flex-col justify-center ml-1 text-font">
        <h1 className="font-black text-md">{props.name}</h1>
      </div>
    </div>
  );
}

function BioD(props) {
  return (
    <div className="flex items-center justify-between border-y-2 border-muted">
      <h1 className="font-black text-lg uppercase">{props.bio}:</h1>
      <p className="text-md text-right ml-2">{props.value}</p>
    </div>
  );
}

function Obsession(props) {
  return (
    <div className="text-center uppercase">
      <p className="text-md">
        {(props.type === "music" || props.type === "song") && "🎧"}
        {(props.type === "manga" ||
          props.type === "book" ||
          props.type === "manhua" ||
          props.type === "manhwa") &&
          "📖"}
        {props.type === "game" && "🎮"}
        {props.type === "anime" && "📺"}
        {props.type === "movie" && "🎬"}
        {props.type === "person" && "👤"}
        {props.type === "artist" && "👤🎶"}
        {props.type === "album" && "💿🎶"}
        {props.title}
      </p>
    </div>
  );
}
function Games(props) {
  return (
    <div className="text-left">
      <p className="text-md">
        {props.activity === "active" && "🎮"}
        {props.activity === "inactive" && "❌"}
        <span className="uppercase">{props.title}</span>
        {props.id !== "" && <p className="text-xs">ID: {props.id}</p>}
      </p>
    </div>
  );
}

let twelve = new Date(1747238400 * 1000).toLocaleTimeString([], {
  hour: "2-digit",
  minute: "2-digit",
});

let datetoph = moment().tz("Asia/Manila").format("MMM D, YYYY");
let timetoph = moment().tz("Asia/Manila").format("h:mm A");

let categories = [
  { type: "Socials & Games", emoji: "📱" },
  {type: "Obsession", emoji: "🔥"},
  { type: "Likes", emoji: "💙" },
{ type: "Dislikes", emoji: "💔" },]

export default function App() {
  return (
    <div id="app" className=" flex items-center justify-center font-Montserrat overflow-hidden">
      <div id="cont" className="border p-2 rounded-3xl flex flex-col">
        <div id="top" className="text-white w-full flex justify-between items-center border-b-2 p-1">
          <p>{datetoph}</p>
          <p>{timetoph}</p>
        </div>
        <div id="main" className="flex pt-2 flex-col">
          <div id="profile" className="flex">
            <img src="./img/avatar.png" alt="" className="h-36 md:h-36"/>
            <div className="flex flex-col justify-center text-center text-white font-Montserrat">
              <p className="text-2xl md:text-4xl font-bold">Akihiko Tanaka</p>
              <p className="text-sm tracking-widest">⋆⭒˚.⋆ 🌙 ⋆⭒˚.⋆</p>
              <p className="text-xs md:text-md italic mt-1">
                You can call me Aki, Akihiko, Akiera or Xeno!
              </p>
              <p className="text-xs md:text-md italic mt-1">
                Any Pronouns - INTP - Legal Aged - Asian
              </p>
            </div>
          </div>
          <div id="navigation" className="text-white flex justify-between items-center m-2 p-2 bg-white">
            {categories.map((item) => (
              <div key={item.type} className="text-xs md:text-md bg-black rounded-full p-1">
                {item.emoji}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
