import {Component} from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Header/Header';

class App extends Component {

  // constructor(props) {
  //   super(props):
  //     this.state = {
  //       count: 0,
  //     }
  // }

  state = {
    count: 0,
    movies: ['Gladiator', 'Harry Potter', 'LOTR'],
    movieInfo: {
      title: 'Glfdiator',
      plot: 'Lorem ipsum dolor sit amet',
      actors: ['actor1', 'actor2', 'actor3'],
      country: 'USA',
      studio: 'Universal Pictures',
      genre: 'Historical drama',
      year: 2000,
    }
  }

  render() {
    console.log(this.state.count);
    return (
    <div>
      <div className="card">
        <button onClick={() => this.setState({count: this.state.count + 1})}>
          count is {this.state.count}
        </button>
        <Header 
          count={this.state.count}
          movies={this.state.movies}
        />
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </div>
    )
  }
  
}

export default App
