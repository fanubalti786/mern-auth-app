import React, { useEffect, useState } from "react";

export default function TestApi() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("http://localhost:3000/users");
        const result = await response.json();
        console.log(result);
        setData(result);
      } catch (error) {
        console.log("Error:", error.message);
      }
    };

    fetchData();
  }, []);

  if (!data) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <h1>{data.name}</h1>
    </div>
  );
}
