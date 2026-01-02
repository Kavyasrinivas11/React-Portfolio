import React from 'react'
import UserCard from '../components/UserCard'
import profilePic from '../assets/pic.jpg';
function Home({darkMode}) {
  return (
    <div><UserCard profilePic={profilePic} bio="I'm dedicated and enthusiastic individual from Thrissur with a strong academic background and a passion for continuous learning.
     Brings a positive attitude to everything I do and thrives in environments where I can grow, contribute, and collaborate.I enjoy contributing meaningfully to group efforts and believes in the value of collaboration, communication, and empathy in both personal and professional life."
     darkMode={darkMode}/>
    </div>
  )
}

export default Home