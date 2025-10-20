async function getweather(){ 
  try{
  const divRef = document.querySelector("#weather");
  const cityinputRef = document.querySelector
  ("#cityname");
  const cityname = cityinputRef.value;

  const res = await axios.get(
    `https://p2pslouds.up.railway.app/v1/learn/weather?city=lahore=${cityname}`
  );
  divRef.innerHTML = res.data.current.feelslike_c;
} catch (err) {
  alert("somethings went wrong, check your internet connected"); 
}


}
async function getQueryAnswer(){ 
  try{
  const divRef = document.querySelector("#weather");
  const cityinputRef = document.querySelector
  ("#query");
  const query = queryinputRef.value;
  const res = await axios.post(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent",
    {
    "contents": [
      {
        "parts": [
          {
            text:"you are an expert swimer , who answers all swiming queries and for other queries ex"
          },
        
          {
            "text": "Explain how AI works in a few words",
          },
        ],
      },
    ],
  },
  {
    header:{
    "X-goog-api-key":
    " AIzaSyCgCkMCYGeOLHVDXkYgh-dq86gdiVJ8HQE",
    " Content-Type":" application/json"
  },
}

  );
  const answer = res.data.condidates[0].contect.parts[0].text;
  divRef.innerHTML= answer;
} catch (err) {
  alert("somethings went wrong, check your internet connected"); 
 }
}

