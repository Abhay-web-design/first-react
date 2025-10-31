import Card from './components/card.jsx'
const App = () => {
const people = [
  {
    name: "Ava Thompson",
    photo: "https://plus.unsplash.com/premium_photo-1749669869018-8a33825100f0?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=688",
    description: "Product designer who focuses on simplicity and usability.",
    followers: 34523,
    randomNumber: 127
  },
  {
    name: "Liam Rodriguez",
    photo: "https://images.unsplash.com/photo-1761258772175-24f047c9290d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1171",
    description: "Full-stack developer passionate about scalable web solutions.",
    followers: 28947,
    randomNumber: 156
  },
  {
    name: "Sophia Lee",
    photo: "https://images.unsplash.com/photo-1759030758079-3cec7f7f8f18?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
    description: "UX researcher with a love for user psychology and design thinking.",
    followers: 41230,
    randomNumber: 118
  },
  {
    name: "Noah Patel",
    photo: "https://images.unsplash.com/photo-1761706726713-8a962d30a622?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
    description: "Mobile app developer creating smooth Android and iOS experiences.",
    followers: 37890,
    randomNumber: 191
  },
  {
    name: "Isabella Green",
    photo: "https://plus.unsplash.com/premium_photo-1761743682817-482bed5543f3?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
    description: "Digital marketer who specializes in social media strategy and branding.",
    followers: 56712,
    randomNumber: 134
  },
  {
    name: "Ethan Kim",
    photo: "https://plus.unsplash.com/premium_photo-1759922656718-6aeffbcae3a8?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1171",
    description: "Frontend engineer building responsive and accessible interfaces.",
    followers: 48329,
    randomNumber: 145
  },
  {
    name: "Mia Johnson",
    photo: "https://images.unsplash.com/photo-1761775569278-87ba8e5cf435?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=689",
    description: "Content creator focusing on tech reviews and tutorials.",
    followers: 25438,
    randomNumber: 162
  },
  {
    name: "Oliver Brown",
    photo: "https://images.unsplash.com/photo-1761405378542-d0d77b54881b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=764",
    description: "Data analyst transforming data into business insights.",
    followers: 31207,
    randomNumber: 177
  },
  {
    name: "Emma Wilson",
    photo: "https://plus.unsplash.com/premium_photo-1761574676768-e145d8b0096a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
    description: "Photographer who captures emotion through minimalistic compositions.",
    followers: 44152,
    randomNumber: 109
  },
  {
    name: "James Carter",
    photo: "https://images.unsplash.com/photo-1761370980776-93f2110a99a7?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
    description: "AI engineer working on natural language processing and ML models.",
    followers: 39125,
    randomNumber: 198
  }
];


  return (
    <div className="parent">
      {
          people.map(function (elem , idx) {
            return ( <Card key = {idx}
               name = {elem.name} photo = {elem.photo} des = {elem.description} followers={elem.followers} ran = {elem.randomNumber} />)
            
          })
      }
    </div>
  )
}

export default App
