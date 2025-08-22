import React, { useEffect, useState } from 'react';

function Github() {
  const [data, setData] = useState({});

  useEffect(() => {
    fetch("https://api.github.com/users/keshvam251")
      .then(response => response.json())
      .then(data => {
        console.log(data);
        setData(data);
      })
      .catch(error => console.error("Error fetching GitHub data:", error));
  }, []);

  return (
    <div className='text-center w-full bg-gray-700 text-white p-4'>
      Github Followers: {data.followers}
    </div>
  );
}

export default Github;
