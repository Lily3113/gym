import React from 'react';
import Header from './Header';
import Hero from './Hero';
import FeaturedWorkouts from './FeaturedWorkouts';
import TrainAnywhere from './TrainAnywhere';
import WhyChooseUs from './WhyChooseUs';
import MeetTheCoach from './MeetTheCoach'; // Import the new component
import Footer from './Footer';

import './App.css';

const App = () => {
  return (
    <div className="App">
      <Header />
       <Hero />
     <FeaturedWorkouts />
      <TrainAnywhere />
     <WhyChooseUs />
    <MeetTheCoach /> {/* Add the new component here */}
      <Footer />
 </div>
 );
};

export default App;
