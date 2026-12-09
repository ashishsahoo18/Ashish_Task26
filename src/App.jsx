
import Card from "./components/TempCard.jsx";
import "./App.css";

const cardData = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=500",
    title: "Beautiful Nature",
    description: "Explore the beauty of nature."
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=500",
    title: "Mountain View",
    description: "Enjoy the peaceful mountains."
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=500",
    title: "Ocean View",
    description: "Discover the beauty of the ocean."
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=500",
    title: "Lovely Friends",
    description: "Enjoy beautiful moments together."
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=500",
    title: "Wildlife",
    description: "Discover amazing wildlife."
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1452570053594-1b985d6ea890?w=500",
    title: "Beautiful Birds",
    description: "Explore colorful birds."
  }
];

function App() {
  return (
    <div className="container">
      <h1>All the cards are here.</h1>

      <div className="card-container">
        {cardData.map((card) => (
          <Card
            key={card.id}
            image={card.image}
            title={card.title}
            description={card.description}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
