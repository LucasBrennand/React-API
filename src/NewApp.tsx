import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

type ApiData = {
  id: number;
  excuse: string;
  category: string
};


function NewApp() {
  const [apiData, setApiData] = useState<ApiData | null>(null)

  const onClick = async () => {
    await axios.get("https://excuser-three.vercel.app/v1/excuse").then((res) => {
      setApiData(res.data[0])
      console.log(res.data[0])
    })
  }
  return (
    <>
      <h1>Generate an excuse</h1>
      <button onClick={onClick}>Party</button>
      <button onClick={onClick}>Family</button>
      <button onClick={onClick}>Office</button>
      <p>Excuse: {apiData?.excuse}</p>
    </>
  );
}

export default NewApp;