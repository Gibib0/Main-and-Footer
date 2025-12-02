import {Component} from 'react'
import './App.css'
import Header from './components/Header/Header';
import Main from './components/Main/Main';
import Footer from './components/Footer/Footer';

class App extends Component {

  state = {
    count: 0,
    movies: ['Gladiator', 'Harry Potter', 'LOTR'],
    movieInfo: {
      title: 'Gladiator',
      plot: 'Lorem ipsum dolor sit amet',
      actors: ['actor1', 'actor2', 'actor3'],
      country: 'USA',
      studio: 'Universal Pictures',
      genre: 'Historical drama',
      year: 2000,
    }
  }

  render() {
    return (
      <div className='app-container'>
        <Header 
          movies={this.state.movies}
        />

        <Main movieInfo={this.state.movieInfo}/>

        <Footer />
      </div>
    )
  }
  
}

export default App
