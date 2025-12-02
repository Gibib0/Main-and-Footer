import {PureComponent} from 'react'

export default class Main extends PureComponent {
	render() {
		const {title, plot, actors, studio, country, genre, year} = this.props.movieInfo

		return (
			<main>
				<h2>{title}</h2>
				<p><strong>A plot: </strong>{plot}</p>

				<h3>Actors:</h3>
				<ul>
					{actors.map((actor, index) => (
						<li key={index}>{actor}</li>
					))}
				</ul>

				<h3>Info:</h3>
				<p>Country: {country}</p>
				<p>Studio: {studio}</p>
				<p>Genre: {genre}</p>
				<p>Year: {year}</p>
			</main>
		)
	}
}