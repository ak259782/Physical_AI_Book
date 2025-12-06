// This is a placeholder for a hands-on activity for Lesson 1.2.
// This could demonstrate a historical AI concept, like a simple expert system.

function getExpertResponse(topic) {
  const knowledgeBase = {
    "robotics": "Robotics is a key part of Physical AI, dealing with the design and operation of robots.",
    "history": "The history of AI is marked by periods of great excitement and 'AI winters'.",
    "turing": "Alan Turing is considered one of the fathers of theoretical computer science and artificial intelligence."
  };

  return knowledgeBase[topic.toLowerCase()] || "I'm sorry, I don't have information on that topic.";
}

function runExpertSystem() {
  const topics = ["robotics", "history", "turing", "space"];
  
  topics.forEach(topic => {
    console.log(`Query: ${topic}`);
    const response = getExpertResponse(topic);
    console.log(`Response: ${response}`);
    console.log("---");
  });
}

runExpertSystem();
